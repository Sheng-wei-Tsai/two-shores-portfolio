"""Generate the 2D site from src/projects.json and src/site.json: a home page and a case study per
featured project, in English (/) and Traditional Chinese (/zh/). Every page is plain HTML that reads
fully without JavaScript; assets/site.js and assets/hero.js only add motion and the 3D hero."""
import json
from html import escape
from pathlib import Path

root = Path(__file__).resolve().parents[1]
projects = json.loads((root / 'src/projects.json').read_text())
site = json.loads((root / 'src/site.json').read_text())
featured = sorted((p for p in projects if p.get('featured')), key=lambda p: p['featured'])
archive = [p for p in projects if not p.get('featured')]
ORIGIN = 'https://byhenrytsai.com/'
e = lambda s: escape(str(s), quote=True)


def page(lang, path, title, description, body, home=False):
    """Wrap a page body. path is the page's own path from the site root, e.g. 'zh/work/x.html'."""
    c = site[lang]
    base = '../' * path.count('/')
    twin = path[3:] if lang == 'zh' else 'zh/' + path
    twin_href = base + twin
    home_href = base + ('zh/index.html' if lang == 'zh' else 'index.html')
    canon = lambda p: ORIGIN + p.replace('index.html', '')
    en_path, zh_path = (twin, path) if lang == 'zh' else (path, twin)
    nav = c['nav']
    hero = f'<script type="module" src="{base}assets/hero.js"></script>' if home else ''
    return f'''<!doctype html>
<html lang="{c['lang']}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title><meta name="description" content="{e(description)}">
<link rel="canonical" href="{canon(path)}"><link rel="alternate" hreflang="en" href="{canon(en_path)}"><link rel="alternate" hreflang="zh-Hant" href="{canon(zh_path)}">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(description)}"><meta property="og:image" content="{ORIGIN}assets/hero.jpg">
<meta name="theme-color" content="#0e1114"><link rel="icon" href="{base}assets/logo.svg" type="image/svg+xml"><link rel="stylesheet" href="{base}assets/site.css">
<script>document.documentElement.classList.add('js')</script><script type="module" src="{base}assets/site.js"></script>{hero}</head>
<body><a class="skip" href="#main">{'跳到內容' if lang == 'zh' else 'Skip to content'}</a>
<header class="top"><a class="brand" href="{home_href}"><img src="{base}assets/logo.svg" alt="" width="15" height="28"><span>Henry Tsai</span></a>
<nav aria-label="{'主選單' if lang == 'zh' else 'Main'}"><a href="{home_href}#work">{nav['work']}</a><a href="{home_href}#about">{nav['about']}</a><a href="{base}ride.html">{nav['ride']}</a><a href="{home_href}#contact">{nav['contact']}</a>
<a class="lang" href="{twin_href}" hreflang="{'en' if lang == 'zh' else 'zh-Hant'}" lang="{'en' if lang == 'zh' else 'zh-Hant'}">{c['switch']}</a></nav></header>
<main id="main">{body}</main>
<footer class="foot"><span>{c['footer']}</span><span>© 2026</span></footer></body></html>
'''


