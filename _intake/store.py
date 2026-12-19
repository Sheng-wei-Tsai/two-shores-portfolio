"""Single-owner CRM. The data directory must be private and outside the site."""
from contextlib import closing, contextmanager
from datetime import datetime, timedelta
import json
import os
from pathlib import Path
import secrets
import sqlite3
from zoneinfo import ZoneInfo

TAIPEI = ZoneInfo('Asia/Taipei')
STAGES = ('新詢問', '訪談', '已提案', '待首款', '製作中', '驗收', '維護中', '已結案', '未成交')
ROOT = Path(__file__).resolve().parents[1]


@contextmanager
def database(directory, now):
    folder = Path(directory).resolve()
    if folder.is_relative_to(ROOT) or any((parent / '.git').exists()
                                          for parent in (folder, *folder.parents)):
        raise PermissionError('Use a private directory outside the public site')
    folder.mkdir(mode=0o700, parents=True, exist_ok=True)
    if folder.stat().st_mode & 0o077 or folder.stat().st_uid != os.getuid():
        raise PermissionError('Need owner-only directory')
    path = folder / 'inbox.sqlite3'
    try:
        os.close(os.open(path, os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o600))
    except FileExistsError:
        if path.is_symlink() or not path.is_file() or path.stat().st_mode & 0o077:
            raise PermissionError('Need private database file')
    with closing(sqlite3.connect(path, timeout=3)) as db:
        db.execute('PRAGMA secure_delete=ON')
        db.row_factory = sqlite3.Row
        with db:
            db.execute('BEGIN IMMEDIATE')
            db.execute("""CREATE TABLE IF NOT EXISTS leads (
                id TEXT PRIMARY KEY, created INTEGER NOT NULL, data TEXT UNIQUE NOT NULL,
                stage TEXT NOT NULL, due TEXT NOT NULL, notes TEXT NOT NULL,
                updated INTEGER NOT NULL, revision INTEGER NOT NULL DEFAULT 0)""")
            db.execute('DELETE FROM leads WHERE created <= ?', (int(now.timestamp()) - 90*86400,))
            yield db


def receive(db, data, now):
    due = now.astimezone(TAIPEI).date() + timedelta(days=1)
    while due.weekday() >= 5:
        due += timedelta(days=1)
    stamp = int(now.timestamp())
    db.execute("""INSERT INTO leads(id,created,data,stage,due,notes,updated)
                  VALUES (?,?,?,?,?,?,?) ON CONFLICT(data) DO NOTHING""",
               (secrets.token_hex(16), stamp, json.dumps(data, sort_keys=True),
                STAGES[0], due.isoformat(), '確認需求與可聯繫時間', stamp))


def rows(db):
    for row in db.execute('SELECT * FROM leads ORDER BY due, created DESC'):
        item = dict(row)
        item['data'] = json.loads(item['data'])
        yield item


def workbench(item):
    """Export a pseudonymous stub. Contact and free-text fields stay in the CRM."""
    day = lambda stamp: datetime.fromtimestamp(stamp, TAIPEI).date().isoformat()
    data = item['data']
    region = data['market'].upper()
    return dict(id='web-'+item['id'], client='Web '+item['id'][:10], region=region,
                channel='主動詢價', stage=item['stage'], due=item['due'],
                basis='客戶主動詢問', zone=data['timezone'], consent=day(item['created']),
                last=day(item['created']), notes='需求與聯絡方式請查私人收件匣',
                kind='客製', price='0', paid='0', care='0', months='0', yr1='0',
                yr2='0', mh='1', issued=day(item['created']), scope='',
                fx='1', fee='0', fixed='0',
                hours='1', cost='0', floor='1')
