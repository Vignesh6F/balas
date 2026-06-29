import re

with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

# Let's search for Ch=[ and wh=[
for name in ['Ch', 'wh']:
    start_idx = content.find(name + '=[')
    if start_idx != -1:
        # String-aware bracket matching
        in_str = None
        escape = False
        bracket_count = 1
        i = start_idx + len(name) + 2
        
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
            elif char == '[':
                bracket_count += 1
            elif char == ']':
                bracket_count -= 1
                if bracket_count == 0:
                    print(f"\nExtracted {name}:")
                    print(content[start_idx:i+1])
                    break
            i += 1
            
# Also search for Sh
pos = content.find('Sh=')
if pos != -1:
    print("\nDefinition of Sh:")
    print(content[max(0, pos-50):pos+200])
