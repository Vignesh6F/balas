with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

# Let's search for ty=
pos = content.find('ty=[')
if pos == -1:
    pos = content.find(' ty=')

if pos != -1:
    print("Found ty:")
    print(content[max(0, pos-50):pos+800])

# Let's search for function ny
pos_ny = content.find('function ny(')
if pos_ny == -1:
    pos_ny = content.find('ny=')

if pos_ny != -1:
    print("\nFound ny:")
    print(content[max(0, pos_ny-50):pos_ny+1200])
