import re

with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

components = {
    'oy': 'About',
    'Nb': 'Products',
    'kb': 'Gallery',
    'ig': 'Contact',
    '$h': 'Home'
}

for name, label in components.items():
    print(f"\n======================================")
    print(f"Searching for component '{label}' ({name})")
    print(f"======================================")
    
    # Let's search for name = () =>
    # Or name = function()
    # In minified code, it might look like: var oy=()=>(0,Y.jsxs)(... or oy=()=>...
    pos = content.find(f"var {name}=")
    if pos == -1:
        pos = content.find(f"let {name}=")
    if pos == -1:
        pos = content.find(f"const {name}=")
    if pos == -1:
        pos = content.find(f" {name}=")
    
    if pos != -1:
        print(f"Found definition at position {pos}")
        # Print next 2000 characters
        print(content[pos:pos+3000])
    else:
        # Let's search for any assignment like name=()=>
        match = re.search(r'\b' + re.escape(name) + r'\s*=\s*(?:\([^)]*\)|[a-zA-Z0-9_]+)\s*=>', content)
        if match:
            pos = match.start()
            print(f"Found arrow function at position {pos}")
            print(content[pos:pos+3000])
        else:
            print("Could not find definition")
