#!/bin/sh
# Run after installing requirements into a temporary virtual environment.
set -eu
cd "$(dirname "$0")"
python3 - <<'PYPORT'
import socket
for port in (8710,8712):
    with socket.socket() as s:
        s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        s.bind(('127.0.0.1',port))
PYPORT
d=$(mktemp -d)
export INTAKE_DIR="$d/data" SITE_ORIGIN=http://127.0.0.1:4179
trap 'if [ -n "${proxy:-}" ]; then kill "$proxy" 2>/dev/null || :; fi; kill "$api" 2>/dev/null || :; wait || :; rm -rf "$d"' EXIT
gunicorn -c gunicorn.conf.py 'service:public()' &
api=$!
mkdir "$d/logs"
cat >"$d/test.conf" <<CONF
pid $d/test.pid;
events {}
http {
  server {
    listen 127.0.0.1:8712;
    include "$PWD/nginx.inc";
  }
}
CONF
nginx -t -p "$d" -c "$d/test.conf"
nginx -p "$d" -c "$d/test.conf" -g 'daemon off;' &
proxy=$!
sleep 1
kill -0 "$api" "$proxy"
python3 - <<'PY'
from http.client import HTTPConnection
from pathlib import Path
from os import environ
import json, sqlite3
from test_service import DATA
def check(path, expected, data=None):
    c=HTTPConnection('127.0.0.1',8712,timeout=4)
    c.request('POST' if data else 'GET',path,json.dumps(data) if data else None,
              {'Content-Type':'application/json','Origin':environ['SITE_ORIGIN']})
    r=c.getresponse()
    assert r.status==expected,(path,r.status)
    if expected<300:
        assert r.getheader('Access-Control-Allow-Origin')==environ['SITE_ORIGIN']
        assert json.load(r)
    c.close()
check('/slots',200)
check('/leads',201,DATA)
check('/list',404,DATA)
check('/slots?bad=1',400)
db=Path(environ['INTAKE_DIR'])/'inbox.sqlite3'
assert db.stat().st_mode & 0o077 == 0
assert sqlite3.connect(db).execute('SELECT count(*) FROM leads').fetchone()==(1,)
print('nginx + Gunicorn loopback: slots 200, lead 201, private 404, query 400, SQLite 1')
PY
