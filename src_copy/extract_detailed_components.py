import re
import os

with open('/home/vignesh/Desktop/project_accessories/src_copy/index.js', 'r') as f:
    content = f.read()

subcomponents = {
    'qh': 'Hero Slider',
    'Qh': 'Services Section',
    'bh': 'About Preview Section',
    'Xh': 'Products Showcase Section',
    'xh': 'Call To Action Banner',
    'Jh': 'Video Showcase Section',
    'ay': 'About Page Hero',
    'ey': 'About Page Content',
    'Qv': 'About Page Stats',
    'ry': 'About Page Why Choose Us',
    'Mb': 'Products Page Grid',
    'Xv': 'Brands Slider',
    'ng': 'Contact Page Hero',
    'rg': 'Contact Page Form & Map',
    'vh': 'Header Component',
    'eg': 'Footer Component'
}

output_dir = '/home/vignesh/Desktop/project_accessories/src_copy/extracted_components'
os.makedirs(output_dir, exist_ok=True)

def extract_function(name):
    # Find patterns like: function name(
    pos_func = content.find(f"function {name}(")
    if pos_func != -1:
        start_idx = pos_func
        brace_start = content.find('{', start_idx)
        if brace_start == -1:
            return None
        brace_count = 1
        i = brace_start + 1
        in_str = None
        escape = False
        while i < len(content):
            char = content[i]
            if escape:
                escape = False
                i += 1
                continue
            if char == '\\':
                escape = True
                i += 1
                continue
            if in_str:
                if char == in_str:
                    in_str = None
                i += 1
                continue
            if char in ['"', "'", '`']:
                in_str = char
            elif char == '{':
                brace_count += 1
            elif char == '}':
                brace_count -= 1
                if brace_count == 0:
                    return content[start_idx:i+1]
            i += 1
        return None
        
    # Search for arrow function
    pos_arrow = -1
    match = re.search(r'\b' + re.escape(name) + r'\s*=\s*(?:\([^)]*\)|[a-zA-Z0-9_]+)\s*=>', content)
    if match:
        pos_arrow = match.start()
            
    if pos_arrow != -1:
        start_idx = pos_arrow
        arrow_idx = content.find('=>', start_idx)
        if arrow_idx == -1:
            return None
        
        # Look at what comes after the arrow '=>'
        expr_start = arrow_idx + 2
        while expr_start < len(content) and content[expr_start].isspace():
            expr_start += 1
            
        if expr_start >= len(content):
            return None
            
        # Check if it starts with (0,Y.jsx)( or (0,Y.jsxs)( or similar
        # E.g. (0,Y.jsxs)(... or (0,Y.jsx)(...
        # In minified React, this is a common pattern: (0,Y.jsxs)(Type, Props)
        prefix_match = re.match(r'\(\s*[0-9]+\s*,\s*[a-zA-Z0-9_]+\.[a-zA-Z0-9_]+\s*\)\s*\(', content[expr_start:])
        if prefix_match:
            # We have (0, Y.jsxs)(
            # Let's find the matching parenthesis of the second '('
            # The second '(' starts after the prefix (excluding the last character which is '(')
            # Actually, the prefix_match ends with '('
            # So the second '(' is at index: expr_start + prefix_match.end() - 1
            second_paren_start = expr_start + prefix_match.end() - 1
            
            paren_count = 1
            i = second_paren_start + 1
            in_str = None
            escape = False
            while i < len(content):
                char = content[i]
                if escape:
                    escape = False
                    i += 1
                    continue
                if char == '\\':
                    escape = True
                    i += 1
                    continue
                if in_str:
                    if char == in_str:
                        in_str = None
                    i += 1
                    continue
                if char in ['"', "'", '`']:
                    in_str = char
                elif char == '(':
                    paren_count += 1
                elif char == ')':
                    paren_count -= 1
                    if paren_count == 0:
                        return content[start_idx:i+1]
                i += 1
        else:
            # Standard matching (starts with '(' or '{' or other)
            first_char = content[expr_start]
            if first_char == '(':
                paren_count = 1
                i = expr_start + 1
                in_str = None
                escape = False
                while i < len(content):
                    char = content[i]
                    if escape:
                        escape = False
                        i += 1
                        continue
                    if char == '\\':
                        escape = True
                        i += 1
                        continue
                    if in_str:
                        if char == in_str:
                            in_str = None
                        i += 1
                        continue
                    if char in ['"', "'", '`']:
                        in_str = char
                    elif char == '(':
                        paren_count += 1
                    elif char == ')':
                        paren_count -= 1
                        if paren_count == 0:
                            return content[start_idx:i+1]
                    i += 1
            elif first_char == '{':
                brace_count = 1
                i = expr_start + 1
                in_str = None
                escape = False
                while i < len(content):
                    char = content[i]
                    if escape:
                        escape = False
                        i += 1
                        continue
                    if char == '\\':
                        escape = True
                        i += 1
                        continue
                    if in_str:
                        if char == in_str:
                            in_str = None
                        i += 1
                        continue
                    if char in ['"', "'", '`']:
                        in_str = char
                    elif char == '{':
                        brace_count += 1
                    elif char == '}':
                        brace_count -= 1
                        if brace_count == 0:
                            return content[start_idx:i+1]
                    i += 1
            else:
                # Simple expression, read until next comma or semicolon or newline
                i = expr_start
                while i < len(content) and content[i] not in [';', ',', '\n']:
                    i += 1
                return content[start_idx:i]
                
    return None

for name, label in subcomponents.items():
    print(f"Extracting {label} ({name})...")
    code = extract_function(name)
    if code:
        print(f" -> Found! Length: {len(code)}")
        with open(os.path.join(output_dir, f"{name}_{name}.jsx"), 'w') as outf:
            outf.write(code)
    else:
        print(" -> Not found.")
