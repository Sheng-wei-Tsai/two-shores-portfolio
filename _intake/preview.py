"""Local static preview. Only the generated site and assets are served."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import mimetypes
import os
from pathlib import Path
import re
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]


class Preview(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        name = urlsplit(self.path).path[1:] or 'index.html'
        path = (ROOT / name).resolve()
        allowed = (re.fullmatch(r'(zh/)?(index|enquire|services|services/[a-z]+|work/[\w-]+)\.html',name)
                   or name in ('ride.html','robots.txt','sitemap.xml')
                   or path.is_relative_to(ROOT / 'assets'))
        if not allowed or not path.is_relative_to(ROOT) or not path.is_file():
            self.send_error(404)
            return
        if path.name in ('enquire.html', 'services.html') and os.getenv('SITE_OUTPUT'):
            path = Path(os.environ['SITE_OUTPUT']) / name
        data = path.read_bytes()
        if path.name == 'enquire.html':
            # Never send a local test to a configured production endpoint.
            data = re.sub(b'data-endpoint="[^"]*"',b'data-endpoint="http://127.0.0.1:8710"',data)
        self.send_response(200)
        self.send_header('Content-Type', mimetypes.guess_type(name)[0] or 'application/octet-stream')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)


if __name__ == '__main__':
    ThreadingHTTPServer(('127.0.0.1',4179), Preview).serve_forever()
