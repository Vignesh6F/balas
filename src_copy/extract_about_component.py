import re

with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

# Let's find occurrences of '/about' in index.js
pos = content.find("'/about'")
if pos == -1:
    pos = content.find('"/about"')
if pos == -1:
    pos = content.find('`/about`')

while pos != -1:
    print(f"\n--- Context around '/about' at {pos}: ---")
    print(content[max(0, pos-200):min(len(content), pos+800)])
    pos = content.find("'/about'", pos+1)
