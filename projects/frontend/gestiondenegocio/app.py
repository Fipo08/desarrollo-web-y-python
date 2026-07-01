import webview
import threading
import os
import sys
from http.server import HTTPServer, SimpleHTTPRequestHandler

if getattr(sys, 'frozen', False):
    DIR = sys._MEIPASS
else:
    DIR = os.path.dirname(os.path.abspath(__file__))

PORT = 5893
os.chdir(DIR)


def servir():
    server = HTTPServer(("127.0.0.1", PORT), SimpleHTTPRequestHandler)
    server.serve_forever()


t = threading.Thread(target=servir, daemon=True)
t.start()

webview.create_window(
    title="Selecta",
    url=f"http://127.0.0.1:{PORT}/index.html",
    width=1280,
    height=800,
    resizable=True,
    min_size=(900, 600),
    text_select=True,
)
