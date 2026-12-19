"""Phase 6 bilingual portfolio intake UI, validation, and consultation slot logic.

Pure Python 3.11 stdlib module with no IO. Integrates with an external HTTP
transport, private SQLite storage, and CRM layer.
"""

from __future__ import annotations

from datetime import date, datetime, timedelta, timezone
import html
import json
import re
from typing import Any
from urllib.parse import urlsplit
from zoneinfo import ZoneInfo

__all__ = [
    "ALLOWED_LANGS",
    "ALLOWED_MARKETS",
    "ALLOWED_TIMEZONES",
    "slots",
    "validate",
    "render",
]

TAIPEI_TZ = ZoneInfo("Asia/Taipei")

ALLOWED_LANGS: tuple[str, ...] = ("en", "zh")
ALLOWED_MARKETS: tuple[str, ...] = ("tw", "au", "us")
ALLOWED_TIMEZONES: tuple[str, ...] = (
    "Asia/Taipei",
    "Australia/Brisbane",
    "Australia/Sydney",
    "America/Los_Angeles",
    "America/New_York",
)

ALLOWED_FIELDS: frozenset[str] = frozenset(
    {
        "lang",
        "market",
        "name",
        "email",
        "goal",
        "website",
        "budget",
        "target",
        "timezone",
        "slot",
        "consent",
        "company",
    }
)

# Consultation start windows in Asia/Taipei:
# Tue (1) 08:00-10:00, Wed (2) 21:00-22:00, Thu (3) 08:00-10:00
_SCHEDULE_WINDOWS: dict[int, tuple[tuple[int, int], ...]] = {
    1: ((8, 10),),
    2: ((21, 22),),
    3: ((8, 10),),
}
_SLOT_MINUTES = 20
_MIN_NOTICE_HOURS = 24
_WINDOW_DAYS = 14

_MAX_NAME_LEN = 100
_MAX_EMAIL_LEN = 254
_MAX_GOAL_LEN = 2000
_MAX_WEBSITE_LEN = 500
_MAX_BUDGET_LEN = 80
_MAX_TARGET_YEARS = 5

_ISO_DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
_EMAIL_LOCAL_RE = re.compile(r"^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$")
_DOMAIN_LABEL_RE = re.compile(r"^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$")
_TLD_RE = re.compile(r"^(?:[A-Za-z]{2,63}|xn--[A-Za-z0-9-]{2,59})$")


def _require_aware_datetime(now: datetime) -> datetime:
    if not isinstance(now, datetime) or now.tzinfo is None or now.utcoffset() is None:
        raise ValueError("now must be a timezone-aware datetime")
    return now


def _has_control_chars(value: str, *, allow_multiline: bool = False) -> bool:
    for ch in value:
        code = ord(ch)
        if code == 0x7F or 0x80 <= code <= 0x9F:
            return True
        if code < 0x20:
            if allow_multiline and ch in ("\n", "\r", "\t"):
                continue
            return True
        if not allow_multiline and ch in ("\u2028", "\u2029"):
            return True
    return False


def _is_valid_domain(domain: str) -> bool:
    if not domain or len(domain) > 253 or "." not in domain:
        return False
    labels = domain.split(".")
    if not _TLD_RE.fullmatch(labels[-1]):
        return False
    return all(bool(_DOMAIN_LABEL_RE.fullmatch(label)) for label in labels)


def _clean_email(raw: str) -> str:
    if _has_control_chars(raw):
        raise ValueError("email contains invalid characters")
    val = raw.strip().lower()
    if not val or len(val) > _MAX_EMAIL_LEN or any(c.isspace() for c in val):
        raise ValueError("email is invalid")
    if val.count("@") != 1:
        raise ValueError("email is invalid")
    local, domain = val.split("@", 1)
    if (
        not local
        or len(local) > 64
        or local.startswith(".")
        or local.endswith(".")
        or ".." in local
        or not _EMAIL_LOCAL_RE.fullmatch(local)
        or not _is_valid_domain(domain)
    ):
        raise ValueError("email is invalid")
    return val


def _clean_website(raw: str) -> str:
    if _has_control_chars(raw):
        raise ValueError("website contains invalid characters")
    val = raw.strip()
    if not val:
        return ""
    if len(val) > _MAX_WEBSITE_LEN or any(c.isspace() for c in val):
        raise ValueError("website is invalid")
    if val[:8].lower() != "https://":
        raise ValueError("website must use https://")
    parsed = urlsplit(val)
    if parsed.scheme != "https" or not parsed.netloc or parsed.fragment or parsed.query:
        raise ValueError("website must be a valid https URL")
    if parsed.username is not None or parsed.password is not None:
        raise ValueError("website must not contain credentials")
    port = parsed.port
    if port is not None and not (1 <= port <= 65535):
        raise ValueError("website port is invalid")
    if not _is_valid_domain(parsed.hostname or ""):
        raise ValueError("website host is invalid")
    return val


def _clean_endpoint(endpoint: str) -> str:
    if not isinstance(endpoint, str):
        raise ValueError("endpoint must be a string")
    if _has_control_chars(endpoint):
        raise ValueError("endpoint contains invalid characters")
    stripped = endpoint.strip()
    if not stripped:
        return ""
    if stripped == "/" or any(c.isspace() for c in stripped):
        raise ValueError("endpoint is invalid")
    val = stripped.rstrip("/")
    parsed = urlsplit(val)
    if parsed.username is not None or parsed.password is not None:
        raise ValueError("endpoint must not contain credentials")
    _ = parsed.port
    if (parsed.scheme != "https" or not _is_valid_domain(parsed.hostname or "")
            or parsed.path or parsed.query or parsed.fragment or chr(92) in val):
        raise ValueError("Use a separate HTTPS origin without path, query or credentials")
    return val


