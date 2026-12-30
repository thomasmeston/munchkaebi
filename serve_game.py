"""Launch the local Munchkaebi kitchen from the project folder."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit
from http.client import HTTPConnection
import os
import socket
import sys
import webbrowser

ROOT = Path(__file__).resolve().parent
FILES = {"index.html", "styles.css", "game.js", "menu-recipes.js",
         "snack-recipes.js", "monster-roster.js", "prep-stations.js", "title-menu.js"}


class GameHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def send_head(self):
        path = urlsplit(self.path).path
        if path == "/":
            self.path = "/index.html"
        file = Path(self.translate_path(self.path)).resolve()
        if not (file.parent == ROOT and file.name in FILES or
                file.is_relative_to(ROOT / "public") and file.is_file()):
            self.send_error(404)
            return None
        return super().send_head()


class GameServer(ThreadingHTTPServer):
    # On Windows, SO_REUSEADDR can allow two servers to bind the same port.
    allow_reuse_address = False

    def server_bind(self):
        if hasattr(socket, "SO_EXCLUSIVEADDRUSE"):
            self.socket.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
        super().server_bind()


def detect_lan_ip():
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as probe:
            probe.connect(("8.8.8.8", 80))
            return probe.getsockname()[0]
    except OSError:
        return "127.0.0.1"


def run_server(host, requested_port, lan=False):
    server = GameServer((host, requested_port), GameHandler)
    with server:
        port = server.server_port
        check_host = "127.0.0.1" if host == "0.0.0.0" else host
        url = f"http://{check_host}:{port}/"
        worker = Thread(target=server.serve_forever, daemon=True)
        worker.start()
        try:
            for name in ["", *sorted(FILES), "public/gen/dokkaebi.png"]:
                conn = HTTPConnection(check_host, port, timeout=5)
                try:
                    conn.request("GET", "/" + name)
                    response = conn.getresponse()
                    data = response.read()
                finally:
                    conn.close()
                if response.status != 200 or not data or (not name and b"Munchkaebi" not in data):
                    raise RuntimeError(f"Cannot load {url}{name}")
            print(f"Munchkaebi is ready at {url}", flush=True)
            if lan:
                lan_ip = detect_lan_ip()
                print(f"Tablet / Wi-Fi LAN URL: http://{lan_ip}:{port}/", flush=True)
            if "--check" in sys.argv:
                return
            print("Keep this window open while playing. Press Ctrl+C to stop.")
            if not lan:
                webbrowser.open(url)
            worker.join()
        except KeyboardInterrupt:
            pass
        finally:
            server.shutdown()


def main():
    os.chdir(ROOT)
    lan = "--lan" in sys.argv
    host = "0.0.0.0" if lan else "127.0.0.1"
    for requested_port in (8000, 0):
        try:
            run_server(host, requested_port, lan=lan)
            return 0
        except (OSError, RuntimeError) as exc:
            if requested_port:
                print(f"Port 8000 failed: {exc}. Trying an available port.", flush=True)
            else:
                print(f"Could not start a reachable local game server: {exc}", flush=True)
                print("The game files are unchanged. Check local networking or security software.")
                return 1


if __name__ == "__main__":
    sys.exit(main())
