import re

with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

subcomponents = [
    # Home Page Sections
    'qh', 'Qh', 'bh', 'Xh', 'xh', 'Th', 'Jh',
    # About Page Sections
    'ay', 'ey', 'Qv', 'ry',
    # Products Page Sections
    'Mb', 'Xv',
    # Contact Page Sections
    'ng', 'rg',
    # Footer & Header
    'eg', 'vh'
]

for name in subcomponents:
    print(f"\n======================================")
    print(f"Subcomponent '{name}' in index.js")
    print(f"======================================")
    
    # Try searching for: function name()
    # Or const name = () =>
    pos = content.find(f"function {name}(")
    if pos != -1:
        print(f"Found function definition at position {pos}")
        print(content[pos:pos+1500])
    else:
        pos = content.find(f"var {name}=")
        if pos == -1:
            pos = content.find(f"let {name}=")
        if pos == -1:
            pos = content.find(f"const {name}=")
        if pos == -1:
            pos = content.find(f" {name}=")
        
        if pos != -1:
            print(f"Found variable definition at position {pos}")
            print(content[pos:pos+1500])
        else:
            print("Could not find definition")
