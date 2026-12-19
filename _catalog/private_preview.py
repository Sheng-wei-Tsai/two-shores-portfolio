"""Mac-only anonymous concept previews. Never run private repository code or copy its content."""
from pathlib import Path
from html import escape
import json
import os
import re
import subprocess
import uuid
import sys
import base64

FOLDER = Path.home() / 'Library/Application Support/TwoShores/Private previews'
# Fixed copy only. Never interpolate repo data in the exported vector image.
FLOWS = [
    ('booking|reservation|hostel|hotel|appointment|schedule', 'Booking', '預約管理', ['Availability','Time slot','Confirmation']),
    ('commerce|shop|store|checkout|order|pos', 'Commerce', '商務流程', ['Catalogue','Order','Fulfilment']),
    ('agent|ai|llm|gpt|rag|copilot|chatbot', 'AI assistant', 'AI 助理', ['Request','Draft','Review']),
    ('finance|bank|budget|expense|invoice|trading', 'Finance', '財務工具', ['Records','Categories','Summary']),
    ('learn|quiz|study|education|course|quest|anki', 'Learning', '互動學習', ['Lesson','Practice','Progress']),
    ('map|travel|route|geo', 'Exploration', '地圖探索', ['Search','Map','Details']),
    ('dashboard|analytics|data|tracker|monitor', 'Analytics', '資料分析', ['Sources','Trends','Insights']),
    ('task|todo|project|planner|workflow|kanban', 'Workflow', '工作管理', ['Backlog','In progress','Done']),
    ('automation|bot|pipeline|cli|tool', 'Automation', '自動化工具', ['Trigger','Process','Result']),
    ('web|site|blog|portfolio|cms', 'Publishing', '內容網站', ['Content','Preview','Publish']),
    ('', 'Software project', '軟體專案', ['Input','Process','Output']),
]


def classify(repo):
    text = re.sub('[^a-z0-9]+', ' ', (repo['name']+' '+(repo.get('description') or '')).lower())
    return next(i for i, (pattern, *_) in enumerate(FLOWS) if not pattern or re.search(r'\b('+pattern+r')\b', text))


def graphic(i, languages=()):
    _, title, zh, steps = FLOWS[i]
    blocks = []
    for n, step in enumerate(steps):
        x = 64 + 368*n
        blocks.append(f'''<g transform="translate({x} 282)">
<rect width="330" height="226" rx="20" fill="#1a2229" stroke="#36414a"/>
<text x="26" y="48" font-size="23" fill="#ff914a">0{n+1}</text>
<text x="26" y="104" font-size="36">{step}</text>
<rect x="26" y="150" width="278" height="9" rx="4" fill="#36414a"/>
<rect x="26" y="150" width="{(n+1)*92}" height="9" rx="4" fill="#89ddbe"/>
</g>''')
    safe = {'Python','TypeScript','JavaScript','Go','Ruby','HTML','CSS','Swift','Dart','C#','C++','C','Rust',
            'Java','Kotlin','Lua','Shell','Vue','Svelte','PHP','SCSS','R','SQL','Objective-C','Jupyter Notebook'}
    ranked = sorted(languages or [], key=lambda lang: -lang['size'])
    names = [l['node']['name'] for l in ranked if l['node']['name'] in safe and l['size'] > 0]
    stack = '   /   '.join(names[:3])
    if i == len(FLOWS)-1:
        title, zh = 'Tech stack', '開發技術'
        if stack:
            blocks = [f'<text x="64" y="368" font-size="48">{stack}</text>']
            x = 64
            total = sum(l['size'] for l in ranked)
            for lang, color in zip(ranked, ('#89ddbe','#ff914a','#e4c6fe')):
                width = round(lang['size'] * 1072/total)
                blocks.append(f'<rect x="{x}" y="442" width="{width}" height="18" fill="{color}"/>')
                x += width
            stack = 'GitHub language breakdown   ·   專案語言分布'
        else:
            title, zh = 'Software project', '軟體專案'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="660" viewBox="0 0 1200 660">
