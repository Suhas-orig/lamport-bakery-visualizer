function ControlPanel({
  startSimulation,
  resetSimulation,
  addProcess,
  isRunning
}) {

  return (
    <div className="flex gap-4">

      <button
        onClick={startSimulation}
        disabled={isRunning}
        className={`
          px-6 py-3 rounded-xl transition-all
          ${
            isRunning
              ? "bg-zinc-700 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }
        `}
      >
        {isRunning ? "Simulation Running" : "Start Simulation"}
      </button>

      <button
        onClick={resetSimulation}
        className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl transition-all"
      >
        Reset
      </button>

      <button
        onClick={addProcess}
        className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl transition-all"
      >
        Add Process
      </button>

    </div>
  );

}

export default ControlPanel;