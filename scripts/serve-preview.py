"""Serve a built SPA only on loopback for local review, using the Python standard library."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent / "dist"

class SPAHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        path = urlsplit(self.path).path
        if not Path(path).suffix and not Path(self.translate_path(path)).is_file():
            self.path = "/index.html"
        super().do_GET()

if __name__ == "__main__":
    if not (ROOT / "index.html").is_file():
        raise SystemExit("Extraia o build dist ao lado deste script.")
    print("Previa local: http://127.0.0.1:4173  |  Ctrl+C para encerrar.")
    ThreadingHTTPServer(("127.0.0.1", 4173), SPAHandler).serve_forever()
