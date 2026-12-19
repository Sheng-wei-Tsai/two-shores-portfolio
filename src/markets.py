from __future__ import annotations

import html
import json
from typing import Any, Callable, Iterator

from pathlib import Path

_UI: dict[str, dict[str, Any]] = {
    "en": {
        "switch_label": "Regional service pages",
        "switch_links": (
            ("tw", "Taiwan"),
            ("au", "Australia · Brisbane"),
            ("us", "US West Coast"),
        ),
        "view_case": "Read case study",
        "mailto_prefix": "Prefer direct email? Write to",
    },
    "zh": {
        "switch_label": "各地區服務頁面",
        "switch_links": (
            ("tw", "台灣"),
            ("au", "澳洲・布里斯本"),
            ("us", "美國西岸"),
        ),
        "view_case": "閱讀完整案例",
        "mailto_prefix": "偏好直接寄信？歡迎聯絡",
    },
}

MARKETS = json.loads(Path(__file__).with_name('markets.json').read_text())


def _esc(value: str) -> str:
    return html.escape(value, quote=True)


def _safe_json_ld(data: dict[str, Any]) -> str:
    raw = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    return (
        raw.replace("&", "\\u0026")
        .replace("<", "\\u003c")
        .replace(">", "\\u003e")
        .replace("\u2028", "\\u2028")
        .replace("\u2029", "\\u2029")
    )


def _build_structured_data(
    lang: str,
    path: str,
    market: dict[str, Any],
    loc: dict[str, Any],
    email: str,
    site_url: str,
) -> dict[str, Any]:
    code = market["code"]
    currency = market["currency"]
    in_language = "zh-Hant" if lang == "zh" else "en"
    page_url = f"{site_url}/{path}"

    offers: list[dict[str, Any]] = []
    for plan in loc["plans"]:
        price_spec: dict[str, Any] = {
            "@type": "UnitPriceSpecification",
            "minPrice": plan["price_numeric"],
            "priceCurrency": currency,
        }
        if plan["recurring"]:
            price_spec["unitCode"] = "MON"
        offers.append(
            {
                "@type": "Offer",
                "name": plan["name"],
                "description": plan["summary"],
                "url": page_url,
                "priceSpecification": price_spec,
            }
        )

    faq_entities = [
        {
            "@type": "Question",
            "name": question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": answer,
            },
        }
        for question, answer in loc["faqs"]
    ]

    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Service",
                "name": loc["service_name"],
                "serviceType": loc["service_type"],
                "description": loc["description"],
                "url": page_url,
                "inLanguage": in_language,
                "provider": {
                    "@type": "Person",
                    "name": "Henry Tsai",
                    "url": site_url,
                    "email": f"mailto:{email}",
                    "homeLocation": {
                        "@type": "Place",
                        "name": "Brisbane, Queensland, Australia",
                    },
                },
                "areaServed": {
                    "@type": "Place",
                    "name": loc["area_served"],
                },
                "availableLanguage": ["en", "zh-Hant"],
                "hasOfferCatalog": {
                    "@type": "OfferCatalog",
                    "name": loc["plans_heading"],
                    "itemListElement": offers,
                },
            },
            {
                "@type": "FAQPage",
                "inLanguage": in_language,
                "mainEntity": faq_entities,
            },
        ],
    }


