import os

def detect_project(repo_path):

    if os.path.exists(os.path.join(repo_path, "requirements.txt")):
        return "python"

    if os.path.exists(os.path.join(repo_path, "package.json")):
        return "node"

    # fallback: detect test_*.py files
    for root, dirs, files in os.walk(repo_path):
        for file in files:
            if file.startswith("test_") and file.endswith(".py"):
                return "python"

    return "unknown"
