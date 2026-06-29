import re

with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

names = ['oy', 'Nb', 'ig', '$h']

for name in names:
    print(f"\n======================================")
    print(f"Occurrences of word '{name}' in index.js")
    print(f"======================================")
    
    # Find all matches of word name
    matches = [m.start() for m in re.finditer(r'\b' + re.escape(name) + r'\b', content)]
    print(f"Total occurrences: {len(matches)}")
    for idx, pos in enumerate(matches[:5]):
        print(f"Occurrence {idx+1} at {pos}:")
        print(content[max(0, pos-100):min(len(content), pos+400)])
