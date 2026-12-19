"""Generate the 2D site from src/projects.json and src/site.json: a home page and a case study per
featured project, in English (/) and Traditional Chinese (/zh/). Every page is plain HTML that reads
fully without JavaScript; assets/site.js and assets/hero.js only add motion and the 3D hero."""
import json
import markets
import os
import sys
from html import escape
from pathlib import Path

root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root / '_intake'))
from intake import render

projects = json.loads((root / 'src/projects.json').read_text())
site = json.loads((root / 'src/site.json').read_text())
featured = sorted((p for p in projects if p.get('featured')), key=lambda p: p['featured'])
archive = [p for p in projects if not p.get('featured')]
ORIGIN = 'https://byhenrytsai.com/'
e = lambda s: escape(str(s), quote=True)


def canon(path):
    return ORIGIN + path.removesuffix('index.html')


def page(lang, path, title, description, body, home=False):
    """Wrap a page body. path is the page's own path from the site root, e.g. 'zh/work/x.html'."""
    c = site[lang]
    base = '../' * path.count('/')
    twin = path[3:] if lang == 'zh' else 'zh/' + path
    twin_href = base + twin
    home_href = base + ('zh/index.html' if lang == 'zh' else 'index.html')
    en_path, zh_path = (twin, path) if lang == 'zh' else (path, twin)
    nav = c['nav']
    extra = f'<link rel="stylesheet" href="{base}assets/markets.css">' if "services/" in path else ""
    hero = f'<script type="module" src="{base}assets/hero.js"></script>' if home else ''
    if path.endswith('enquire.html'):
        extra += """<meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="form-action 'none'; base-uri 'none'">"""
    return f'''<!doctype html>
<html lang="{c['lang']}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title><meta name="description" content="{e(description)}">
<link rel="canonical" href="{canon(path)}"><link rel="alternate" hreflang="en" href="{canon(en_path)}"><link rel="alternate" hreflang="zh-Hant" href="{canon(zh_path)}">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(description)}"><meta property="og:image" content="{ORIGIN}assets/hero.jpg">
<meta name="theme-color" content="#0e1114"><link rel="icon" href="{base}assets/logo.svg" type="image/svg+xml"><link rel="stylesheet" href="{base}assets/site.css">{extra}
<script>document.documentElement.classList.add('js')</script><script type="module" src="{base}assets/site.js"></script>{hero}</head>
<body><a class="skip" href="#main">{'跳到內容' if lang == 'zh' else 'Skip to content'}</a>
<header class="top"><a class="brand" href="{home_href}"><img src="{base}assets/logo.svg" alt="" width="15" height="28"><span>Henry Tsai</span></a>
<nav aria-label="{'主選單' if lang == 'zh' else 'Main'}"><a href="{home_href}#work">{nav['work']}</a><a href="{home_href}#about">{nav['about']}</a><a href="{base}ride.html">{nav['ride']}</a><a href="{home_href}#contact">{nav['contact']}</a>
<a class="lang" href="{twin_href}" hreflang="{'en' if lang == 'zh' else 'zh-Hant'}" lang="{'en' if lang == 'zh' else 'zh-Hant'}">{c['switch']}</a></nav></header>
<main id="main">{body}</main>
<footer class="foot"><span>{c['footer']}</span><span>© 2026</span></footer></body></html>
'''


