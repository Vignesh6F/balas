import re
import json

with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

# Find the object mapping: {"../assets/gallery-images/1.png":sy, ...}
# Let's search for the pattern
match = re.search(r'\{"\.\./assets/gallery-images/1\.png":[a-zA-Z0-9_]+[^{}]*\}', content)
if not match:
    print("Could not find gallery-images mapping object")
    exit(1)

mapping_str = match.group(0)
print("Mapping object found, length:", len(mapping_str))

# Parse the mapping object manually or with regex
# Entries look like: "../assets/gallery-images/10.png":cy
entries = re.findall(r'"\.\./assets/gallery-images/([0-9]+)\.png":([a-zA-Z0-9_]+)', mapping_str)
print(f"Found {len(entries)} mapping entries")

# Now let's look up the definitions of the target variables (like sy, cy, ly...)
# Typically they look like: var sy="/assets/1-BM0w-DcB.png" or sy="/assets/..."
# Or in minified ES6, they might be: sy="/assets/..." or sy=n("/assets/...")
# Let's search for definitions: variable_name = "/assets/..." or variable_name = "..."
var_to_asset = {}
for num, var_name in entries:
    # Look for var_name = "something"
    # Or var_name = "/assets/something"
    # Let's search for var_name followed by = or =something("/assets/...")
    # Typically in minified Vite: var_name="/assets/1-BM0w-DcB.png"
    # Let's write a regex that matches: var_name = "/assets/..." or similar
    pattern = r'\b' + re.escape(var_name) + r'\s*=\s*[`"\']([^`"\']+)[`"\']'
    var_match = re.search(pattern, content)
    if var_match:
        asset_path = var_match.group(1)
        var_to_asset[num] = asset_path
    else:
        # Also check with some function wrapping like: var sy=r("/assets/1-BM0w-DcB.png") or similar
        pattern_func = r'\b' + re.escape(var_name) + r'\s*=\s*[a-zA-Z0-9_]+\s*\(\s*[`"\']([^`"\']+)[`"\']\s*\)'
        var_match_func = re.search(pattern_func, content)
        if var_match_func:
            asset_path = var_match_func.group(1)
            var_to_asset[num] = asset_path
        else:
            # Let's try searching for var_name in the text to see how it's defined
            # Print a snippet of where the variable is defined
            pos = content.find(var_name + "=")
            if pos != -1:
                snippet = content[max(0, pos-10):pos+100]
                # Try to extract asset from the snippet
                asset_match = re.search(r'[/a-zA-Z0-9_\-\.]+\.(?:png|jpg|jpeg|mp4|svg)', snippet)
                if asset_match:
                    var_to_asset[num] = asset_match.group(0)
                else:
                    print(f"Var {var_name} defined in: {snippet}")

print("\nResolved gallery mappings:")
for num in sorted(var_to_asset.keys(), key=int):
    print(f"Gallery Image {num} -> {var_to_asset[num]}")

# Save the gallery mappings to a JSON
with open('/home/vignesh/Desktop/project_accessories/src_copy/gallery_mappings.json', 'w') as out:
    json.dump(var_to_asset, out, indent=2)