def shot(p, base, lang, eager=False):
    """The card and case visual: a live-site screenshot in a browser frame, or a styled snippet."""
    alt = (f'{p["title"]} 的首頁截圖' if lang == 'zh' else f'Screenshot of the {p["title"]} home page')
    if p.get('image'):
        load = '' if eager else ' loading="lazy"'
        inner = f'<img src="{base}assets/work/{e(p["image"])}" alt="{e(alt)}" width="1200" height="750"{load} decoding="async">'
    elif p.get('snippet') == 'terminal':
        inner = '''<pre class="term" aria-label="NeoQuest in a terminal"><span class="dim">~/work/api</span> <b>nvim</b> server.lua
<span class="dim">:</span>NeoQuest start
<span class="acc">⚔  Chapter 07 · Macros</span>
   50 repetitive edits in a CSV.
   Do it in under 5 keystrokes.
<span class="dim">   ──────────────────────────────</span>
   <span class="ok">✓</span> buffer matches goal   <span class="acc">+120 XP</span>
   keystrokes 4 · anti-patterns 0
<span class="dim">   [r] resume  [c] chapters  [s] stats</span></pre>'''
    else:
        dots = ''.join(f'<i style="left:{x}%;top:{y}%"></i>' for x, y in
                       [(22, 58), (31, 41), (38, 66), (47, 35), (55, 52), (61, 70), (66, 30), (72, 47), (78, 62), (43, 50), (58, 38), (27, 72), (69, 56), (35, 28)])
        inner = f'''<div class="mapsnip" aria-label="Vector tiles of mineral deposits"><svg viewBox="0 0 400 250" aria-hidden="true"><path d="M70 120 C90 70 150 55 190 62 C215 40 250 48 262 70 C300 64 330 90 335 120 C350 150 320 190 280 196 C250 215 205 205 180 214 C140 222 100 200 85 175 C60 160 60 140 70 120Z"/></svg>{dots}<code>GET /tiles/deposits/{{z}}/{{x}}/{{y}}.pbf?commodity=AU</code></div>'''
    host = (p.get('links', {}).get('live') or p['repository']).split('//')[1].split('/')[0]
    return f'<figure class="frame"><div class="bar"><span></span><span></span><span></span><em>{e(host)}</em></div>{inner}</figure>'


def chips(stack):
    return '<ul class="chips">' + ''.join(f'<li>{e(s.strip())}</li>' for s in stack.split('·')) + '</ul>'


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
    more = ''.join(f'<li><a href="{e(p["repository"])}">{e(p["title"])}</a></li>' for p in archive)
    skills = ''.join(f'<li>{e(s)}</li>' for s in site['skills'])
    about = ''.join(f'<p>{e(t)}</p>' for t in c['aboutText'])
    body = f'''<section class="hero"><div class="copy"><p class="eyebrow"><span>Taipei</span><b aria-hidden="true">→</b><span>Brisbane</span></p>
<h1>{e(c['headline'])}</h1><p class="role">Henry Tsai · {e(c['role'])}</p><p class="lead">{e(c['intro'])}</p>
<p class="actions"><a class="btn primary" href="{base}ride.html">{e(c['ride'])} <b aria-hidden="true">→</b></a><a class="btn" href="#work">{e(c['see'])} <b aria-hidden="true">↓</b></a></p></div>
<figure class="stage" id="hero"><img src="{base}assets/hero.jpg" alt="{'Henry 騎著機車，在發光的台灣輪廓上' if lang == 'zh' else 'Henry on his motorbike, riding along a glowing outline of Taiwan'}" width="900" height="900" fetchpriority="high"><figcaption>{e(c['drag'])}</figcaption></figure></section>
<section id="work" class="work"><div class="head"><h2>{e(c['work'])}</h2><p>{e(c['workNote'])}</p></div><div class="grid">{''.join(cards)}</div>
<details class="archive"><summary>{e(c['more'])}</summary><ul>{more}</ul></details></section>
<section id="about" class="about" data-reveal><h2>{e(c['about'])}</h2><div class="text">{about}</div>
<div class="skills"><h3>{e(c['skills'])}</h3><ul>{skills}</ul></div></section>
<section id="contact" class="contact" data-reveal><h2>{e(c['contact'])}</h2><p>{e(c['contactText'])}</p>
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
<nav class="pager" aria-label="{e(c['work'])}"><a href="{e(prev['id'])}.html"><small>← {e(c['prev'])}</small>{e(prev['title'])}</a><a href="{e(nxt['id'])}.html"><small>{e(c['next'])} →</small>{e(nxt['title'])}</a></nav></article>'''
    return path, page(lang, path, f"{p['title']} · Henry Tsai", k['outcome'], body)


for lang in ('en', 'zh'):
    pages = [home(lang)] + [case(lang, i) for i in range(len(featured))]
    for path, html in pages:
        out = root / path
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(html)
