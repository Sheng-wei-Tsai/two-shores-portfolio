"""Local read-only GitHub review. Keep output outside the public repository."""
import base64
import json
import subprocess
from datetime import datetime, timedelta, timezone
from pathlib import Path

owner = 'Sheng-wei-Tsai'
site = 'two-shores-portfolio'
folder = Path.home() / 'Library/Application Support/TwoShores'
folder.mkdir(exist_ok=True, parents=True, mode=0o700)
now = datetime.now(timezone.utc)
state = folder / 'last-success'
since = datetime.fromisoformat(state.read_text()) if state.exists() else now - timedelta(days=30)


def gh(*args):
    return json.loads(subprocess.check_output(['gh', *args], timeout=90))


def api(path):
    return gh('api', f'repos/{owner}/{site}/{path}')


repos = gh('repo', 'list', owner, '--limit', '1000', '--json',
           'name,visibility,isArchived,isFork,pushedAt')
if not repos or len(repos) >= 1000:
    raise RuntimeError('Incomplete inventory')
public = {r['name'].lower(): r for r in repos if r['visibility'] == 'PUBLIC'}
sha = api('commits/main')['sha']
projects = json.loads(base64.b64decode(api('contents/src/projects.json?ref=' + sha)['content']))
files = {f['name'] for f in api('contents/assets/work?ref=' + sha)}
listed = set()
lines = [f'# 作品集週報 {now.astimezone():%Y-%m-%d} · main {sha[:7]}',
         f'公開 {len(public)}，非公開 {len(repos)-len(public)}，作品 {len(projects)}',
         '## 需檢查的連結與精選素材']
for p in projects:
    for url in [p.get('repository'), *p.get('links', {}).values()]:
        if url and url.lower().startswith(f'https://github.com/{owner}/'.lower()):
            name = url.split('/')[4].lower()
            listed.add(name)
            if name not in public:
                warning = f"- {p['title']} 請移除或確認非公開連結"
                if warning not in lines:
                    lines.append(warning)
    if p.get('featured'):
        for key in ['image'] + (['video'] if p.get('video') else []):
            if p.get(key) not in files:
                lines.append(f"- {p['title']} 缺 {key}")
if len(lines) == 3:
    lines.append('無')
lines.append(f'## 自 {since.astimezone():%Y-%m-%d} 起有推送的公開專案')
hidden = 0
for r in sorted(repos, key=lambda x: x['pushedAt'], reverse=True):
    if r['isArchived'] or r['isFork'] or datetime.fromisoformat(r['pushedAt'].replace('Z','+00:00')) < since:
        continue
    if r['visibility'] != 'PUBLIC':
        hidden += 1
    elif r['name'] not in (owner, site):
        label = '已收錄' if r['name'].lower() in listed else '候選'
        lines.append(f"- {label} · {r['name']} · {r['pushedAt'][:10]}")
lines.append(f'非公開更新 {hidden} 件，只以審核過的展示素材另行提案。')
report = folder / 'latest.md'
report.write_text('\n'.join(lines)+'\n')
(folder / f'{now.astimezone():%Y%m%d-%H%M%S}.md').write_text(report.read_text())
state.write_text(now.isoformat())
