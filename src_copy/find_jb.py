with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

pos = content.find('function jb(')
if pos == -1:
    pos = content.find('jb=')

if pos != -1:
    print("Found jb definition:")
    print(content[max(0, pos-100):pos+1500])
else:
    print("Not found jb")
