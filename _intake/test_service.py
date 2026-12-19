from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
from io import BytesIO
import json
import secrets
from tempfile import TemporaryDirectory
import unittest
from wsgiref.util import setup_testing_defaults

from service import app
from intake import slots, validate
from store import database, receive, rows, ROOT

SITE = 'http://127.0.0.1:4179'
OWNER = 'http://127.0.0.1:8711'
NOW = datetime(2026, 12, 19, tzinfo=timezone.utc)
DATA = dict(lang='zh', market='us', name='Demo', email='demo@example.invalid',
            goal='Improve the enquiry flow', timezone='America/Los_Angeles',
            consent=True, company='', website='', budget='', target='', slot='')


class TestIntake(unittest.TestCase):
    def setUp(self):
        temp = TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = temp.name
        self.token = secrets.token_urlsafe()
        self.public = app(self.root, SITE)
        self.owner = app(self.root, OWNER, self.token)

    def send(self, path='/leads', data=DATA, private=False, origin=None, auth=True, method='POST'):
        env = {}
        setup_testing_defaults(env)
        raw = json.dumps(data).encode()
        env.update(PATH_INFO=path, REQUEST_METHOD=method, CONTENT_LENGTH=str(len(raw)),
                   CONTENT_TYPE='application/json', HTTP_ORIGIN=origin or (OWNER if private else SITE),
                   HTTP_AUTHORIZATION='Bearer '+self.token if auth else '')
        env['wsgi.input'] = BytesIO(raw)
        result = []
        response = (self.owner if private else self.public)(env, lambda s,h: result.extend([s,h]))
        self.assertIn(('Cache-Control','no-store'), result[1])
        return int(result[0][:3]), json.loads(response[0] or '{}')

    def test_auth_isolation(self):
        for path in ('/list','/update','/delete','/export'):
            self.assertEqual(self.send(path)[0], 404)
            self.assertEqual(self.send(path, private=True, auth=False)[0], 401)
            self.assertEqual(self.send(path, private=True, origin=SITE)[0], 403)
        self.assertEqual(self.send(origin='null')[0], 403)
        self.assertEqual(self.send(method='GET')[0], 404)
        with self.assertRaises(ValueError):
            app(self.root, OWNER, '')

    def test_crm_and_conflicting_edits(self):
        self.assertEqual(self.send(), (201, {'ok':True}))
        row, = self.send('/list', private=True)[1]['items']
        update = dict(id=row['id'], revision=0, notes='Call', stage='訪談', due='2030-01-01')
        self.assertEqual(self.send('/update', update, True)[0], 200)
        self.assertEqual(self.send('/update', update, True)[0], 409)
        result, = self.send('/export', private=True)[1]
        self.assertEqual(result['stage'], '訪談')
        self.assertNotIn(DATA['email'], str(result))
        self.assertEqual(self.send('/delete', dict(update,revision=1), True)[0], 200)
        self.assertFalse(self.send('/list',private=True)[1]['items'])

    def test_concurrent_retries(self):
        with ThreadPoolExecutor(5) as pool:
            self.assertEqual(list(pool.map(lambda _: self.send()[0], range(5))), [201]*5)
        self.assertEqual(len(self.send('/list',private=True)[1]['items']),1)

    def test_retention(self):
        with database(self.root, NOW) as db:
            receive(db, DATA, NOW)
        for days, count in [(89,1),(90,0)]:
            with database(self.root,NOW+timedelta(days=days)) as db:
                self.assertEqual(len(list(rows(db))),count)

    def test_failure_and_limits(self):
        blocked = app(self.root+'/private', SITE)
        self.public = app(str(ROOT), SITE)
        self.assertEqual(self.send(), (503, {}))
        self.public = blocked
        self.assertEqual(self.send(data=dict(DATA,goal='x'*13000))[0],422)
        for _ in range(7):
            self.assertEqual(self.send()[0],201)
        self.assertEqual(self.send()[0],429)

    def test_storage_permissions(self):
        from pathlib import Path
        with database(self.root,NOW):
            pass
        file = Path(self.root) / 'inbox.sqlite3'
        self.assertEqual(file.stat().st_mode & 0o777, 0o600)
        file.chmod(0o644)
        self.assertEqual(self.send(), (503, {}))

    def test_deployment_origin(self):
        from intake import render
        for origin in ['http://example.invalid','https://user@demo.invalid',
                       'https://demo.invalid?secret=x','/api','//demo.invalid']:
            with self.assertRaises(ValueError):
                render('zh',origin,'demo@example.invalid')
        page = render('en','https://intake.example.invalid','demo@example.invalid')
        self.assertIn('data-endpoint="https://intake.example.invalid"', page)

    def test_invalid_fields(self):
        for k,v in [('name',' '),('email','bad'),('email','a@x.y\nBcc: b@x.y'),
                    ('timezone','UTC'),('goal',[]),('company','spam'),('consent',1),
                    ('slot','2020-01-01T00:00:00Z'),('market','xx'),('name','x'*200),
                    ('website','https://example.org/?private=x'),('website','javascript:alert(1)'),('target','2026-02-30'),('secret','bad')]:
            with self.subTest(k=k), self.assertRaises(ValueError):
                validate({**DATA,k:v},NOW)

    def test_slots(self):
        from zoneinfo import ZoneInfo
        for start, hour in [(NOW,16),(NOW.replace(month=7),17)]:
            times = slots(start)
            self.assertEqual(len(times),30)
            for value in times:
                dt = datetime.fromisoformat(value)
                self.assertTrue(start+timedelta(days=1)<=dt<=start+timedelta(days=14))
                self.assertEqual(validate(dict(DATA,slot=value),start)['slot'],value)
                local = dt.astimezone(ZoneInfo('Asia/Taipei'))
                self.assertIn(local.minute, (0,20,40))
                self.assertIn((local.weekday(),local.hour),[(1,8),(1,9),(3,8),(3,9),(2,21)])
            first = datetime.fromisoformat(times[0])
            self.assertEqual(first.astimezone(ZoneInfo('America/Los_Angeles')).hour,hour)
            self.assertEqual(first.astimezone(ZoneInfo('Australia/Brisbane')).hour,10)
