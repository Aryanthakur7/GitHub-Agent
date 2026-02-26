import { useAgentStore } from "../context/agentStore";

function LoadingOverlay() {
  const { loading } = useAgentStore();

  if (!loading) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-slate-800 p-8 rounded-xl shadow-xl flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-white font-semibold">
          AI Agent is analyzing repository...
        </p>
      </div>
    </div>
  );
}

export default LoadingOverlay;
