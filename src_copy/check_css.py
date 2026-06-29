import re

with open('/home/vignesh/Desktop/project_accessories/src_copy/index.css', 'r') as f:
    content = f.read()

# Let's search for custom classes or rules that are not standard Tailwind
# Examples: custom scrollbar, custom animations, custom font-face
# Look for scrollbar
scrollbars = re.findall(r'[^}]*scrollbar[^}]*\{[^}]*\}', content)
print("Scrollbar rules found:", len(scrollbars))
for s in scrollbars[:5]:
    print(" -", s)

# Look for custom @keyframes or animation-related rules
keyframes = re.findall(r'@[a-zA-Z\-]*keyframes[^}]*\{[^}]*\}', content)
print("\nKeyframes found:", len(keyframes))

# Look for custom classes that might be defined at the end of the file
# In compiled Tailwind, the custom components usually come at the base or components layer
# Let's check for any custom classes like .gallery-wrapper or similar
gallery_rules = re.findall(r'[^}]*gallery[^}]*\{[^}]*\}', content)
print("\nGallery-related rules found:", len(gallery_rules))
for g in gallery_rules[:10]:
    print(" -", g.strip()[:150])
