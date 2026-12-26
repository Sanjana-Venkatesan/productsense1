"""Runs the page locally and gives it the Groq key from .env. Start with: py serve.py"""
import json, os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

HERE = Path(__file__).parent
PAGE = HERE / "index.html"


def read_key():
    key = os.environ.get("GROQ_API_KEY", "")
    env = HERE / ".env"
    if not key and env.exists():
        for line in env.read_text(encoding="utf-8-sig").splitlines():
            name, _, value = line.partition("=")
            if name.strip() == "GROQ_API_KEY":
                key = value.strip().strip("\"'")
    return key


class Handler(BaseHTTPRequestHandler):
    # Only the page and the generated config are served, so .env can't be downloaded.
    def do_GET(self):
        path = self.path.split("?")[0]
        if path in ("/", "/" + PAGE.name):
            self.reply(PAGE.read_bytes(), "text/html; charset=utf-8")
        elif path == "/config.js":
            self.reply(f"window.GROQ_KEY={json.dumps(read_key())};".encode(), "text/javascript")
        else:
            self.send_error(404)

    def reply(self, body, kind):
        self.send_response(200)
        self.send_header("Content-Type", kind)
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    print("Key found" if read_key() else "No GROQ_API_KEY found in .env")
    print("Open http://localhost:8000  (Ctrl+C to stop)")
    ThreadingHTTPServer(("127.0.0.1", 8000), Handler).serve_forever()