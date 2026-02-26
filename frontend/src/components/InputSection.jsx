import { useState } from "react";
import { startAgent, getStatus } from "../services/api";
import { useAgentStore } from "../context/agentStore";

function InputSection() {
  const [repoUrl, setRepoUrl] = useState("");
  const [teamName, setTeamName] = useState("");
  const [leaderName, setLeaderName] = useState("");

  const {
    setLoading,
    setRunSummary,
    setScore,
    setFixes,
    setTimeline
  } = useAgentStore();

  const handleRun = async () => {
    try {
      if (!repoUrl || !teamName || !leaderName) {
        alert("Please fill all fields");
        return;
      }

      setLoading(true);

      const response = await startAgent({
        repoUrl,
        teamName,
        leaderName,
      });

      const runId = response.data.runId;

      if (!runId) {
        throw new Error("Run ID not returned from backend");
      }

      console.log("Run ID:", runId);

      pollStatus(runId);

    } catch (error) {
      console.error("Backend error:", error);
      alert("Failed to start agent");
      setLoading(false);
    }
  };

  const pollStatus = (runId) => {

    const interval = setInterval(async () => {
      try {
        const res = await getStatus(runId);

        const status = res.data.status;

        console.log("Polling status:", status);

        if (status === "NOT_FOUND") {
          console.warn("Run ID not found. Retrying...");
          return; // do not stop polling
        }

        if (status === "COMPLETED") {
          clearInterval(interval);

          const results = res.data.results;

          console.log("Agent completed:", results);

          // ✅ Update global store
          setRunSummary({
            repo: results.repo,
            team: results.team,
            leader: results.leader,
            branch: results.branch,
            failures: results.failures,
            fixesApplied: results.fixesApplied,
            ciStatus: results.ciStatus,
            timeTaken: results.timeTaken,
          });

          setScore(results.score);
          setFixes(results.fixes);
          setTimeline(results.timeline);

          setLoading(false);
        }

      } catch (err) {
        console.error("Polling error:", err);
        // do not clear interval immediately
      }
    }, 1000); // 🔥 1 second polling (faster)
  };

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-semibold mb-6">
        Repository Input
      </h2>

      <input
        type="text"
        placeholder="GitHub Repository URL"
        value={repoUrl}
        onChange={(e) => setRepoUrl(e.target.value)}
        className="w-full p-3 mb-4 rounded-lg bg-slate-700 text-white"
      />

      <input
        type="text"
        placeholder="Team Name"
        value={teamName}
        onChange={(e) => setTeamName(e.target.value)}
        className="w-full p-3 mb-4 rounded-lg bg-slate-700 text-white"
      />

      <input
        type="text"
        placeholder="Leader Name"
        value={leaderName}
        onChange={(e) => setLeaderName(e.target.value)}
        className="w-full p-3 mb-4 rounded-lg bg-slate-700 text-white"
      />

      <button
        onClick={handleRun}
        className="w-full p-3 rounded-lg font-semibold bg-blue-600 hover:bg-blue-700"
      >
        Run Agent 🚀
      </button>
    </div>
  );
}

export default InputSection;
