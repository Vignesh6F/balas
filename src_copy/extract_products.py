import re
import json

with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

# Let's search for arrays or variables containing products
# Typically they look like: const products = [...] or [{name:"...", ...}]
# We can find all string lists or objects with categories, names, prices etc.
# Let's find matches of: {id:...,name:...,category:...} or similar objects in minified form
# In minified form, they might look like: {id:1,name:"...",category:"..."} or similar
matches = re.findall(r'\{[^{}]*name:[^{}]*\}', content)
print("Found name-containing objects:", len(matches))
for m in matches[:20]:
    print("Match:", m)

# Let's print out text strings that look like product names or details
# Let's search for categories:
categories = ['Android System', 'Seat Cover', 'Floor Mat', 'Sun Film', 'Audio', 'Light', 'Carrier', 'Camera']
# Let's print sections of index.js containing these categories
for cat in categories:
    pos = content.find(cat)
    if pos != -1:
        print(f"\n--- Context around '{cat}' (position {pos}): ---")
        print(content[max(0, pos-100):min(len(content), pos+400)])