def _get_str(
    data: dict[str, Any],
    key: str,
    *,
    required: bool = False,
    max_raw: int = 4096,
) -> str:
    if key not in data:
        if required:
            raise ValueError(f"{key} is required")
        return ""
    val = data[key]
    if not isinstance(val, str):
        raise ValueError(f"{key} must be a string")
    if len(val) > max_raw:
        raise ValueError(f"{key} exceeds maximum length")
    return val


def slots(now: datetime) -> list[str]:
    """Return UTC ISO-8601 consultation start times (ending in Z with seconds).

    Generates 20-minute start times over the next 14 days with at least 24 hours
    notice within Tue/Thu 08:00-10:00 and Wed 21:00-22:00 Asia/Taipei.
    Manual requests only; no reservations are held.
    """
    now_utc = _require_aware_datetime(now).astimezone(timezone.utc)
    earliest = now_utc + timedelta(hours=_MIN_NOTICE_HOURS)
    latest = now_utc + timedelta(days=_WINDOW_DAYS)

    day = earliest.astimezone(TAIPEI_TZ).date()
    end_day = latest.astimezone(TAIPEI_TZ).date()

    result: list[str] = []
    while day <= end_day:
        for start_hour, end_hour in _SCHEDULE_WINDOWS.get(day.weekday(), ()):
            for total_minutes in range(start_hour * 60, end_hour * 60, _SLOT_MINUTES):
                hour, minute = divmod(total_minutes, 60)
                local_dt = datetime(
                    day.year, day.month, day.day, hour, minute, 0, tzinfo=TAIPEI_TZ
                )
                utc_dt = local_dt.astimezone(timezone.utc)
                if earliest <= utc_dt <= latest:
                    result.append(utc_dt.strftime("%Y-%m-%dT%H:%M:%SZ"))
        day += timedelta(days=1)

    return result


def validate(data: Any, now: datetime) -> dict[str, Any]:
    """Validate and clean an intake JSON body; raise ValueError on any error."""
    now_utc = _require_aware_datetime(now).astimezone(timezone.utc)
    if not isinstance(data, dict):
        raise ValueError("payload must be a JSON object")
    if any(not isinstance(k, str) for k in data):
        raise ValueError("payload keys must be strings")

    extra = set(data) - ALLOWED_FIELDS
    if extra:
        raise ValueError(f"unexpected fields: {', '.join(sorted(extra))}")

    company = _get_str(data, "company", required=False, max_raw=128)
    if company != "":
        raise ValueError("invalid submission")

    consent = data.get("consent")
    if consent is not True:
        raise ValueError("consent must be true")

    lang = _get_str(data, "lang", required=True, max_raw=16).strip().lower()
    if lang not in ALLOWED_LANGS:
        raise ValueError("lang must be 'en' or 'zh'")

    market = _get_str(data, "market", required=True, max_raw=16).strip().lower()
    if market not in ALLOWED_MARKETS:
        raise ValueError("market must be 'tw', 'au', or 'us'")

    raw_name = _get_str(data, "name", required=True, max_raw=_MAX_NAME_LEN + 32)
    if _has_control_chars(raw_name):
        raise ValueError("name contains invalid characters")
    name = raw_name.strip()
    if not (1 <= len(name) <= _MAX_NAME_LEN):
        raise ValueError(f"name must be 1 to {_MAX_NAME_LEN} characters")

    raw_email = _get_str(data, "email", required=True, max_raw=_MAX_EMAIL_LEN + 32)
    email = _clean_email(raw_email)

    raw_goal = _get_str(data, "goal", required=True, max_raw=_MAX_GOAL_LEN + 128)
    if _has_control_chars(raw_goal, allow_multiline=True):
        raise ValueError("goal contains invalid characters")
    goal = raw_goal.replace("\r\n", "\n").replace("\r", "\n").strip()
    if not (1 <= len(goal) <= _MAX_GOAL_LEN):
        raise ValueError(f"goal must be 1 to {_MAX_GOAL_LEN} characters")

    raw_website = _get_str(data, "website", required=False, max_raw=_MAX_WEBSITE_LEN + 32)
    website = _clean_website(raw_website)

    raw_budget = _get_str(data, "budget", required=False, max_raw=_MAX_BUDGET_LEN + 32)
    if _has_control_chars(raw_budget):
        raise ValueError("budget contains invalid characters")
    budget = raw_budget.strip()
    if len(budget) > _MAX_BUDGET_LEN:
        raise ValueError(f"budget must be at most {_MAX_BUDGET_LEN} characters")

    raw_tz = _get_str(data, "timezone", required=True, max_raw=64)
    if _has_control_chars(raw_tz):
        raise ValueError("timezone contains invalid characters")
    tz_name = raw_tz.strip()
    if tz_name not in ALLOWED_TIMEZONES:
        raise ValueError("timezone is not supported")

    raw_target = _get_str(data, "target", required=False, max_raw=32)
    if _has_control_chars(raw_target):
        raise ValueError("target contains invalid characters")
    target = raw_target.strip()
    if target:
        if not _ISO_DATE_RE.fullmatch(target):
            raise ValueError("target must be an ISO date (YYYY-MM-DD)")
        target_date = date.fromisoformat(target)
        user_today = now_utc.astimezone(ZoneInfo(tz_name)).date()
        min_date = user_today
        max_date = now_utc.date() + timedelta(days=366 * _MAX_TARGET_YEARS)
        if not (min_date <= target_date <= max_date):
            raise ValueError("target date is out of allowed range")

    raw_slot = _get_str(data, "slot", required=False, max_raw=40)
    if _has_control_chars(raw_slot):
        raise ValueError("slot contains invalid characters")
    slot = raw_slot.strip()
    if slot:
        available = set(slots(now_utc))
        if slot not in available:
            raise ValueError("slot is not available")

    return {
        "lang": lang,
        "market": market,
        "name": name,
        "email": email,
        "goal": goal,
        "website": website,
        "budget": budget,
        "target": target,
        "timezone": tz_name,
        "slot": slot,
        "consent": True,
    }


