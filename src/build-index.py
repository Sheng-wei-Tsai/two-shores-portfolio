"""Generate a crawlable, JavaScript-free project index from the ride catalogue."""
import json
from html import escape
from pathlib import Path

root = Path(__file__).resolve().parents[1]
projects = json.loads((root / 'src/projects.json').read_text())
cards = []
archive = []
for project in projects:
    p = {key: escape(value, quote=True) if isinstance(value, str) else value for key, value in project.items()}
    if 'stop' not in p:
        archive.append(f'<li><a href="{p["repository"]}">{p["title"]}</a></li>')
        continue
    live = f'<a class="live" href="{p["live"]}">Open live site ↗</a>' if p['live'] else ''
    cards.append(f'''<article id="{p['id']}"><small>{p['domain']}</small><h3>{p['title']}</h3>
<p>{p['summary']}</p><div class="stack">{p['stack']}</div>
<footer>{live}<a href="{p['evidence']}">Engineering evidence ↗</a><a href="{p['repository']}">Source ↗</a></footer></article>''')
template = (root / 'src/index.template.html').read_text()
(root / 'index.html').write_text(template.replace('{{cards}}', '\n'.join(cards)).replace('{{archive}}', '\n'.join(archive)))
