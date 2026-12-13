"""
Preview the site on this computer, the way Cloudflare Pages will serve it
(/about opens about.html, unknown pages show 404.html).

    python tools/preview.py
then open http://localhost:8000 . Press Ctrl+C to stop.
"""
import http.server, os, functools

SITE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'site')
REDIRECTS = {'/cart': '/', '/home': '/'}


class Handler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        path = self.path.split('?', 1)[0].split('#', 1)[0]
        if path in REDIRECTS:
            self.send_response(301); self.send_header('Location', REDIRECTS[path]); self.end_headers(); return
        local = os.path.join(SITE, path.lstrip('/'))
        if path != '/' and not os.path.splitext(path)[1] and os.path.isfile(local.rstrip('/') + '.html'):
            self.path = path.rstrip('/') + '.html'
        elif not os.path.exists(local):
            self.send_response(404)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.end_headers()
            self.wfile.write(open(os.path.join(SITE, '404.html'), 'rb').read())
            return
        super().do_GET()


if __name__ == '__main__':
    print('Preview at http://localhost:8000  (Ctrl+C to stop)')
    http.server.ThreadingHTTPServer(('127.0.0.1', 8000), functools.partial(Handler, directory=SITE)).serve_forever()
