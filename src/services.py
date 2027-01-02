"""One bilingual services page. The contact route is email unless intake is configured."""
from html import escape
from urllib.parse import quote
import json


def render_services(lang, site, projects, page, intake):
    def t(en, zh):
        return zh if lang == 'zh' else en

    path = ('zh/' if lang == 'zh' else '') + 'services.html'
    prefix = '../' if lang == 'zh' else ''
    heading = t('Websites & custom software', '網站設計與客製開發')
    intro = t('I’m Henry. I build websites, booking systems and tools that cut down on manual work. Since December 2024 I’ve built websites part time for clients in Taiwan and Thailand. I work remotely in English and Mandarin.',
              '我是 Henry，提供品牌官網、預約系統與工作流程自動化服務。2024 年 12 月起，兼職為台灣和泰國的客戶做網站。可用中英文遠端合作，從規劃、開發到上線後維護，都由我直接負責。')
    offers = [
        ('rebuild_motor_studio_ecommerce', t('Business websites', '品牌與商家官網'),
         t('Help visitors compare services, see prices and get in touch from their phone. I build landing pages, bilingual sites and online stores.',
           '讓顧客用手機就能看懂服務、查價和聯絡你。可從一頁式網站開始，也能做雙語官網或線上商店。')),
        ('ann-hostel-ayutthaya', t('Bookings & internal tools', '預約與營運系統'),
         t('Connect your existing calendar or build a booking flow around your capacity, cancellations and inventory. Give staff one place to manage requests.',
           '串接現有行事曆，或依照名額、取消規則和庫存設計預約流程，讓團隊在同一處管理訂單。')),
        ('gradland', t('AI & workflow automation', 'AI 與流程自動化'),
         t('Turn enquiries into draft work orders, extract details from documents or connect your existing tools. I test results on examples and keep a person in control of approvals.',
           '將詢問整理成工單草稿、擷取文件重點，或串接現有工具。先用範例測試結果，重要決定保留人工確認。'))]
    parts = []
    for i, (slug, title, text) in enumerate(offers, 1):
        project = next(p for p in projects if p['id'] == slug)
        parts.append(f'''<a class="offer" href="work/{slug}.html">
<span class="index-no">0{i}</span><div><h2>{title}</h2><p>{text}</p>
<span class="example">{t('View project','看案例')} · {escape(project["title"])} ↗</span></div>
<img src="{prefix}assets/work/{project["image"]}" width="480" height="300" alt=""></a>''')
    email = escape(site['email'])
    subject = quote(t('Project enquiry', '專案洽詢'))
    prompt = quote(t("Hi Henry,\n\nI’d like help with…\nMy current website (optional) — \nTarget date — \nBudget range (optional) — ",
                     "Henry 你好，\n\n我想做的專案是…\n現有網站（選填）－\n希望完成時間－\n預算範圍（選填）－"))
    href = 'enquire.html' if intake else f'mailto:{email}?subject={subject}&amp;body={prompt}'
    action = t('Start a project', '洽談專案') if intake else t('Email Henry', '寄信洽談')
    data = {'@context':'https://schema.org','@type':'Service','name':heading,'description':intro,
            'provider':{'@type':'Person','name':'Henry Tsai'},'serviceType':[r[1] for r in offers]}
    body = f'''<article class="studio">
<script type="application/ld+json">{json.dumps(data, ensure_ascii=False)}</script>
<header class="studio-head"><div><p class="available">{t('Available for freelance work','目前開放接案')}</p>
<h1>{heading}</h1></div><div><p class="lead">{intro}</p>
<a class="btn primary" href="{href}">{action} ↗</a><span class="address">{email}</span></div></header>
{''.join(parts)}
<div class="studio-end"><h2>{t('How we’ll work together','合作方式')}</h2>
<p>{t('Send me your goal and ideal launch date. I’ll outline the scope, timeline and price before we start. You’ll review a working preview before launch. Ongoing updates and maintenance are optional.',
'來信告訴我你想解決的問題和預計上線時間。我會先確認範圍、時程與報價，開發後提供可操作的預覽，驗收後再上線。後續也能委託我定期維護與更新。')}</p>
<a href="{href}">{action} ↗</a></div></article>'''
    return path, page(lang, path, t('Services','接案服務')+' · Henry Tsai', intro, body)


def redirect(lang, target, label=None):
    label = label or ('接案服務' if lang == 'zh' else 'Services')
    return f'''<!doctype html><html lang="{lang}"><head><meta charset="utf-8">
<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url={target}">
<title>{label} · Henry Tsai</title></head><body><a href="{target}">{label}</a></body></html>'''
