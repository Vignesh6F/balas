import re
import json

with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

# Let's find start of Ab=[
start_idx = content.find('Ab=[')
if start_idx == -1:
    print("Could not find 'Ab=['")
    exit(1)

print("Found 'Ab=[' at index:", start_idx)

# String-aware bracket matching
in_str = None
escape = False
bracket_count = 0
end_idx = -1

# We start parsing from the '[' in 'Ab=[' (index = start_idx + 3)
i = start_idx + 3
bracket_count = 1  # We are entering the main array bracket

i += 1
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
    
    # Not in string
    if char in ['"', "'", '`']:
        in_str = char
    elif char == '[':
        bracket_count += 1
    elif char == ']':
        bracket_count -= 1
        if bracket_count == 0:
            end_idx = i + 1
            break
    i += 1

if end_idx != -1:
    array_content = content[start_idx:end_idx]
    print("Successfully extracted array content!")
    print("Length:", len(array_content))
    with open('/home/vignesh/Desktop/project_accessories/src_copy/raw_products.txt', 'w') as out:
        out.write(array_content)
else:
    print("Failed to find matching close bracket, bracket_count was:", bracket_count)
