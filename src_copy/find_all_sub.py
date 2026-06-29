with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

subcomponents = ['qh', 'Qh', 'bh', 'Xh', 'xh', 'Th', 'Jh', 'ay', 'ey', 'Qv', 'ry', 'Mb', 'Xv', 'ng', 'rg', 'vh']

for name in subcomponents:
    print(f"\n======================================")
    print(f"Occurrences of '{name}' in index.js")
    print(f"======================================")
    
    pos = content.find(name)
    count = 0
    while pos != -1:
        count += 1
        print(f"Occurrence {count} at {pos}:")
        print(content[max(0, pos-100):min(len(content), pos+300)])
        pos = content.find(name, pos+1)
        if count >= 3:
            print("... (stopping after 3 occurrences)")
            break
