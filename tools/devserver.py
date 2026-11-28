"""Serwer deweloperski: pliki aplikacji + /kt/<funkcja> (tryb ?kt=local – testy uruchamia lokalny python3 zamiast Pyodide).
Użycie: python3 tools/devserver.py 8765   →   http://localhost:8765/?kt=local"""
import http.server
import json
import os
import sys
import tempfile

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
sys.path.insert(0, os.path.join(ROOT, 'python'))
os.environ.setdefault('KAPI_ROOT', os.path.join(tempfile.gettempdir(), 'kapitest-dev'))
import kapitest  # noqa: E402


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def do_POST(self):
        if not self.path.startswith('/kt/'):
            self.send_error(404)
            return
        n = int(self.headers.get('Content-Length') or 0)
        args = json.loads(self.rfile.read(n) or b'{}')
        out = kapitest.J(getattr(kapitest, self.path[4:]), **args).encode()
        self.send_response(200)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(out)))
        self.end_headers()
        self.wfile.write(out)

    def log_message(self, *a):
        pass


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    print('http://localhost:%d/?kt=local' % port)
    http.server.ThreadingHTTPServer(('127.0.0.1', port), H).serve_forever()
