import { useAgentStore } from "../context/agentStore";

function RunSummary() {
  const { runSummary } = useAgentStore();

  if (!runSummary){
  return (
    <div className="bg-slate-800 p-6 rounded-xl">
      <h2 className="text-xl font-semibold mb-4">Run Summary</h2>
      <p className="text-slate-400">No run executed yet.</p>
    </div>
  );
}

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg transform transition-all duration-500 hover:scale-[1.01]">

      <h2 className="text-xl font-semibold mb-6">
        Run Summary
      </h2>

      <div className="grid md:grid-cols-2 gap-4 text-sm">

        <div>
          <span className="text-gray-400">Repository:</span>
          <p className="font-mono break-all">{runSummary.repo}</p>
        </div>

        <div>
          <span className="text-gray-400">Branch Created:</span>
          <p className="font-mono text-green-400">{runSummary.branch}</p>
        </div>

        <div>
          <span className="text-gray-400">Team:</span>
          <p>{runSummary.team}</p>
        </div>

        <div>
          <span className="text-gray-400">Leader:</span>
          <p>{runSummary.leader}</p>
        </div>

        <div>
          <span className="text-gray-400">Failures Detected:</span>
          <p>{runSummary.failures}</p>
        </div>

        <div>
          <span className="text-gray-400">Fixes Applied:</span>
          <p>{runSummary.fixesApplied}</p>
        </div>

        <div>
          <span className="text-gray-400">Time Taken:</span>
          <p>{runSummary.timeTaken}</p>
        </div>

        <div>
          <span className="text-gray-400">Final CI/CD Status:</span>
          <div className="mt-1">
            <span
              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                runSummary.status === "PASSED"
                  ? "bg-green-600"
                  : "bg-red-600"
              }`}
            >
              {runSummary.status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RunSummary;
