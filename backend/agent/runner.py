import traceback
from agent.detector import detect_project
from agent.runners.python_runner import run as python_run
from agent.runners.node_runner import run as node_run


def run_tests(repo_path):
    """
    Detect project type and run appropriate test runner.
    Returns:
    {
        "success": bool,
        "output": str
    }
    """

    try:
        project_type = detect_project(repo_path)

        print("Detected project type:", project_type)

        if project_type == "python":
            return python_run(repo_path)

        elif project_type == "node":
            return node_run(repo_path)

        else:
            return {
                "success": False,
                "output": "Unsupported project type"
            }

    except Exception as e:
        print("Runner Error:", str(e))
        print(traceback.format_exc())

        return {
            "success": False,
            "output": f"Runner exception: {str(e)}"
        }