def shot(p, base, lang, eager=False):
    alt = p.get('alt', {}).get(lang) or (f'{p["title"]} 的首頁截圖' if lang == 'zh' else f'Screenshot of the {p["title"]} home page')
    src = f'{base}assets/work/{e(p["image"])}'
    if p.get('secondary'):
        other = '拉花互動示範' if lang == 'zh' else 'Latte art simulator'
        return (f'<figure class="frame pair"><img src="{src}" alt="{e(alt)}" loading="lazy">'
                f'<img src="{base}assets/work/{e(p["secondary"])}" alt="{other}" loading="lazy"></figure>')
    if eager and p.get('video'):
        label = 'NeoQuest 操作示範' if lang == 'zh' else 'NeoQuest walkthrough'
        inner = f'<video controls playsinline preload="none" style="display:block;width:100%" poster="{src}" aria-label="{label}" src="{base}assets/work/{e(p["video"])}"></video>'
    else:
        load = '' if eager else ' loading="lazy"'
        fit = ' style="object-fit:contain"' if p.get('alt') else ''
        inner = f'<img src="{src}" alt="{e(alt)}" width="1200" height="750"{load} decoding="async"{fit}>'
    host = (p.get('links', {}).get('live') or p['repository']).split('//')[1].split('/')[0]
    return f'<figure class="frame"><div class="bar"><span></span><span></span><span></span><em>{e(host)}</em></div>{inner}</figure>'


def chips(stack):
    return '<ul class="chips">' + ''.join(f'<li>{e(s.strip())}</li>' for s in stack.split('·')) + '</ul>'


def collection(lang, base):
    zh = lang == 'zh'
    groups = [
        ('商務與內容工具', 'Business & publishing', ['AI-powered-application-tracking-system','lunchbox','bookthing_jetbrain','personal_blog_with_markdown','obsidian-blogs','todos']),
        ('介面、行動與遊戲', 'Interfaces, mobile & games', ['agentic-frontend-dev-with-codex','mobile_movie_app','filmpire_henry','my-irv6-project','citr-v9-project','python-asteroids-game']),
        ('AI 與開發工具', 'AI & developer tools', ['henryClaw','learn-ai-coding-starter','build-an-ai-agent-in-python','practical-prompt-engineering-code-exercise','my-zmk-config-sofle']),
        ('程式基礎與課程練習', 'Foundations & coursework', ['bookbot','build-static-site-generator','frontendmasters_c-_basics','webflyx'])]
    by_id = {p['id']: p for p in archive}
    grouped = {i for _, _, ids in groups for i in ids}
    if set(by_id) - grouped:
        groups.append(('其他練習', 'Other studies', sorted(set(by_id) - grouped)))
    result = []
    for tw, en, ids in groups:
        items = ''.join(f'<li><a href="{e(by_id[i]["repository"])}">{e(by_id[i]["title"])}</a></li>' for i in ids if i in by_id)
        result.append(f'<div><h3>{tw if zh else en}</h3><ul>{items}</ul></div>')
    label = '分析儀表板練習 · 示範數據' if zh else 'Analytics interface study · Sample data'
    return (f'<figure class="study"><img loading="lazy" src="{base}assets/work/insights.jpg" alt="{label}">'
            f'<figcaption>{label}</figcaption></figure><div class="collections">{"".join(result)}</div>')


