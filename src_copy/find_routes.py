import re

with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

# React router setup typically looks like:
# path:"/about",element:
# Let's search for paths in the router:
# path:"/about" or path:'/about' or path:`/about`
routes = ['/', '/products', '/about', '/gallery', '/contact']
for r in routes:
    # Look for path: "route"
    # Find all occurrences and print context
    pos = content.find(f'path:`{r}`')
    if pos == -1:
        pos = content.find(f'path:"{r}"')
    if pos == -1:
        pos = content.find(f"path:'{r}'")
    
    if pos != -1:
        print(f"\n--- Context for route '{r}' at {pos}: ---")
        print(content[max(0, pos-100):min(len(content), pos+400)])
    else:
        print(f"Could not find exact route match for '{r}'")
