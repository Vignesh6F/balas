import re

with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

start_idx = content.find('$v=[')
if start_idx == -1:
    print("Could not find '$v=['")
    exit(1)

print("Found '$v=[' at index:", start_idx)

# String-aware bracket matching
in_str = None
escape = False
bracket_count = 1
i = start_idx + 4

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
            print("\nExtracted $v:")
            print(content[start_idx:i+1])
            break
    i += 1