def _render_body(
    projects,
    lang: str,
    path: str,
    market: dict[str, Any],
    loc: dict[str, Any],
    email: str,
    site_url: str,
) -> str:
    code = market["code"]
    ui = _UI[lang]
    asset_prefix = "../" * path.count("/")
    enquire_href = f"../enquire.html?market={code}"
    switch_items = "\n".join(
        (
            f'    <a href="{_esc(target)}.html" aria-current="page">{_esc(label)}</a>'
            if target == code
            else f'    <a href="{_esc(target)}.html">{_esc(label)}</a>'
        )
        for target, label in ui["switch_links"]
    )

    scope_cards = "\n".join(
        (
            '    <article class="mkt-card">\n'
            f"      <h3>{_esc(title)}</h3>\n"
            f"      <p>{_esc(detail)}</p>\n"
            "    </article>"
        )
        for title, detail in loc["scope_items"]
    )

    plan_cards_list: list[str] = []
    for plan in loc["plans"]:
        card_class = "mkt-plan mkt-plan-featured" if plan["featured"] else "mkt-plan"
        btn_class = "btn primary" if plan["featured"] else "btn"
        plan_cards_list.append(
            f'    <article class="{card_class}">\n'
            f'      <h3>{_esc(plan["name"])}</h3>\n'
            f'      <p class="mkt-price">{_esc(plan["price"])}</p>\n'
            f'      <p class="mkt-cadence">{_esc(plan["cadence"])}</p>\n'
            f'      <p class="mkt-plan-summary">{_esc(plan["summary"])}</p>\n'
            '      <div class="mkt-plan-foot">\n'
            f'        <a class="{btn_class}" href="{_esc(enquire_href)}">{_esc(plan["cta"])}</a>\n'
            "      </div>\n"
            "    </article>"
        )
    plan_cards = "\n".join(plan_cards_list)

    case_cards = "\n".join(
        (
            f'    <a class="mkt-case" href="../work/{_esc(slug)}.html">\n'
            '      <div class="frame">\n'
            f'        <img src="{_esc(asset_prefix)}assets/work/{_esc(slug)}.jpg" '
            f'alt="{_esc(projects[slug]["title"])}" loading="lazy" decoding="async">\n'
            "      </div>\n"
            '      <div class="mkt-case-body">\n'
            f'        <span class="mkt-case-tag">{_esc(projects[slug]["case"][lang]["kicker"])}</span>\n'
            f'        <h3>{_esc(projects[slug]["title"])}</h3>\n'
            f'        <p>{_esc(projects[slug]["case"][lang]["outcome"])}</p>\n'
            f'        <span class="mkt-case-more">{_esc(ui["view_case"])} →</span>\n'
            "      </div>\n"
            "    </a>"
        )
        for slug in loc["cases"]
    )

    faq_items = "\n".join(
        (
            '    <details class="mkt-faq-item">\n'
            f"      <summary>{_esc(question)}</summary>\n"
            '      <div class="mkt-faq-body">\n'
            f"        <p>{_esc(answer)}</p>\n"
            "      </div>\n"
            "    </details>"
        )
        for question, answer in loc["faqs"]
    )

    ld_json = _safe_json_ld(
        _build_structured_data(lang, path, market, loc, email, site_url)
    )

    return (
        f'<section class="head mkt-head" aria-labelledby="mkt-title">\n'
        f'  <nav class="mkt-switch" aria-label="{_esc(ui["switch_label"])}">\n'
        f"{switch_items}\n"
        "  </nav>\n"
        f'  <p class="mkt-kicker">{_esc(loc["kicker"])}</p>\n'
        f'  <h1 id="mkt-title">{_esc(loc["h1"])}</h1>\n'
        f'  <p class="lead">{_esc(loc["lead"])}</p>\n'
        f'  <p class="mkt-location">{_esc(loc["location_note"])}</p>\n'
        '  <div class="actions">\n'
        f'    <a class="btn primary" href="{_esc(enquire_href)}">{_esc(loc["cta_primary"])}</a>\n'
        "  </div>\n"
        "</section>\n\n"
        '<section class="mkt-section" aria-labelledby="mkt-scope">\n'
        '  <div class="mkt-section-head">\n'
        f'    <h2 id="mkt-scope">{_esc(loc["scope_heading"])}</h2>\n'
        f'    <p>{_esc(loc["scope_intro"])}</p>\n'
        "  </div>\n"
        '  <div class="mkt-cards">\n'
        f"{scope_cards}\n"
        "  </div>\n"
        "</section>\n\n"
        '<section class="mkt-section" aria-labelledby="mkt-plans">\n'
        '  <div class="mkt-section-head">\n'
        f'    <h2 id="mkt-plans">{_esc(loc["plans_heading"])}</h2>\n'
        f'    <p>{_esc(loc["plans_intro"])}</p>\n'
        "  </div>\n"
        '  <div class="plans mkt-plans">\n'
        f"{plan_cards}\n"
        "  </div>\n"
        f'  <p class="mkt-note">{_esc(loc["plans_note"])}</p>\n'
        "</section>\n\n"
        '<section class="mkt-section" aria-labelledby="mkt-process">\n'
        '  <div class="mkt-section-head">\n'
        f'    <h2 id="mkt-process">{_esc(loc["process_heading"])}</h2>\n'
        f'    <p>{_esc(loc["process_intro"])}</p>\n'
        "  </div>\n"
        "</section>\n"
        '<section class="mkt-section" aria-labelledby="mkt-work">\n'
        '  <div class="mkt-section-head">\n'
        f'    <h2 id="mkt-work">{_esc(loc["work_heading"])}</h2>\n'
        f'    <p>{_esc(loc["work_intro"])}</p>\n'
        "  </div>\n"
        '  <div class="grid mkt-cases">\n'
        f"{case_cards}\n"
        "  </div>\n"
        "</section>\n\n"
        '<section class="mkt-section" aria-labelledby="mkt-faq">\n'
        '  <div class="mkt-section-head">\n'
        f'    <h2 id="mkt-faq">{_esc(loc["faq_heading"])}</h2>\n'
        "  </div>\n"
        '  <div class="mkt-faq">\n'
        f"{faq_items}\n"
        "  </div>\n"
        "</section>\n\n"
        '<section class="mkt-section" aria-labelledby="mkt-cta">\n'
        '  <div class="mkt-cta">\n'
        f'    <h2 id="mkt-cta">{_esc(loc["closing_heading"])}</h2>\n'
        f'    <p>{_esc(loc["closing_body"])}</p>\n'
        '    <div class="actions">\n'
        f'      <a class="btn primary" href="{_esc(enquire_href)}">{_esc(loc["cta_primary"])}</a>\n'
        "    </div>\n"
        '    <p class="mkt-fallback">'
        f'{_esc(ui["mailto_prefix"])} '
        f'<a href="mailto:{_esc(email)}">{_esc(email)}</a>.'
        "</p>\n"
        "  </div>\n"
        "</section>\n\n"
        f'<script type="application/ld+json">{ld_json}</script>'
    )


def generate(
    page: Callable[[str, str, str, str, str], str],
    site: dict[str, Any],
) -> Iterator[tuple[str, str]]:
    projects = {p["id"]: p for p in site["projects"]}
    email = str(site["email"]).strip()
    raw_url = site.get("url") or site.get("site_url") or "https://byhenrytsai.com"
    site_url = str(raw_url).rstrip("/")

    for lang in ("en", "zh"):
        prefix = "" if lang == "en" else "zh/"
        for market in MARKETS:
            code = market["code"]
            path = f"{prefix}services/{code}.html"
            loc = market[lang]
            body = _render_body(projects, lang, path, market, loc, email, site_url)
            rendered = page(lang, path, loc["title"], loc["description"], body)
            yield (path, rendered)
