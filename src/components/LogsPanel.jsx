function LogsPanel({ logs }) {

  return (
    <div className="mt-8 bg-zinc-900 p-6 rounded-xl">

      <h2 className="text-2xl font-bold mb-4">
        Live Logs
      </h2>

      <div className="space-y-2">

        {logs.map((log, index) => (
          <p key={index}>
            {log}
          </p>
        ))}

      </div>

    </div>
  );

}

export default LogsPanel;