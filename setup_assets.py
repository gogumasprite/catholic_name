import os
import urllib.request

# Configuration
VENDOR_DIR = os.path.join("js", "vendor")
FILES_TO_DOWNLOAD = {
    # MediaPipe Vision Bundle (using the CDN version that works locally if served via server)
    "vision_bundle.js": "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/vision_bundle.js",
    
    # MediaPipe Face Landmarker Model (.task file)
    "face_landmarker.task": "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
    
    # QRCode Library
    "qrcode.min.js": "https://cdn.rawgit.com/davidshimjs/qrcodejs/gh-pages/qrcode.min.js"
}

def setup():
    print("--- Catholic Face App Asset Setup ---")
    
    # Create vendor directory if it doesn't exist
    if not os.path.exists(VENDOR_DIR):
        os.makedirs(VENDOR_DIR)
        print(f"Created directory: {VENDOR_DIR}")
    
    for filename, url in FILES_TO_DOWNLOAD.items():
        filepath = os.path.join(VENDOR_DIR, filename)
        
        print(f"Downloading {filename}...")
        try:
            # Use a User-Agent to avoid potential blocks
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req) as response, open(filepath, 'wb') as out_file:
                out_file.write(response.read())
            print(f"Successfully saved to {filepath}")
        except Exception as e:
            print(f"Error downloading {filename}: {e}")

if __name__ == "__main__":
    setup()
    print("\nSetup Complete. You can now run the server.")