def services(lang):
    from urllib.parse import quote
    def tr(en, zh):
        return zh if lang == 'zh' else en
    plans = [
        ('Landing page','開店單頁','Up to six sections, phone and map links, one revision round.','最多六個區塊、電話和地圖連結，一輪修改。'),
        ('Enquiry website','商家詢價官網','Five pages, one enquiry form, booking link, click tracking, two revision rounds and handover.','五頁官網、一份詢價表、既有預約連結、點擊追蹤、兩輪修改與交接。'),
        ('Monthly care','每月維護','Form checks, a traffic summary and two hours of content changes each month.','每月檢查表單、整理流量摘要，含兩小時內容修改。')]
    sections = []
    for market, label, money, prices in [
        ('TW',tr('Taiwan','台灣'),'NT$',('28,000','58,000','3,800')),
        ('AU',tr('Australia','澳洲'),'A$',('1,200','2,900','249')),
        ('US',tr('United States','美國'),'US$',('1,400','2,900','299'))]:
        rows = []
        for (en,zh,desc,detail), amount in zip(plans,prices):
            name = tr(en,zh)
            subject = quote(f'[{market}] {name}')
            prompts = tr('Business and website / City and time zone / What should a visitor do? / Current booking tool / Budget range / Target launch',
                         '商家與網址 / 城市與時區 / 希望顧客完成的動作 / 目前的預約工具 / 預算範圍 / 預計上線日期')
            body = quote('\n'.join(q + ' — ' for q in prompts.split(' / ')))
            url = f'mailto:{site["email"]}?subject={subject}&amp;body={body}'
            fee = money + amount + (tr('/mo','／月') if en == 'Monthly care' else '')
            rows.append(f'<div><h3>{name}</h3><strong>{fee}</strong><p>{tr(desc,detail)}</p><a href="{url}">{tr("Email about this service","來信詢價")} ↗</a></div>')
        opened = ' open' if market == tr('AU','TW') else ''
        sections.append(f'<details name="region"{opened}><summary>{label} · {money}</summary><div class="plans">{"".join(rows)}</div><a class="region-link" href="services/{market.lower()}.html">{label} · {tr("Scope, examples and FAQ","服務範圍、案例與常見問題")} →</a></details>')
    return f"""<section class="services" id="services">
<div class="head"><h2>{tr("Work with me","委託與服務")}</h2><p>{tr("Select your market for starting prices. Remote work in English and Mandarin.","選擇地區查看起價。提供中英文遠端合作。")}</p></div>
{''.join(sections)}
<p>{tr("One language, with copy and images supplied by you. Hosting, subscriptions and applicable taxes are itemised separately. I quote custom scheduling, inventory and AI workflows after a process review.","以上為單語方案，文圖由你提供。主機、平台與適用稅費另列。客製排程、庫存或 AI 自動化會先確認流程，再單獨估價。")}</p></section>"""


def home(lang):
    c = site[lang]
    path = 'zh/index.html' if lang == 'zh' else 'index.html'
    base = '../' if lang == 'zh' else ''
    w = 'zh/work/' if lang == 'zh' else 'work/'
    cards = []
    for i, p in enumerate(featured):
        k = p['case'][lang]
        cards.append(f'''<article class="card" id="{e(p['id'])}" data-reveal><a href="{base}{w}{e(p['id'])}.html" aria-label="{e(p['title'])}: {e(c['read'])}">
{shot(p, base, lang)}<div class="meta"><span class="num">{i + 1:02d}</span><span class="kick">{e(k['kicker'])}</span></div>
<h3>{e(p['title'])}</h3><p>{e(k['outcome'])}</p>{chips(p['case_stack'])}<span class="more">{e(c['read'])} <b aria-hidden="true">→</b></span></a></article>''')
    more = collection(lang, base)
    skills = ''.join(f'<li>{e(s)}</li>' for s in site['skills'])
    about = ''.join(f'<p>{e(t)}</p>' for t in c['aboutText'])
    body = f'''<section class="hero"><div class="copy"><p class="eyebrow"><span>Taipei</span><b aria-hidden="true">→</b><span>Brisbane</span></p>
<h1>{e(c['headline'])}</h1><p class="role">Henry Tsai · {e(c['role'])}</p><p class="lead">{e(c['intro'])}</p>
<p class="actions"><a class="btn primary" href="#services">{'服務與報價' if lang == 'zh' else 'Services & pricing'} →</a><a class="btn" href="{base}ride.html">{e(c['ride'])} <b aria-hidden="true">→</b></a><a class="btn" href="#work">{e(c['see'])} <b aria-hidden="true">↓</b></a></p></div>
<figure class="stage" id="hero"><img src="{base}assets/hero.jpg" alt="{'Henry 騎著機車，在發光的台灣輪廓上' if lang == 'zh' else 'Henry on his motorbike, riding along a glowing outline of Taiwan'}" width="900" height="900" fetchpriority="high"><figcaption>{e(c['drag'])}</figcaption></figure></section>
{services(lang)}
<section id="work" class="work"><div class="head"><h2>{e(c['work'])}</h2><p>{e(c['workNote'])}</p></div><div class="grid">{''.join(cards)}</div>
<details class="archive"><summary>{e(c['more'])}</summary>{more}</details></section>
<section id="about" class="about" data-reveal><h2>{e(c['about'])}</h2><div class="text">{about}</div>
<div class="skills"><h3>{e(c['skills'])}</h3><ul>{skills}</ul></div></section>
<section id="contact" class="contact" data-reveal><h2>{e(c['contact'])}</h2><p>{e(c['contactText'])}</p>
<p><a class="btn primary" href="enquire.html">{'專案洽詢與諮詢申請' if lang == 'zh' else 'Enquire or request a call'} →</a></p>
<p class="links"><a class="mail" href="mailto:{e(site['email'])}">{e(site['email'])}</a><a href="{e(site['linkedin'])}">LinkedIn ↗</a><a href="{e(site['github'])}">GitHub ↗</a></p></section>'''
    return path, page(lang, path, c['title'], c['description'], body, home=True)