_COPY: dict[str, dict[str, Any]] = {
    "en": {
        "locale": "en-US",
        "title": "Project Enquiry & Consultation",
        "lead": (
            "Share your project goals below. You can send an enquiry without booking a "
            "call, or request a 20-minute consultation slot (manual email confirmation "
            "only—no instant reservations)."
        ),
        "market_label": "Market",
        "markets": {
            "tw": "Taiwan (TW)",
            "au": "Australia (AU)",
            "us": "United States (US)",
        },
        "tz_label": "City / Timezone",
        "cities": {
            "Asia/Taipei": "Taipei",
            "Australia/Brisbane": "Brisbane",
            "Australia/Sydney": "Sydney",
            "America/Los_Angeles": "Los Angeles",
            "America/New_York": "New York",
        },
        "name_label": "Name",
        "name_ph": "Your name",
        "email_label": "Email",
        "email_ph": "you@example.com",
        "website_label": "Website (optional)",
        "website_ph": "https://example.com",
        "website_hint": "Public https:// page only, without query parameters or fragments.",
        "budget_label": "Budget range (optional)",
        "budget_ph": "e.g. USD 5,000–10,000",
        "target_label": "Target date (optional)",
        "goal_label": "Project goal",
        "goal_ph": "Briefly describe what you are building, timeline, and key outcomes.",
        "slot_legend": "Optional 20-minute consultation request",
        "slot_help": (
            "No slot is required. Selecting a time sends a preference only; no calendar "
            "slot is reserved until confirmed manually by email. Dates and times are "
            "shown in your selected city and Taipei."
        ),
        "slot_none": "No call requested — email reply only.",
        "slot_clear": "Clear selected time",
        "slot_loading": "Loading upcoming times…",
        "slot_empty": "No consultation times are open right now. You can still submit your enquiry above.",
        "slot_error": "Could not load consultation times. You can still submit your enquiry without a slot, or email directly:",
        "slot_selected_prefix": "Requested preference (manual confirmation): ",
        "taipei_prefix": "Taipei: ",
        "taipei_same": "Taipei (UTC+8) · 20 min",
        "privacy_title": "Privacy & data handling",
        "privacy_body": (
            "Details submitted here are used solely to reply to this enquiry—never for "
            "marketing or third-party sharing—and expire after 90 days. Do not include "
            "sensitive data, passwords, government IDs, or confidential credentials."
        ),
        "consent_label": (
            "I consent to using these details solely to reply to this enquiry "
            "(90-day retention limit; no marketing)."
        ),
        "submit": "Send enquiry",
        "submitting": "Sending…",
        "endpoint_empty": (
            "Online form submission is currently offline. Please email directly:"
        ),
        "noscript": (
            "JavaScript is required to submit this form safely without placing details "
            "in the URL. Please email directly:"
        ),
        "err_required": "Please complete all required fields and confirm consent.",
        "err_email": "Please enter a valid email address.",
        "err_website": "Use a public https:// URL without query parameters or fragments.",
        "err_target": "Target date must be a valid YYYY-MM-DD date.",
        "err_422": (
            "Please check your entries (required fields, valid https:// website, "
            "date format, consent, or whether the chosen time is still available)."
        ),
        "err_429": "Too many requests right now. Please wait a moment or email directly:",
        "err_503": "The intake service is temporarily unavailable. Please try again later or email directly:",
        "err_network": "Could not reach the intake service. Please try again or email directly:",
        "ok_message": (
            "Thank you—your enquiry has been sent. I will reply by email. If you "
            "requested a consultation time, it will be confirmed manually by email."
        ),
        "required_mark": "Required",
        "default_market": "au",
        "default_tz": "Australia/Brisbane",
    },
    "zh": {
        "locale": "zh-TW",
        "title": "專案洽詢與初步對談",
        "lead": (
            "歡迎分享您的專案目標。您可以僅送出文字洽詢，或視需要挑選一個 20 分鐘的"
            "初步對談時段（皆採電子郵件人工確認，不會自動保留名額）。"
        ),
        "market_label": "主要市場",
        "markets": {
            "tw": "台灣 (TW)",
            "au": "澳洲 (AU)",
            "us": "美國 (US)",
        },
        "tz_label": "所在城市／時區",
        "cities": {
            "Asia/Taipei": "台北",
            "Australia/Brisbane": "布里斯本",
            "Australia/Sydney": "雪梨",
            "America/Los_Angeles": "洛杉磯",
            "America/New_York": "紐約",
        },
        "name_label": "姓名",
        "name_ph": "您的稱呼",
        "email_label": "電子郵件",
        "email_ph": "you@example.com",
        "website_label": "現有網站（選填）",
        "website_ph": "https://example.com",
        "website_hint": "請填公開的 https:// 網址，移除問號與井號後的內容。",
        "budget_label": "預算範圍（選填）",
        "budget_ph": "例如 TWD 150,000–300,000",
        "target_label": "預計目標日期（選填）",
        "goal_label": "專案目標與需求",
        "goal_ph": "請簡述您想完成的專案內容、時程或預期成果。",
        "slot_legend": "20 分鐘對談時段偏好（選填）",
        "slot_help": (
            "無須挑選時段也可送出洽詢。所選時段僅作為時間偏好，系統不會自動保留名額，"
            "將由我透過電子郵件手動確認。所有時段皆同時顯示您所選城市與台北的日期與時間。"
        ),
        "slot_none": "未挑選對談時段——僅以電子郵件回覆。",
        "slot_clear": "清除已選時段",
        "slot_loading": "正在載入近期可請求時段…",
        "slot_empty": "目前暫無開放請求的對談時段，您仍可直接送出文字洽詢。",
        "slot_error": "無法載入對談時段。您仍可不選時段直接送出表單，或直接寄信至：",
        "slot_selected_prefix": "已選偏好時段（待人工確認）：",
        "taipei_prefix": "台北：",
        "taipei_same": "台北時間 (UTC+8) · 20 分鐘",
        "privacy_title": "隱私權與資料保存說明",
        "privacy_body": (
            "本表單所填資料僅用於回覆您的此次洽詢，不用於行銷或提供給第三方，並將於 "
            "90 天後到期刪除。請勿填寫任何敏感個人資料、密碼、身分證字號或機密憑證。"
        ),
        "consent_label": (
            "我同意上述資料僅用於回覆本次洽詢，並了解資料保存上限為 90 天（不用於行銷）。"
        ),
        "submit": "送出洽詢",
        "submitting": "送出中…",
        "endpoint_empty": "線上表單目前暫停使用，請直接寄信聯絡：",
        "noscript": (
            "為避免透過網址傳遞個人資料，此表單需要啟用 JavaScript 才能安全送出。"
            "您也可以直接寄信聯絡："
        ),
        "err_required": "請完整填寫所有必填欄位，並勾選同意條款。",
        "err_email": "請輸入有效的電子郵件地址。",
        "err_website": "請填公開 https:// 網址，移除問號與井號後的內容。",
        "err_target": "目標日期格式須為 YYYY-MM-DD。",
        "err_422": (
            "請檢查表單內容是否完整且格式正確（必填欄位、https:// 網址、日期格式、"
            "同意條款，或所選時段是否仍有效）。"
        ),
        "err_429": "短時間內送出次數過多，請稍後再試，或直接寄信聯絡：",
        "err_503": "表單服務暫時無法使用，請稍後再試，或直接寄信聯絡：",
        "err_network": "目前無法連線至伺服器，請稍後再試，或直接寄信聯絡：",
        "ok_message": (
            "已收到您的洽詢，我會盡快以電子郵件回覆。若您有挑選對談時段，"
            "實際時間將以人工回信確認為準。"
        ),
        "required_mark": "必填",
        "default_market": "tw",
        "default_tz": "Asia/Taipei",
    },
}

