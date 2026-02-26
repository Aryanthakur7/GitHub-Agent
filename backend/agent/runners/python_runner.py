import subprocess

def run(repo_path):

    try:
        result = subprocess.run(
            ["pytest", "-q", "--disable-warnings"],
            cwd=repo_path,
            capture_output=True,
            text=True
        )

        success = result.returncode == 0

        print("Return code:", result.returncode)
        print("=== TEST OUTPUT ===")
        print(result.stdout)
        print(result.stderr)

        return {
            "success": success,
            "output": result.stdout + result.stderr
        }

    except Exception as e:
        return {
            "success": False,
            "output": str(e)
        }
