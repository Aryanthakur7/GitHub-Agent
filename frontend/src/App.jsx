import InputSection from "./components/InputSection";
import RunSummary from "./components/RunSummary";
import ScorePanel from "./components/ScorePanel";
import FixesTable from "./components/FixesTable";
import Timeline from "./components/Timeline";
import LoadingOverlay from "./components/LoadingOverlay";

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <h1 className="text-4xl font-bold text-center mb-10">
        Autonomous CI/CD Healing Agent Dashboard
      </h1>

      <div className="max-w-6xl mx-auto space-y-8">
        <InputSection />
        <RunSummary />
        <ScorePanel />
        <FixesTable />
        <Timeline />
      </div>

      <LoadingOverlay />
    </div>
  );
}

export default App;
