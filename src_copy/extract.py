import re

with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

# Let's search for matches of typical React Router paths, links or strings
paths = re.findall(r'path\s*:\s*[`"\']([^`"\']+)[`"\']', content)
print("Paths found:", set(paths))

# Find all string literals (backticks, double quotes, single quotes)
strings = re.findall(r'[`"\']([a-zA-Z0-9\s,\.\-\!\?&/]{5,120})[`"\']', content)

keywords = ['decor', 'car', 'accessory', 'services', 'contact', 'about', 'audio', 'seat', 'mat', 'light', 'coating', 'film', 'camera', 'android', 'system', 'infotainment']
interesting = []
for s in strings:
    s_lower = s.lower()
    if any(k in s_lower for k in keywords) or '/' in s_lower:
        interesting.append(s.strip())

print("\nTotal interesting strings found:", len(interesting))
for s in sorted(list(set(interesting))):
    if len(s) > 10:
        print(" -", s)
