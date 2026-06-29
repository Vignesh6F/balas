import re

with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

name = 'Th'
pos_arrow = content.find('Th=()=>')
if pos_arrow == -1:
    pos_arrow = content.find('Th=e=>')
if pos_arrow == -1:
    match = re.search(r'\bTh\s*=\s*(?:\([^)]*\)|[a-zA-Z0-9_]+)\s*=>', content)
    if match:
        pos_arrow = match.start()

if pos_arrow != -1:
    start_idx = pos_arrow
    arrow_idx = content.find('=>', start_idx)
    expr_start = arrow_idx + 2
    while expr_start < len(content) and content[expr_start].isspace():
        expr_start += 1
        
    prefix_match = re.match(r'\(\s*[0-9]+\s*,\s*[a-zA-Z0-9_]+\.[a-zA-Z0-9_]+\s*\)\s*\(', content[expr_start:])
    if prefix_match:
        second_paren_start = expr_start + prefix_match.end() - 1
        paren_count = 1
        i = second_paren_start + 1
        in_str = None
        escape = False
        while i < len(content):
            char = content[i]
            if escape:
                escape = False
                i += 1
                continue
            if char == '\\':
                escape = True
                i += 1
                continue
            if in_str:
                if char == in_str:
                    in_str = None
                i += 1
                continue
            if char in ['"', "'", '`']:
                in_str = char
            elif char == '(':
                paren_count += 1
            elif char == ')':
                paren_count -= 1
                if paren_count == 0:
                    code = content[start_idx:i+1]
                    print("Found! Length:", len(code))
                    with open('/home/vignesh/Desktop/project_accessories/src_copy/extracted_components/Th_Th.jsx', 'w') as out:
                        out.write(code)
                    break
            i += 1
else:
    print("Not found")