_CSS = r"""
.intake-wrap {
  --_ink: var(--ink, #231f1b);
  --_mute: var(--mute, #635a52);
  --_acc: var(--acc, #b96b18);
  --_bg2: var(--bg2, #f7f2ea);
  --_line: #606972;
  --_card: var(--bg);
  color-scheme: dark;
  padding-top: clamp(2rem,5vw,4rem);
  --_err: #ffa49c;
  --_ok: #83dfae;
  color: var(--_ink);
  max-width: 46rem;
  margin: 0 auto;
  line-height: 1.6;
}
.intake-wrap .head {
  display:block;
  margin-bottom: 1.5rem;
}
:where(.intake-wrap .head h1) {
  margin: 0 0 0.5rem;
  font-size: clamp(1.65rem, 3vw, 2.25rem);
  line-height: 1.2;
  letter-spacing: -0.015em;
  color: var(--_ink);
}
.intake-wrap .head .lead {
  max-width:65ch;
  margin: 0;
  color: var(--_mute);
  font-size: 1.02rem;
}
.intake-wrap .intake-card {
  background: var(--_bg2);
  border: 1px solid var(--_line);
  border-radius: 0.9rem;
  padding: clamp(1.25rem, 3vw, 2rem);
}
.intake-wrap .intake-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem 1.15rem;
}
.intake-wrap .intake-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-bottom: 1rem;
}
.intake-wrap .intake-grid .intake-field {
  margin-bottom: 0;
}
.intake-wrap .intake-span {
  grid-column: 1 / -1;
}
.intake-wrap label {
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--_ink);
}
.intake-wrap .intake-req {
  color: var(--_acc);
  margin-left: 0.2rem;
}
.intake-wrap input[type="text"],
.intake-wrap input[type="email"],
.intake-wrap input[type="url"],
.intake-wrap input[type="date"],
.intake-wrap select,
.intake-wrap textarea {
  width: 100%;
  box-sizing: border-box;
  font: inherit;
  color: var(--_ink);
  background: var(--_card);
  border: 1px solid var(--_line);
  border-radius: 0.55rem;
  padding: 0.65rem 0.8rem;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.intake-wrap textarea {
  min-height: 7.5rem;
  resize: vertical;
}
.intake-wrap input:focus-visible,
.intake-wrap select:focus-visible,
.intake-wrap textarea:focus-visible,
.intake-wrap button:focus-visible,
.intake-wrap a:focus-visible {
  outline: 2px solid var(--_acc);
  outline-offset: 2px;
}
.intake-wrap .intake-hint {
  font-size: 0.84rem;
  color: var(--_mute);
  margin: 0;
}
.intake-wrap .intake-slots-box {
  min-width:0;
  margin: 1.25rem 0;
  padding: 1rem 1.1rem;
  border: 1px solid var(--_line);
  border-radius: 0.7rem;
  background: var(--_card);
}
.intake-wrap .intake-slots-box legend {
  font-weight: 600;
  font-size: 0.95rem;
  padding: 0 0.35rem;
}
.intake-wrap .intake-slot-list {
  max-height:19rem;overflow:auto;padding:4px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
  gap: 0.6rem;
  margin-top: 0.85rem;
}
.intake-wrap .intake-slot-btn {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.2rem;
  width: 100%;
  text-align: left;
  font: inherit;
  color: var(--_ink);
  background: var(--_bg2);
  border: 1px solid var(--_line);
  border-radius: 0.55rem;
  padding: 0.65rem 0.75rem;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}
.intake-wrap .intake-slot-btn:hover {
  border-color: var(--_acc);
}
.intake-wrap .intake-slot-btn[aria-pressed="true"] {
  border-color: var(--_acc);
  box-shadow: inset 0 0 0 1px var(--_acc);
  background: color-mix(in srgb, var(--_acc) 12%, var(--_card));
}
.intake-wrap .intake-slot-main {
  font-size: 0.9rem;
  font-weight: 600;
}
.intake-wrap .intake-slot-sub {
  font-size: 0.8rem;
  color: var(--_mute);
}
.intake-wrap .intake-slot-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: 0.85rem;
  font-size: 0.86rem;
  color: var(--_mute);
}
.intake-wrap .intake-link-btn {
  background: none;
  border: none;
  padding: 0.15rem 0.25rem;
  font: inherit;
  color: var(--_acc);
  text-decoration: underline;
  cursor: pointer;
}
.intake-wrap .intake-privacy {
  margin: 1.25rem 0 1rem;
  padding: 0.9rem 1rem;
  border-left: 3px solid var(--_acc);
  background: var(--_card);
  border-radius: 0 0.55rem 0.55rem 0;
  font-size: 0.88rem;
  color: var(--_mute);
}
.intake-wrap .intake-privacy strong {
  display: block;
  color: var(--_ink);
  margin-bottom: 0.25rem;
}
.intake-wrap .intake-consent {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  margin: 1rem 0 1.25rem;
  font-size: 0.92rem;
}
.intake-wrap .intake-consent input[type="checkbox"] {
  width: 1.1rem;
  height: 1.1rem;
  margin-top: 0.2rem;
  accent-color: var(--_acc);
  flex: 0 0 auto;
}
.intake-wrap .intake-consent label {
  font-weight: 500;
}
.intake-wrap .intake-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.9rem;
}
:where(.intake-wrap .btn.primary) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font: inherit;
  font-weight: 600;
  color: #fffdf9;
  background: var(--_acc);
  border: 1px solid var(--_acc);
  border-radius: 0.55rem;
  padding: 0.72rem 1.35rem;
  cursor: pointer;
}
.intake-wrap .intake-submit[disabled] {
  opacity: 0.55;
  cursor: not-allowed;
}
.intake-wrap .intake-status,
.intake-wrap .intake-fallback {
  margin-top: 1rem;
  padding: 0.85rem 1rem;
  border-radius: 0.6rem;
  font-size: 0.92rem;
  border: 1px solid var(--_line);
  background: var(--_card);
}
.intake-wrap .intake-status[data-tone="error"] {
  border-color: var(--_err);
  color: var(--_err);
}
.intake-wrap .intake-status[data-tone="ok"] {
  border-color: var(--_ok);
  color: var(--_ok);
}
.intake-wrap .intake-mailto {
  color: var(--_acc);
  font-weight: 600;
  word-break: break-word;
}
.intake-wrap .intake-hp {
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}
@media (max-width: 640px) {
  .intake-wrap .intake-grid {
    grid-template-columns: minmax(0,1fr);
  }
}
"""