def case(lang, i):
    c, p = site[lang], featured[i]
    k = p['case'][lang]
    path = ('zh/work/' if lang == 'zh' else 'work/') + p['id'] + '.html'
    base = '../../' if lang == 'zh' else '../'
    links = ''.join(f'<a class="btn{" primary" if key == "live" else ""}" href="{e(url)}">{e(c[key])} ↗</a>'
                    for key, url in p['links'].items())
    prev, nxt = featured[i - 1], featured[(i + 1) % len(featured)]
    li = lambda xs: ''.join(f'<li>{e(x)}</li>' for x in xs)
    body = f'''<article class="case"><a class="back" href="../index.html#work">← {e(c['back'])}</a>
<header class="case-head"><p class="meta"><span class="num">{i + 1:02d}</span><span class="kick">{e(k['kicker'])}</span></p><h1>{e(p['title'])}</h1>
<p class="lead">{e(k['outcome'])}</p><p class="actions">{links}</p></header>
{shot(p, base, lang, eager=True)}
<div class="rows"><section data-reveal><h2>{e(c['problem'])}</h2><div><p>{e(k['problem'])}</p></div></section>
<section data-reveal><h2>{e(c['built'])}</h2><div><ol>{li(k['built'])}</ol></div></section>
<section data-reveal><h2>{e(c['decisions'])}</h2><div><ul>{li(k['decisions'])}</ul></div></section>
<section data-reveal><h2>{e(c['stack'])}</h2><div>{chips(p['case_stack'])}</div></section></div>
<p class="actions"><a class="btn primary" href="../index.html#services">{'想做類似的專案？查看服務' if lang == 'zh' else 'Plan a similar project'} →</a></p>
<nav class="pager" aria-label="{e(c['work'])}"><a href="{e(prev['id'])}.html"><small>← {e(c['prev'])}</small>{e(prev['title'])}</a><a href="{e(nxt['id'])}.html"><small>{e(c['next'])} →</small>{e(nxt['title'])}</a></nav></article>'''
    return path, page(lang, path, f"{p['title']} · Henry Tsai", k['outcome'], body)


pages = list(markets.generate(page, dict(site, projects=projects)))
for lang in ('en', 'zh'):
    pages.append(home(lang))
    path = ('zh/' if lang == 'zh' else '') + 'enquire.html'
    title, desc = (('專案洽詢與諮詢申請', '說明需求或提出 20 分鐘諮詢申請，由 Henry 回信確認。')
                   if lang == 'zh' else ('Project enquiries and consultations',
                   'Share a brief or request a 20-minute call. Henry confirms by email.'))
    form = render(lang, os.getenv('INTAKE_ORIGIN', ''), site['email'])
    pages.append((path, page(lang, path, title+' · Henry Tsai', desc, form)))
    pages.extend(case(lang, i) for i in range(len(featured)))
for path, html in pages:
    out = root / path
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html)

urls = ''.join(f'<url><loc>{canon(path)}</loc></url>\n' for path, _ in pages)
(root / 'sitemap.xml').write_text(
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '</urlset>\n')
