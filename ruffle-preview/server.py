#!/usr/bin/env python3
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit


PREVIEW_DIR = Path(__file__).resolve().parent
RUFFLE_DIR = PREVIEW_DIR / "node_modules" / "@ruffle-rs" / "ruffle"
RUFFLE_SCRIPT = b'<script src="/ruffle/ruffle.js"></script>\n'


class PreviewHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, project_dir, **kwargs):
        self.project_dir = project_dir
        super().__init__(*args, **kwargs)

    def do_HEAD(self):
        self.send_error(405, "Method not supported")

    def do_GET(self):
        url = urlsplit(self.path)
        if url.path == "/":
            self.send_response(302)
            self.send_header("Location", "/project/index.html")
            self.end_headers()
            return

        if url.path in ("/project/", "/project/index.html"):
            original = (self.project_dir / "index.html").read_bytes()
            if b"<head>" not in original:
                self.send_error(500, "Original index.html has no <head> tag")
                return
            page = original.replace(b"<head>", b"<head>\n" + RUFFLE_SCRIPT, 1)
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(page)))
            self.end_headers()
            self.wfile.write(page)
            return

        for prefix, directory in (("/project/", self.project_dir), ("/ruffle/", RUFFLE_DIR)):
            if url.path.startswith(prefix):
                self.directory = str(directory)
                self.path = "/" + url.path[len(prefix):]
                if url.query:
                    self.path += "?" + url.query
                super().do_GET()
                return
        self.send_error(404)


def main():
    parser = argparse.ArgumentParser(description="Lokale Vorschau des Flash-Originals mit Ruffle")
    parser.add_argument(
        "--project",
        type=Path,
        default=Path.home() / "Documents/Archiv/Sites/OpaBern2008",
        help="Ordner mit der Original-index.html und Main.swf",
    )
    parser.add_argument("--port", type=int, default=8765)
    args = parser.parse_args()
    project_dir = args.project.expanduser().resolve()

    for path in (project_dir / "index.html", project_dir / "Main.swf", RUFFLE_DIR / "ruffle.js"):
        if not path.is_file():
            parser.error(f"Datei nicht gefunden: {path}")

    handler = partial(PreviewHandler, project_dir=project_dir)
    with ThreadingHTTPServer(("127.0.0.1", args.port), handler) as server:
        print(f"Vorschau: http://127.0.0.1:{args.port}/project/index.html", flush=True)
        server.serve_forever()


if __name__ == "__main__":
    main()
