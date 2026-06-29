import os
import json
import urllib.request
import urllib.error

# Ensure output directory exists
out_dir = '/home/vignesh/Desktop/project_accessories/public/assets'
os.makedirs(out_dir, exist_ok=True)

# Load assets_list.json
with open('/home/vignesh/Desktop/project_accessories/src_copy/assets_list.json', 'r') as f:
    assets_data = json.load(f)

# Load gallery mappings
try:
    with open('/home/vignesh/Desktop/project_accessories/src_copy/gallery_mappings.json', 'r') as f:
        gallery_data = json.load(f)
except Exception:
    gallery_data = {}

# Set of all assets to download
all_assets = set(assets_data.get('assets', []))
for num, path in gallery_data.items():
    all_assets.add(path)

# Let's make sure we include favicon
all_assets.add('/assets/fav-C4XfthH0.png')

print(f"Total unique assets to download: {len(all_assets)}")

# Download base URL
base_url = "https://www.citycardecors.com"

downloaded = 0
failed = 0

for asset in sorted(list(all_assets)):
    # asset is like '/assets/1-bYWf4HfT.png'
    # URL will be 'https://www.citycardecors.com/assets/1-bYWf4HfT.png'
    clean_path = asset.lstrip('/')
    url = f"{base_url}/{clean_path}"
    
    local_path = os.path.join('/home/vignesh/Desktop/project_accessories/public', clean_path)
    # Ensure subdirectory (like public/assets) exists
    os.makedirs(os.path.dirname(local_path), exist_ok=True)
    
    if os.path.exists(local_path) and os.path.getsize(local_path) > 0:
        # Already downloaded
        downloaded += 1
        continue
        
    try:
        print(f"Downloading {url} -> {local_path} ...")
        urllib.request.urlretrieve(url, local_path)
        downloaded += 1
    except urllib.error.HTTPError as e:
        print(f"Failed to download {url}: HTTP Error {e.code}")
        failed += 1
    except Exception as e:
        print(f"Failed to download {url}: {e}")
        failed += 1

print(f"\nDownload completed: {downloaded} downloaded successfully, {failed} failed.")
