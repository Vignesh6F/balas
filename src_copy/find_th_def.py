with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

# Search for 'Th' in index.js after pos 300,000
pos = content.find('Th', 300000)
while pos != -1:
    print(f"\n--- Occurrence of 'Th' at {pos}: ---")
    print(content[max(0, pos-100):min(len(content), pos+400)])
    pos = content.find('Th', pos+1)
