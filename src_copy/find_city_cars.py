import os

search_dir = '/home/vignesh/Desktop/project_accessories'
exclude_dirs = ['node_modules', 'src_copy', '.git']

matches = []
for root, dirs, files in os.walk(search_dir):
    dirs[:] = [d for d in dirs if d not in exclude_dirs]
    for file in files:
        if file.endswith(('.jsx', '.js', '.html', '.css')):
            path = os.path.join(root, file)
            try:
                with open(path, 'r', encoding='utf-8') as f:
                    lines = f.readlines()
                for idx, line in enumerate(lines):
                    line_lower = line.lower()
                    # Check for 'city car' or 'citycardecors' or 'city cardecors'
                    # we want to find actual brand text matches
                    if 'city' in line_lower and 'opacity' not in line_lower:
                        matches.append({
                            'file': os.path.relpath(path, search_dir),
                            'line': idx + 1,
                            'content': line.strip()
                        })
            except Exception as e:
                pass

print(f"Found {len(matches)} actual matches:")
for match in matches:
    print(f"{match['file']}:{match['line']}: {match['content']}")
