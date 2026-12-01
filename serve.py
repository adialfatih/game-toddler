#!/usr/bin/env python3
"""Server Taman Bermain: seperti `python3 -m http.server`, tapi browser selalu
mengambil versi file terbaru (tidak memakai salinan lama dari cache).
Pakai:  python3 serve.py        (port 8985)"""
import functools, http.server, os, sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8985
ROOT = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

    def log_message(self, fmt, *args):
        pass  # jangan penuhi terminal

handler = functools.partial(Handler, directory=ROOT)
with http.server.ThreadingHTTPServer(('', PORT), handler) as srv:
    print(f'Taman Bermain jalan di http://localhost:{PORT}  (Ctrl+C untuk berhenti)')
    srv.serve_forever()
