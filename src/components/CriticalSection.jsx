function CriticalSection({ processes }) {

  const executingProcess = processes.find(
    (process) => process.state === "Executing"
  );

  return (
    <div className="mt-8 bg-zinc-900 p-6 rounded-2xl">

      <h2 className="text-3xl font-bold mb-4">
        Critical Section
      </h2>

      {executingProcess ? (
        <p className="text-green-400 text-xl">
          Process P{executingProcess.id} is executing
        </p>
      ) : (
        <p className="text-zinc-400 text-xl">
          No process executing
        </p>
      )}

    </div>
  );

}

export default CriticalSection;