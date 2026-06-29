with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

pos = content.find('function Zv')
if pos == -1:
    pos = content.find('Zv=')

if pos != -1:
    print("Found Zv definition:")
    print(content[max(0, pos-100):pos+1200])
else:
    print("Not found Zv")