_JS = r"""
(function () {
  var script = document.currentScript;
  var root = script ? script.closest(".intake-wrap") : document.querySelector(".intake-wrap");
  if (!root) return;

  var cfgEl = root.querySelector(".intake-config");
  if (!cfgEl) return;
  var i18n;
  try {
    i18n = JSON.parse(cfgEl.textContent || "{}");
  } catch (_) {
    return;
  }

  var lang = root.dataset.lang || "en";
  var endpoint = root.dataset.endpoint || "";
  var emailAddr = root.dataset.email || "";

  var form = root.querySelector(".intake-form");
  var marketEl = root.querySelector("[name='market']");
  var tzEl = root.querySelector("[name='timezone']");
  var nameEl = root.querySelector("[name='name']");
  var emailEl = root.querySelector("[name='email']");
  var websiteEl = root.querySelector("[name='website']");
  var budgetEl = root.querySelector("[name='budget']");
  var targetEl = root.querySelector("[name='target']");
  var goalEl = root.querySelector("[name='goal']");
  var consentEl = root.querySelector("[name='consent']");
  var companyEl = root.querySelector("[name='company']");
  var submitBtn = root.querySelector(".intake-submit");
  var statusEl = root.querySelector(".intake-status");
  var slotListEl = root.querySelector(".intake-slot-list");
  var slotMsgEl = root.querySelector(".intake-slot-msg");
  var slotSummaryEl = root.querySelector(".intake-slot-summary");
  var slotClearBtn = root.querySelector(".intake-slot-clear");

  var loadedSlots = [];
  var selectedSlot = "";
  var submitting = false;

  var marketDefaultTz = {
    tw: "Asia/Taipei",
    au: "Australia/Brisbane",
    us: "America/Los_Angeles"
  };

  function makeMailtoLink() {
    var a = document.createElement("a");
    a.className = "intake-mailto";
    a.href = "mailto:" + emailAddr;
    a.textContent = emailAddr;
    return a;
  }

  function showStatus(tone, text, includeMailto) {
    statusEl.hidden = false;
    statusEl.dataset.tone = tone;
    statusEl.textContent = "";
    statusEl.appendChild(document.createTextNode(text));
    if (includeMailto && emailAddr) {
      statusEl.appendChild(document.createTextNode(" "));
      statusEl.appendChild(makeMailtoLink());
    }
  }

  function clearStatus() {
    statusEl.hidden = true;
    statusEl.textContent = "";
    delete statusEl.dataset.tone;
  }

  function formatInZone(iso, tz) {
    var dt = new Date(iso);
    if (isNaN(dt.getTime())) return iso;
    var fmt = new Intl.DateTimeFormat(i18n.locale || "en-US", {
      timeZone: tz,
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    });
    return fmt.format(dt);
  }

  function updateSlotSummary() {
    if (!selectedSlot) {
      slotSummaryEl.textContent = i18n.slot_none;
      slotClearBtn.hidden = true;
      return;
    }
    var tz = tzEl.value;
    var cityLabel = (i18n.cities && i18n.cities[tz]) || tz;
    var localStr = formatInZone(selectedSlot, tz);
    var summary = i18n.slot_selected_prefix + localStr + " (" + cityLabel + ")";
    if (tz !== "Asia/Taipei") {
      summary += " · " + i18n.taipei_prefix + formatInZone(selectedSlot, "Asia/Taipei");
    }
    slotSummaryEl.textContent = summary;
    slotClearBtn.hidden = false;
  }

  function renderSlots() {
    slotListEl.textContent = "";
    if (!loadedSlots.length) {
      updateSlotSummary();
      return;
    }
    var tz = tzEl.value;
    var cityLabel = (i18n.cities && i18n.cities[tz]) || tz;
    for (var i = 0; i < loadedSlots.length; i++) {
      var iso = loadedSlots[i];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "intake-slot-btn";
      btn.dataset.slot = iso;
      btn.setAttribute("aria-pressed", selectedSlot === iso ? "true" : "false");

      var main = document.createElement("span");
      main.className = "intake-slot-main";
      main.textContent = formatInZone(iso, tz) + " (" + cityLabel + ")";

      var sub = document.createElement("span");
      sub.className = "intake-slot-sub";
      if (tz === "Asia/Taipei") {
        sub.textContent = i18n.taipei_same;
      } else {
        sub.textContent = i18n.taipei_prefix + formatInZone(iso, "Asia/Taipei");
      }

      btn.appendChild(main);
      btn.appendChild(sub);
      btn.addEventListener("click", (function (val) {
        return function () {
          selectedSlot = selectedSlot === val ? "" : val;
          slotListEl.querySelectorAll("button").forEach(function (option) {
            option.setAttribute("aria-pressed", String(option.dataset.slot === selectedSlot));
          });
          updateSlotSummary();
        };
      })(iso));
      slotListEl.appendChild(btn);
    }
    updateSlotSummary();
  }

  function setSlotMessage(text, includeMailto) {
    slotMsgEl.hidden = !text;
    slotMsgEl.textContent = "";
    if (!text) return;
    slotMsgEl.appendChild(document.createTextNode(text));
    if (includeMailto && emailAddr) {
      slotMsgEl.appendChild(document.createTextNode(" "));
      slotMsgEl.appendChild(makeMailtoLink());
    }
  }

  function fetchSlots() {
    if (!endpoint) return;
    setSlotMessage(i18n.slot_loading, false);
    fetch(endpoint + "/slots", {
      method: "GET",
      headers: { Accept: "application/json" },
      credentials: "omit",
      redirect: "error",
      signal: window.AbortSignal && typeof AbortSignal.timeout === "function" ? AbortSignal.timeout(12000) : undefined,
      cache: "no-store"
    })
      .then(function (res) {
        if (!res.ok) throw new Error("slots");
        return res.json();
      })
      .then(function (body) {
        if (!body || !Array.isArray(body.slots)) throw new Error("slots");
        loadedSlots = body.slots.filter(function (s) {
          return typeof s === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(s);
        });
        if (selectedSlot && loadedSlots.indexOf(selectedSlot) === -1) {
          selectedSlot = "";
        }
        if (!loadedSlots.length) {
          setSlotMessage(i18n.slot_empty, false);
        } else {
          setSlotMessage("", false);
        }
        renderSlots();
      })
      .catch(function () {
        loadedSlots = [];
        selectedSlot = "";
        renderSlots();
        setSlotMessage(i18n.slot_error, true);
      });
  }

  // Read only market from the query string.
  var qMarket = (new URLSearchParams(window.location.search).get("market") || "").trim().toLowerCase();
  if (qMarket === "tw" || qMarket === "au" || qMarket === "us") {
    marketEl.value = qMarket;
    if (marketDefaultTz[qMarket]) {
      tzEl.value = marketDefaultTz[qMarket];
    }
  }

  tzEl.addEventListener("change", function () {
    renderSlots();
  });

  slotClearBtn.addEventListener("click", function () {
    selectedSlot = "";
    renderSlots();
  });

  var twin = document.querySelector("a.lang");
  function updateTwin() {
    budgetEl.placeholder = {tw:"NT$ 28,000–58,000",au:"A$ 1,200–2,900",us:"US$ 1,400–2,900"}[marketEl.value];
    if (twin) twin.search = "?market=" + marketEl.value;
  }
  updateTwin();
  marketEl.addEventListener("change", function () {
    tzEl.value = marketDefaultTz[marketEl.value];
    selectedSlot = "";
    renderSlots();
    updateTwin();
  });
  if (!endpoint || !window.fetch) {
    submitBtn.disabled = true;
    setSlotMessage("", false);
    return;
  }

  var fallback = root.querySelector(".intake-fallback");
  if (fallback) fallback.hidden = true;
  form.hidden = false;
  submitBtn.disabled = false;
  fetchSlots();

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (submitting || !endpoint) return;
    clearStatus();

    var nameVal = nameEl.value.trim();
    var emailVal = emailEl.value.trim();
    var goalVal = goalEl.value.trim();
    var websiteVal = websiteEl.value.trim();
    var budgetVal = budgetEl.value.trim();
    var targetVal = targetEl.value.trim();

    if (!nameVal || !emailVal || !goalVal || !consentEl.checked) {
      showStatus("error", i18n.err_required, false);
      if (!nameVal) nameEl.focus();
      else if (!emailVal) emailEl.focus();
      else if (!goalVal) goalEl.focus();
      else consentEl.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal)) {
      showStatus("error", i18n.err_email, false);
      emailEl.focus();
      return;
    }
    if (websiteVal && !/^https:\/\/[^\s?#]+$/i.test(websiteVal)) {
      showStatus("error", i18n.err_website, false);
      websiteEl.focus();
      return;
    }
    if (targetVal && !/^\d{4}-\d{2}-\d{2}$/.test(targetVal)) {
      showStatus("error", i18n.err_target, false);
      targetEl.focus();
      return;
    }

    var payload = {
      lang: lang,
      market: marketEl.value,
      name: nameVal,
      email: emailVal,
      goal: goalVal,
      website: websiteVal,
      budget: budgetVal,
      target: targetVal,
      timezone: tzEl.value,
      slot: selectedSlot,
      consent: consentEl.checked === true,
      company: companyEl.value
    };

    submitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = i18n.submitting;
    form.inert = true;

    fetch(endpoint + "/leads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      credentials: "omit",
      redirect: "error",
      signal: window.AbortSignal && typeof AbortSignal.timeout === "function" ? AbortSignal.timeout(12000) : undefined,
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        if (res.status === 200 || res.status === 201) {
          return res.json().then(function (body) {
            if (!body || body.ok !== true) throw new Error("bad_ok");
            form.reset();
            if (qMarket === "tw" || qMarket === "au" || qMarket === "us") {
              marketEl.value = qMarket;
              if (marketDefaultTz[qMarket]) tzEl.value = marketDefaultTz[qMarket];
            }
            selectedSlot = "";
            updateTwin();
            renderSlots();
            showStatus("ok", i18n.ok_message, false);
          });
        }
        if (res.status === 422) {
          showStatus("error", i18n.err_422, false);
          if (selectedSlot) fetchSlots();
          return;
        }
        if (res.status === 429) {
          showStatus("error", i18n.err_429, true);
          return;
        }
        if (res.status === 503) {
          showStatus("error", i18n.err_503, true);
          return;
        }
        showStatus("error", i18n.err_503, true);
      })
      .catch(function () {
        showStatus("error", i18n.err_network, true);
      })
      .finally(function () {
        form.inert = false;
        if (!statusEl.hidden) statusEl.scrollIntoView({block:"nearest"});
        submitting = false;
        submitBtn.disabled = !endpoint;
        submitBtn.textContent = i18n.submit;
      });
  });
})();
"""


