import re

with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

# Let's search for assignments or function declarations of Th
# Th=...
matches = []
for m in re.finditer(r'\bTh\s*=\s*', content):
    pos = m.start()
    matches.append(pos)
    print(f"Found assignment Th= at {pos}:")
    print(content[max(0, pos-100):min(len(content), pos+400)])

for m in re.finditer(r'function\s+Th\b', content):
    pos = m.start()
    matches.append(pos)
    print(f"Found function declaration function Th at {pos}:")
    print(content[max(0, pos-100):min(len(content), pos+400)])

print(f"Total definition-like matches: {len(matches)}")
