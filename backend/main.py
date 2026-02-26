from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uuid
import threading
import time

from agent.utils import clone_repo
from agent.runner import run_tests


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

runs = {}

class RunRequest(BaseModel):
    repoUrl: str
    teamName: str
    leaderName: str


@app.post("/run-agent")
def run_agent(data: RunRequest):

    run_id = str(uuid.uuid4())

    runs[run_id] = {
        "status": "RUNNING",
        "results": None
    }

    def simulate_agent():

        print("=== AGENT STARTED ===")

        try:
            # Clone repository
            repo_path = clone_repo(data.repoUrl, run_id)
            print("Repo cloned at:", repo_path)

            iterations = []
            fixes_applied = []

            # -------------------------
            # 1️⃣ FIRST TEST RUN
            # -------------------------
            print("Running initial tests...")
            result = run_tests(repo_path)

            iteration_status = "PASSED" if result["success"] else "FAILED"

            iterations.append({
                "iteration": 1,
                "status": iteration_status,
                "time": time.strftime("%H:%M:%S")
            })

            # -------------------------
            # 2️⃣ IF FAILED → FIX
            # -------------------------
            if not result["success"]:

                file_name, line_number = extract_failure_info(result["output"])

                if file_name and line_number:

                    fixed = apply_simple_assert_fix(repo_path, file_name, line_number)

                    if fixed:
                        fixes_applied.append({
                            "file": file_name,
                            "type": "LOGIC",
                            "line": line_number,
                            "fix": "Corrected assertion value",
                            "status": "Fixed"
                        })

                        # -------------------------
                        # 3️⃣ RUN AGAIN AFTER FIX
                        # -------------------------
                        print("Running tests after fix...")
                        result2 = run_tests(repo_path)

                        iteration_status2 = "PASSED" if result2["success"] else "FAILED"

                        iterations.append({
                            "iteration": 2,
                            "status": iteration_status2,
                            "time": time.strftime("%H:%M:%S")
                        })

            # -------------------------
            # FINAL STATUS
            # -------------------------
            final_status = iterations[-1]["status"]

            branch = f"{data.teamName}_{data.leaderName}_AI_Fix".upper().replace(" ", "_")

            total_iterations = len(iterations)

            final_score = 100
            speed_bonus = 10 if total_iterations <= 2 else 0
            efficiency_penalty = 0

            results = {
                "repo": data.repoUrl,
                "team": data.teamName,
                "leader": data.leaderName,
                "branch": branch,
                "failures": len(fixes_applied),
                "fixesApplied": len(fixes_applied),
                "ciStatus": final_status,
                "timeTaken": f"{total_iterations} iterations",
                "score": {
                    "base": 100,
                    "speedBonus": speed_bonus,
                    "efficiencyPenalty": efficiency_penalty,
                    "final": final_score + speed_bonus - efficiency_penalty
                },
                "fixes": fixes_applied,
                "timeline": iterations
            }

            runs[run_id]["status"] = "COMPLETED"
            runs[run_id]["results"] = results

            print("=== AGENT COMPLETED ===")

        except Exception as e:
            print("ERROR:", str(e))

            runs[run_id]["status"] = "COMPLETED"
            runs[run_id]["results"] = {
                "repo": data.repoUrl,
                "team": data.teamName,
                "leader": data.leaderName,
                "branch": "ERROR",
                "failures": 0,
                "fixesApplied": 0,
                "ciStatus": "FAILED",
                "timeTaken": "Error",
                "score": {
                    "base": 0,
                    "speedBonus": 0,
                    "efficiencyPenalty": 0,
                    "final": 0
                },
                "fixes": [],
                "timeline": []
            }

    threading.Thread(target=simulate_agent).start()

    return {"runId": run_id, "message": "Agent started"}


@app.get("/status/{run_id}")
def get_status(run_id: str):

    if run_id not in runs:
        return {"status": "NOT_FOUND"}

    return {
        "status": runs[run_id]["status"],
        "results": runs[run_id]["results"]
    }
