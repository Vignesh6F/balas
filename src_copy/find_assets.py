import re
import json

with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

# Let's find all instances of /assets/ followed by characters and file extensions
# In Vite builds, assets are typically like /assets/name-hash.ext
# So we can match /assets/[a-zA-Z0-9_\-\.]+
assets = re.findall(r'/assets/[a-zA-Z0-9_\-\.]+\.(?:png|jpg|jpeg|mp4|svg|webp|gif)', content)

# Also let's search for gallery images relative paths in Vite
gallery_assets = re.findall(r'\.\./assets/gallery-images/[0-9]+\.png', content)

print("Total assets found:", len(assets))
print("Total gallery assets found:", len(gallery_assets))

all_unique_assets = sorted(list(set(assets)))
print("\nUnique assets sample:")
for a in all_unique_assets[:30]:
    print(" -", a)

# Let's write them to a JSON file
with open('/home/vignesh/Desktop/project_accessories/src_copy/assets_list.json', 'w') as out:
    json.dump({
        'assets': all_unique_assets,
        'gallery': sorted(list(set(gallery_assets)))
    }, out, indent=2)
