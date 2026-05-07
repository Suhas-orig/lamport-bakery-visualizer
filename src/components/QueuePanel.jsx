function QueuePanel({ processes }) {

  const queuedProcesses = [...processes]
    .filter((process) => process.ticket > 0)
    .sort((a, b) => a.ticket - b.ticket);

  return (
    <div className="mt-8 bg-zinc-900 p-6 rounded-2xl">

      <h2 className="text-3xl font-bold mb-4">
        Execution Queue
      </h2>

      <div className="space-y-3">

        {queuedProcesses.map((process) => (
          <div
            key={process.id}
            className="bg-black p-4 rounded-xl"
          >
            <p className="text-xl">
              Process P{process.id}
            </p>

            <p>
              Ticket: {process.ticket}
            </p>
          </div>
        ))}

      </div>

    </div>
  );

}

export default QueuePanel;