with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

# Let's search for 'Th' between 410000 and 415000
pos = content.find('Th', 410000, 415000)
while pos != -1:
    print(f"\n--- Occurrence of 'Th' at {pos}: ---")
    print(content[max(0, pos-100):min(len(content), pos+400)])
    pos = content.find('Th', pos+1, 415000)
