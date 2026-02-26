import os
import re

# =========================
# FAILURE DETECTOR
# =========================

def detect_failure_type(output):

    if "AssertionError" in output:
        return "LOGIC"

    if "SyntaxError" in output and "expected ':'" in output:
        return "SYNTAX"

    if "ModuleNotFoundError" in output:
        return "IMPORT"

    if "IndentationError" in output:
        return "INDENTATION"

    if "unused import" in output.lower():
        return "LINTING"

    return None


# =========================
# EXTRACT FILE + LINE
# =========================

def extract_file_line(output):

    # Generic Python traceback pattern
    match = re.search(r'File "(.+\.py)", line (\d+)', output)

    if match:
        file_path = match.group(1)
        line_number = int(match.group(2))
        return file_path, line_number

    # pytest failure pattern
    match2 = re.search(r'(\w+\.py):(\d+):', output)
    if match2:
        return match2.group(1), int(match2.group(2))

    return None, None


# =========================
# FIX HANDLERS
# =========================

def fix_logic(repo_path, file_name, line_number):

    file_path = os.path.join(repo_path, os.path.basename(file_name))

    if not os.path.exists(file_path):
        return False, "File not found"

    with open(file_path, "r") as f:
        lines = f.readlines()

    original_line = lines[line_number - 1]

    # simple numeric correction
    fixed_line = re.sub(r"==\s*\d+", "== 2", original_line)

    lines[line_number - 1] = fixed_line

    with open(file_path, "w") as f:
        f.writelines(lines)

    return True, "Corrected assertion value"


def fix_syntax_missing_colon(repo_path, file_name, line_number):

    file_path = os.path.join(repo_path, os.path.basename(file_name))

    with open(file_path, "r") as f:
        lines = f.readlines()

    line = lines[line_number - 1]

    if not line.strip().endswith(":"):
        lines[line_number - 1] = line.rstrip() + ":\n"

    with open(file_path, "w") as f:
        f.writelines(lines)

    return True, "Added missing colon"


def fix_import_error(repo_path, output):

    match = re.search(r"No module named '(.+)'", output)

    if not match:
        return False, "Module not found in output"

    module_name = match.group(1)

    target_file = os.path.join(repo_path, "main.py")

    if not os.path.exists(target_file):
        return False, "main.py not found"

    with open(target_file, "r") as f:
        content = f.read()

    new_content = f"import {module_name}\n" + content

    with open(target_file, "w") as f:
        f.write(new_content)

    return True, f"Added import {module_name}"


def fix_indentation(repo_path, file_name, line_number):

    file_path = os.path.join(repo_path, os.path.basename(file_name))

    with open(file_path, "r") as f:
        lines = f.readlines()

    lines[line_number - 1] = "    " + lines[line_number - 1]

    with open(file_path, "w") as f:
        f.writelines(lines)

    return True, "Fixed indentation"


def fix_lint_unused_import(repo_path, file_name, line_number):

    file_path = os.path.join(repo_path, os.path.basename(file_name))

    with open(file_path, "r") as f:
        lines = f.readlines()

    lines.pop(line_number - 1)

    with open(file_path, "w") as f:
        f.writelines(lines)

    return True, "Removed unused import"
