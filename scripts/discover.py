"""Build a fresh public-only inventory. No arbitrary HTML, homepage URL or remote code."""
from pathlib import Path
import json
import re
import subprocess

OWNER = 'Sheng-wei-Tsai'
START = '2026-12-19T00:00:00Z'


def select(repos, projects):
    known = {p['id'].lower() for p in projects}
    for p in projects:
        for link in [p.get('repository'), *p.get('links', {}).values()]:
            if link and link.lower().startswith(f'https://github.com/{OWNER}/'.lower()):
                known.add(link.split('/')[4].lower())
    result = {}
    for r in repos:
        name = r['name']
        if (r['owner']['login'].lower() != OWNER.lower() or
                not re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9._-]{0,99}', name) or
                name.lower() in known | {OWNER.lower(), 'two-shores-portfolio'} or
                r['visibility'] != 'public' or r['private'] or r['archived'] or
                r['fork'] or r['disabled'] or not r['size'] or r['created_at'] < START or
                'portfolio-hide' in r.get('topics', [])):
            continue
        # Only publish public-facing metadata. Never interpret descriptions as markup.
        desc = ' '.join((r.get('description') or '').split())
        if re.search(r'@|https?://|github[.]com|(?:\d[ -]?){9}', desc, re.I):
            desc = ''
        result[name.lower()] = dict(name=name, language=r.get('language') or '',
                                    description=desc[:180], created=r['created_at'][:10])
    return sorted(result.values(), key=lambda x: (x['created'], x['name']), reverse=True)


if __name__ == '__main__':
    pages = json.loads(subprocess.check_output([
        'gh', 'api', '--paginate', '--slurp',
        f'users/{OWNER}/repos?type=owner&per_page=100&sort=created']))
    repos = [r for page in pages for r in page]
    if not any(r.get('name') == 'two-shores-portfolio' for r in repos):
        raise SystemExit('Incomplete public inventory')
    rows = select(repos, json.loads(Path('src/projects.json').read_text()))
    Path('src/recent.json').write_text(json.dumps(rows, ensure_ascii=False, indent=2)+'\n')
    print(f'{len(rows)} new public projects in gallery')