<rect width="1200" height="660" rx="26" fill="#101519"/>
<g font-family="Arial,sans-serif" fill="#fff3df">
<text x="64" y="78" fill="#ffa35c" font-size="23" letter-spacing="4">PRIVATE PROJECT   /   CONCEPT</text>
<text x="64" y="197" font-family="Georgia,serif" font-size="82">{title}</text>
<text x="1132" y="188" text-anchor="end" font-size="36">{zh}</text>
{''.join(blocks)}
<text x="64" y="598" font-size="23" fill="#adbdc9">{stack or 'Illustrative workflow   ·   功能流程示意圖'}</text>
</g></svg>'''


def eligible(r):
    return (r['visibility'] == 'PRIVATE' and not (r['isArchived'] or r['isFork'] or r['isEmpty'])
            and r['owner']['login'].lower() == 'sheng-wei-tsai')


def categories(rows, curated=None):
    # Deduplicate before leaving the Mac. No counts, languages, repository IDs or fallback cards.
    curated = curated or {}
    if any(type(code) is not int or not 10 <= code < 16 for code in curated.values()):
        raise ValueError('Unrecognized illustration')
    codes = set()
    for r in rows:
        if eligible(r):
            code = curated.get(r['id'])
            if code is not None:
                codes.add(code)
            elif (category := classify(r)) != len(FLOWS)-1:
                codes.add(category)
    return sorted(codes)


def publish(codes):
    if any(type(i) is not int or not 0 <= i < 16 for i in codes):
        raise ValueError('Unknown category')
    repo = 'Sheng-wei-Tsai/two-shores-portfolio'
    payload = json.dumps(codes, separators=(',', ':'))
    remote = subprocess.check_output(['gh','api',f'repos/{repo}/contents/src/anonymous.json?ref=main',
                                       '--jq','.content'],timeout=45)
    if json.loads(base64.b64decode(remote)) == codes:
        print('Anonymous categories unchanged')
        return
    subprocess.run(['gh','workflow','run','showcase.yml','--repo',repo,'--ref','main',
                    '-f','categories='+payload],check=True,timeout=45)


def scan(repos, folder=FOLDER):
    folder.mkdir(parents=True, exist_ok=True, mode=0o700)
    state = folder / 'inventory.json'
    mapping = json.loads(state.read_text()) if state.exists() else {}
    cards = []
    for r in repos:
        if not eligible(r):
            continue
        token = mapping.setdefault(r['id'], uuid.uuid4().hex)
        i = classify(r)
        file = token+'.svg'
        (folder / file).write_text(graphic(i,r.get("languages")))
        status = '需確認用途' if i == len(FLOWS)-1 else '需核對功能'
        cards.append(f'<article><img src="{file}"><h2>{escape(r["name"])}</h2>{status} · {token[:8]}</article>')
    (folder/'index.html').write_text('''<!doctype html><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>私人作品預覽</title><style>body{background:#101519;color:#fff3df;font:16px system-ui;padding:4%}
main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(360px,100%),1fr));gap:30px}
img{width:100%}article{overflow-wrap:anywhere}h2{font-size:18px}</style>
<h1>私人作品預覽</h1><p>僅供本機核對。依名稱與簡介推測類別，流程為示意，並非實際畫面。僅 SVG 圖檔已匿名化。</p>
<main>'''+''.join(cards)+'</main>')
    state.write_text(json.dumps(mapping))
    return len(cards)


if __name__ == '__main__':
    os.umask(0o077)
    rows = json.loads(subprocess.check_output([
        'gh','repo','list','Sheng-wei-Tsai','--visibility','private','--limit','1000',
        '--json','id,name,description,visibility,owner,isFork,isArchived,isEmpty,languages','--no-archived'
    ],timeout=120))
    if not rows or len(rows)>=1000:
        raise SystemExit('Incomplete private inventory')
    print('Local anonymous previews:',scan(rows))

    selections = FOLDER / 'curated.json'
    codes = categories(rows, json.loads(selections.read_text()) if selections.exists() else {})
    if '--publish' in sys.argv:
        publish(codes)
    elif '--categories' in sys.argv:
        print(json.dumps(codes))
