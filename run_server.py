import http.server
import socketserver
import os

PORT = 8000

# Ensure the working directory is correct
os.chdir(os.path.dirname(os.path.abspath(__file__)))

class MyHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Allow cross-origin for local testing
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()

def run():
    with socketserver.TCPServer(("", PORT), MyHandler) as httpd:
        print(f"--- Catholic Face App Server ---")
        print(f"Server started at http://localhost:{PORT}")
        print("Ready for camera and JSON access.")
        print("Press Ctrl+C to stop.")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nStopping server...")
            httpd.shutdown()

if __name__ == "__main__":
    run()
