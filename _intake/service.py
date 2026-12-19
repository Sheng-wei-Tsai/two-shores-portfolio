"""Independent WSGI applications. Only public() belongs behind the site proxy."""
from datetime import datetime, timezone, date
from http import HTTPStatus
import json
import os
from pathlib import Path
import secrets
from threading import Lock
from time import monotonic

from intake import slots, validate
from store import database, receive, rows, workbench, STAGES


class Limit:
    """One worker, minute-long in-memory buckets. Never trust forwarded headers."""
    def __init__(self):
        self.lock = Lock()
        self.counts = {}
        self.total = 0
        self.reset = 0

    def allowed(self, key, maximum):
        with self.lock:
            if monotonic() >= self.reset:
                self.reset = monotonic() + 60
                self.counts.clear()
                self.total = 0
            if self.total >= 240 or self.counts.get(key, 0) >= maximum:
                return False
            self.total += 1
            self.counts[key] = self.counts.get(key, 0) + 1
            return True


def body(env):
    size = int(env.get('CONTENT_LENGTH') or '0')
    if not 0 < size <= 12288 or env.get('CONTENT_TYPE','').split(';')[0] != 'application/json':
        raise ValueError
    raw = env['wsgi.input'].read(size)
    if len(raw) != size:
        raise ValueError
    data = json.loads(raw.decode('utf8'))
    if not isinstance(data, dict):
        raise ValueError
    return data


def app(folder, origin, token=None):
    private = token is not None
    if not origin or origin in ('null', '*'):
        raise ValueError('Explicit site origin required')
    if private and (len(token) < 32 or not token.isascii() or not token.isprintable() or ' ' in token):
        raise ValueError('Owner token required')
    limit = Limit()

    def handle(env):
        method, path = env['REQUEST_METHOD'], env['PATH_INFO']
        if env.get('QUERY_STRING'):
            return 400, {}
        if private and method == 'GET' and path == '/':
            return 200, Path(__file__).with_name('owner.html').read_bytes()
        if env.get('HTTP_ORIGIN') != origin:
            return 403, {}
        if method == 'OPTIONS' and not private and path in ('/leads','/slots'):
            return 204, b''
        now = datetime.now(timezone.utc)
        if not private and method == 'GET' and path == '/slots':
            return 200, {'slots': slots(now)}
        allowed = ('/list','/update','/delete','/export') if private else ('/leads',)
        if method != 'POST' or path not in allowed:
            return 404, {}
        if not limit.allowed(env.get('REMOTE_ADDR'), 90 if private else 8):
            return 429, {}
        if private and not secrets.compare_digest(
                env.get('HTTP_AUTHORIZATION','').encode(), ('Bearer ' + token).encode()):
            return 401, {}
        data = body(env)
        if not private:
            lead = validate(data, now)
            with database(folder, now) as db:
                receive(db, lead, now)
            return 201, {'ok': True}
        with database(folder, now) as db:
            if path == '/list':
                return 200, {'items': list(rows(db)), 'stages': STAGES}
            if path == '/export':
                return 200, [workbench(row) for row in rows(db)]
            key = data.get('id'), data.get('revision')
            if not isinstance(key[0], str) or type(key[1]) is not int:
                raise ValueError
            if path == '/delete':
                changed = db.execute('DELETE FROM leads WHERE id=? AND revision=?', key)
            else:
                stage, due, notes = (data.get(k) for k in ('stage','due','notes'))
                if stage not in STAGES or not isinstance(notes, str) or len(notes)>2000:
                    raise ValueError
                if not isinstance(due,str) or (due and date.fromisoformat(due).isoformat()!=due):
                    raise ValueError
                changed = db.execute("""UPDATE leads SET stage=?, due=?, notes=?, updated=?,
                    revision=revision+1 WHERE id=? AND revision=?""",
                    (stage, due, notes, int(now.timestamp()), *key))
            return (200, {'ok': True}) if changed.rowcount else (409, {})

    def application(env, respond):
        try:
            code, payload = handle(env)
        except (ValueError, RecursionError, OverflowError):
            code, payload = 422, {}
        except Exception:
            # Never include a traceback, request, exception text or storage path.
            code, payload = 503, {}
        html = isinstance(payload, bytes) and code == 200
        if not isinstance(payload,bytes):
            payload = json.dumps(payload).encode()
        headers = [('Content-Type', 'text/html; charset=utf-8' if html else 'application/json'),
                   ('Cache-Control','no-store'), ('X-Content-Type-Options','nosniff'),
                   ('Referrer-Policy','no-referrer'), ('X-Frame-Options','DENY'),
                   ('Content-Security-Policy',"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; form-action 'none'")]
        if not private and env.get('HTTP_ORIGIN') == origin:
            headers.extend([('Access-Control-Allow-Origin',origin),
                            ('Access-Control-Allow-Methods','POST, GET, OPTIONS'),
                            ('Access-Control-Allow-Headers','Content-Type')])
        respond(f'{code} {HTTPStatus(code).phrase}', headers)
        return [payload]
    return application


def public():
    return app(os.environ['INTAKE_DIR'], os.environ['SITE_ORIGIN'])


if __name__ == '__main__':
    import sys
    from wsgiref.simple_server import make_server, WSGIRequestHandler

    class Quiet(WSGIRequestHandler):
        def log_message(self, *args):
            pass

    os.umask(0o077)
    mode, = sys.argv[1:]
    if mode == 'purge':
        with database(os.environ['INTAKE_DIR'], datetime.now(timezone.utc)):
            pass
    elif mode in ('owner','public'):
        port = int(os.environ.get('PORT', '8711' if mode == 'owner' else '8710'))
        host = '127.0.0.1'
        application = (app(os.environ['INTAKE_DIR'], f'http://{host}:{port}',
                           os.environ['OWNER_TOKEN']) if mode == 'owner' else public())
        with make_server(host, port, application, handler_class=Quiet) as http:
            http.serve_forever()
    else:
        raise SystemExit('Expected public, owner or purge')
