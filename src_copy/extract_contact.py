import re

with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

# Search for phone numbers, e.g. 93639 or other phone patterns, or "Thanakkankulam" or "Madurai"
phone_matches = re.findall(r'\+?[0-9]{2,4}\s?[0-9]{3,5}\s?[0-9]{3,5}', content)
print("Phone number matches:", set(phone_matches))

# Let's search for text around "Madurai" or "Thanakkankulam"
pos = content.find("Madurai")
while pos != -1:
    print(f"\n--- Context around 'Madurai' at {pos}: ---")
    print(content[max(0, pos-200):min(len(content), pos+400)])
    pos = content.find("Madurai", pos+1)
    if len(re.findall("Madurai", content[:pos])) > 10:
        print("... (too many matches, stopping)")
        break
