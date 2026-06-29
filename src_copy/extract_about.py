import re

with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

# Let's search for "About" text and print context
pos = content.find("About Us")
if pos == -1:
    pos = content.find("About")

while pos != -1:
    print(f"\n--- Context around 'About/About Us' at {pos}: ---")
    print(content[max(0, pos-200):min(len(content), pos+400)])
    pos = content.find("About Us", pos+1)
    if len(re.findall("About Us", content[:pos])) > 5:
        print("... (too many matches, stopping)")
        break
