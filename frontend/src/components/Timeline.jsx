import { useAgentStore } from "../context/agentStore";

function Timeline() {
  const { timeline } = useAgentStore();

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-semibold mb-4">
        CI/CD Timeline
      </h2>

      {timeline.length === 0 ? (
        <p className="text-slate-400">
          No execution history yet.
        </p>
      ) : (
        <ul className="space-y-2">
          {timeline.map((item, index) => (
            <li key={index} className="flex justify-between bg-slate-700 p-3 rounded-lg">
              <span>Iteration {item.iteration}</span>
              <span className={item.status === "PASSED" ? "text-green-400" : "text-red-400"}>
                {item.status}
              </span>
              <span>{item.time}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Timeline;
