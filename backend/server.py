# Filename: lan_file_server.py
import http.server
import socketserver
import os
from zipfile import Path

PORT = 8000  # You can change the port
BASE_DIR = Path(__file__).resolve().parent
DIRECTORY = BASE_DIR / "iphone.zip"
os.chdir(DIRECTORY)  # Change working directory

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Allow CORS for browser-based downloads if needed
        self.send_header('Access-Control-Allow-Origin', '*')
        http.server.SimpleHTTPRequestHandler.end_headers(self)

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Serving files from {DIRECTORY} at http://{httpd.server_address[0]}:{PORT}")
    print("Press Ctrl+C to stop the server")
    httpd.serve_forever()
