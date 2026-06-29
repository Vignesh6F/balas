with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

# Let's search for '$h' in index.js using string.find
pos = content.find('$h')
while pos != -1:
    print(f"\n--- Occurrence of '$h' at {pos}: ---")
    print(content[max(0, pos-100):min(len(content), pos+400)])
    pos = content.find('$h', pos+1)