def _safe_json_for_script(obj: dict[str, Any]) -> str:
    return (
        json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
        .replace("<", "\\u003c")
        .replace(">", "\\u003e")
        .replace("&", "\\u0026")
    )


def _render_options(items: tuple[str, ...], labels: dict[str, str], selected: str) -> str:
    parts: list[str] = []
    for key in items:
        sel = " selected" if key == selected else ""
        parts.append(
            f'<option value="{html.escape(key, quote=True)}"{sel}>'
            f"{html.escape(labels[key])}</option>"
        )
    return "\n".join(parts)


def render(lang: str, endpoint: str, email: str) -> str:
    """Render the localized, accessible intake HTML fragment with scoped CSS and JS."""
    if not isinstance(lang, str) or lang not in ALLOWED_LANGS:
        raise ValueError("lang must be 'en' or 'zh'")
    clean_ep = _clean_endpoint(endpoint)
    if not isinstance(email, str):
        raise ValueError("email must be a string")
    clean_em = _clean_email(email)

    c = _COPY[lang]
    e = html.escape
    mailto_link = (
        f'<a class="intake-mailto" href="mailto:{e(clean_em, quote=True)}">'
        f"{e(clean_em)}</a>"
    )

    tz_labels = {tz: f"{c['cities'][tz]} ({tz})" for tz in ALLOWED_TIMEZONES}
    market_opts = _render_options(ALLOWED_MARKETS, c["markets"], c["default_market"])
    tz_opts = _render_options(ALLOWED_TIMEZONES, tz_labels, c["default_tz"])

    client_i18n = {
        "locale": c["locale"],
        "cities": c["cities"],
        "slot_none": c["slot_none"],
        "slot_loading": c["slot_loading"],
        "slot_empty": c["slot_empty"],
        "slot_error": c["slot_error"],
        "slot_selected_prefix": c["slot_selected_prefix"],
        "taipei_prefix": c["taipei_prefix"],
        "taipei_same": c["taipei_same"],
        "submit": c["submit"],
        "submitting": c["submitting"],
        "err_required": c["err_required"],
        "err_email": c["err_email"],
        "err_website": c["err_website"],
        "err_target": c["err_target"],
        "err_422": c["err_422"],
        "err_429": c["err_429"],
        "err_503": c["err_503"],
        "err_network": c["err_network"],
        "ok_message": c["ok_message"],
    }

    offline_banner = ""
    if not clean_ep:
        offline_banner = (
            f'<div class="intake-fallback" role="status">'
            f"{e(c['endpoint_empty'])} {mailto_link}</div>"
        )

    req_star = f'<span class="intake-req" aria-hidden="true">*</span>'

    return (
        f'<section class="intake-wrap" aria-labelledby="intake-heading" '
        f'data-lang="{e(lang, quote=True)}" '
        f'data-endpoint="{e(clean_ep, quote=True)}" '
        f'data-email="{e(clean_em, quote=True)}">\n'
        f"<style>{_CSS}</style>\n"
        f'<header class="head">\n'
        f'  <h1 id="intake-heading">{e(c["title"])}</h1>\n'
        f'  <p class="lead">{e(c["lead"])}</p>\n'
        f"</header>\n"
        f'<div class="intake-card">\n'
        f"  {offline_banner}\n"
        f'  <noscript><div class="intake-fallback" role="status">'
        f'{e(c["noscript"])} {mailto_link}</div></noscript>\n'
        f'  <form class="intake-form" hidden method="post" novalidate>\n'
        f'    <div class="intake-hp" aria-hidden="true">\n'
        f'      <label for="intake-company">Company</label>\n'
        f'      <input id="intake-company" name="company" type="text" '
        f'tabindex="-1" autocomplete="off" value="">\n'
        f"    </div>\n"
        f'    <div class="intake-grid">\n'
        f'      <div class="intake-field">\n'
        f'        <label for="intake-name">{e(c["name_label"])}{req_star}</label>\n'
        f'        <input id="intake-name" name="name" type="text" required '
        f'maxlength="{_MAX_NAME_LEN}" autocomplete="name" '
        f'placeholder="{e(c["name_ph"], quote=True)}">\n'
        f"      </div>\n"
        f'      <div class="intake-field">\n'
        f'        <label for="intake-email">{e(c["email_label"])}{req_star}</label>\n'
        f'        <input id="intake-email" name="email" type="email" required '
        f'maxlength="{_MAX_EMAIL_LEN}" autocomplete="email" '
        f'placeholder="{e(c["email_ph"], quote=True)}">\n'
        f"      </div>\n"
        f'      <div class="intake-field">\n'
        f'        <label for="intake-market">{e(c["market_label"])}{req_star}</label>\n'
        f'        <select id="intake-market" name="market" required>\n'
        f"{market_opts}\n"
        f"        </select>\n"
        f"      </div>\n"
        f'      <div class="intake-field">\n'
        f'        <label for="intake-timezone">{e(c["tz_label"])}{req_star}</label>\n'
        f'        <select id="intake-timezone" name="timezone" required>\n'
        f"{tz_opts}\n"
        f"        </select>\n"
        f"      </div>\n"
        f'      <div class="intake-field">\n'
        f'        <label for="intake-website">{e(c["website_label"])}</label>\n'
        f'        <input id="intake-website" name="website" type="url" '
        f'maxlength="{_MAX_WEBSITE_LEN}" autocomplete="url" '
        f'aria-describedby="intake-website-hint" '
        f'placeholder="{e(c["website_ph"], quote=True)}">\n'
        f'        <p id="intake-website-hint" class="intake-hint">'
        f'{e(c["website_hint"])}</p>\n'
        f"      </div>\n"
        f'      <div class="intake-field">\n'
        f'        <label for="intake-budget">{e(c["budget_label"])}</label>\n'
        f'        <input id="intake-budget" name="budget" type="text" '
        f'maxlength="{_MAX_BUDGET_LEN}" '
        f'placeholder="{e(c["budget_ph"], quote=True)}">\n'
        f"      </div>\n"
        f'      <div class="intake-field">\n'
        f'        <label for="intake-target">{e(c["target_label"])}</label>\n'
        f'        <input id="intake-target" name="target" type="date">\n'
        f"      </div>\n"
        f'      <div class="intake-field intake-span">\n'
        f'        <label for="intake-goal">{e(c["goal_label"])}{req_star}</label>\n'
        f'        <textarea id="intake-goal" name="goal" required '
        f'maxlength="{_MAX_GOAL_LEN}" '
        f'placeholder="{e(c["goal_ph"], quote=True)}"></textarea>\n'
        f"      </div>\n"
        f"    </div>\n"
        f'    <fieldset class="intake-slots-box">\n'
        f'      <legend>{e(c["slot_legend"])}</legend>\n'
        f'      <p class="intake-hint">{e(c["slot_help"])}</p>\n'
        f'      <p class="intake-hint intake-slot-msg" aria-live="polite" hidden></p>\n'
        f'      <div class="intake-slot-list" role="group" '
        f'aria-label="{e(c["slot_legend"], quote=True)}"></div>\n'
        f'      <div class="intake-slot-bar">\n'
        f'        <span class="intake-slot-summary" aria-live="polite">'
        f'{e(c["slot_none"])}</span>\n'
        f'        <button type="button" class="intake-link-btn intake-slot-clear" hidden>'
        f'{e(c["slot_clear"])}</button>\n'
        f"      </div>\n"
        f"    </fieldset>\n"
        f'    <div class="intake-privacy">\n'
        f'      <strong>{e(c["privacy_title"])}</strong>\n'
        f'      <span>{e(c["privacy_body"])}</span> '
        f'      {"刪除請求請聯絡" if lang=="zh" else "For deletion requests, contact"} {mailto_link}\n'
        f"    </div>\n"
        f'    <div class="intake-consent">\n'
        f'      <input id="intake-consent" name="consent" type="checkbox" required>\n'
        f'      <label for="intake-consent">{e(c["consent_label"])}{req_star}</label>\n'
        f"    </div>\n"
        f'    <div class="intake-actions">\n'
        f'      <button type="submit" class="btn primary intake-submit" disabled>'
        f'{e(c["submit"])}</button>\n'
        f"    </div>\n"
        f'    <div id="intake-status" class="intake-status" role="alert" '
        f'aria-live="polite" hidden></div>\n'
        f"  </form>\n"
        f"</div>\n"
        f'<script type="application/json" class="intake-config">'
        f"{_safe_json_for_script(client_i18n)}</script>\n"
        f"<script>{_JS}</script>\n"
        f"</section>"
    )
