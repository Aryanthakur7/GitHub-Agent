import { useAgentStore } from "../context/agentStore";

function FixesTable() {
  const { fixes } = useAgentStore();

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-semibold mb-4">
        Fixes Applied
      </h2>

      {fixes.length === 0 ? (
        <p className="text-slate-400">
          No fixes applied yet.
        </p>
      ) : (
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-600">
              <th className="py-2">File</th>
              <th>Type</th>
              <th>Line</th>
              <th>Fix</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {fixes.map((fix, index) => (
              <tr key={index} className="border-b border-slate-700">
                <td className="py-2">{fix.file}</td>
                <td>{fix.type}</td>
                <td>{fix.line}</td>
                <td>{fix.fix}</td>
                <td className="text-green-400">{fix.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default FixesTable;
