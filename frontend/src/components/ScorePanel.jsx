import { useAgentStore } from "../context/agentStore";

function ScorePanel() {
  const { score } = useAgentStore();

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-semibold mb-4">
        Score Breakdown
      </h2>

      {!score ? (
        <p className="text-slate-400">
          No score available yet. Run the agent to calculate score.
        </p>
      ) : (
        <div className="space-y-2">
          <p>Base Score: {score.base}</p>
          <p>Speed Bonus: +{score.speedBonus}</p>
          <p>Efficiency Penalty: -{score.efficiencyPenalty}</p>
          <p className="text-green-400 font-bold text-lg">
            Final Score: {score.final}
          </p>
        </div>
      )}
    </div>
  );
}

export default ScorePanel;
