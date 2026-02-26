import subprocess

def run(repo_path):

    try:
        result = subprocess.run(
            ["npm", "test", "--silent"],
            cwd=repo_path,
            capture_output=True,
            text=True
        )

        success = result.returncode == 0

        return {
            "success": success,
            "output": result.stdout + result.stderr
        }

    except Exception as e:
        return {
            "success": False,
            "output": str(e)
        }
