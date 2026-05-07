import { useState } from "react";

import ProcessCard from "./components/ProcessCard";
import ControlPanel from "./components/ControlPanel";
import LogsPanel from "./components/LogsPanel";
import CriticalSection from "./components/CriticalSection";
import QueuePanel from "./components/QueuePanel";

function App() {

  const initialProcesses = [
    {
      id: 1,
      ticket: 0,
      state: "Idle"
    },
    {
      id: 2,
      ticket: 0,
      state: "Idle"
    },
    {
      id: 3,
      ticket: 0,
      state: "Idle"
    }
  ];

  const [processes, setProcesses] = useState(initialProcesses);

  const [logs, setLogs] = useState([]);

  const [isRunning, setIsRunning] = useState(false);

  const getStateColor = (state) => {

    switch (state) {

      case "Choosing":
        return "bg-yellow-500 text-black";

      case "Waiting":
        return "bg-blue-600 text-white";

      case "Executing":
        return "bg-green-600 text-white";

      case "Idle":
        return "bg-zinc-800 text-white";

      default:
        return "bg-zinc-800 text-white";

    }

  };

  const addLog = (message) => {
    setLogs((prev) => [...prev, message]);
  };

  const resetSimulation = () => {

    setProcesses(initialProcesses);

    setLogs([]);

    setIsRunning(false);

  };

  const addProcess = () => {

    setProcesses((prevProcesses) => [

      ...prevProcesses,

      {
        id: prevProcesses.length + 1,
        ticket: 0,
        state: "Idle"
      }

    ]);

  };

  const startSimulation = () => {

    setIsRunning(true);

    let updatedProcesses = [...processes];

    updatedProcesses = updatedProcesses.map((process, index) => {

      addLog(`P${process.id} is choosing a ticket`);

      return {
        ...process,
        state: "Waiting",
        ticket: index + 1
      };

    });

    setProcesses(updatedProcesses);

    updatedProcesses.forEach((process, index) => {

      setTimeout(() => {

        setProcesses((prevProcesses) => {

          const newProcesses = prevProcesses.map((p) => {

            if (p.id === process.id) {

              addLog(`P${p.id} entered Critical Section`);

              return {
                ...p,
                state: "Executing"
              };

            }

            return p;

          });

          return newProcesses;

        });

      }, (index + 1) * 5000);

      setTimeout(() => {

        setProcesses((prevProcesses) => {

          const newProcesses = prevProcesses.map((p) => {

            if (p.id === process.id) {

              addLog(`P${p.id} exited Critical Section`);

              if (index === updatedProcesses.length - 1) {
                setIsRunning(false);
              }

              return {
                ...p,
                state: "Idle",
                ticket: 0
              };

            }

            return p;

          });

          return newProcesses;

        });

      }, (index + 1) * 5000 + 3000);

    });

  };

  return (
    <div className="min-h-screen bg-[#0f111a] text-white px-10 py-8">

      <h1 className="text-6xl font-bold mb-12 text-center">
        Lamport Bakery Visualizer
      </h1>

      {/* Process Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {processes.map((process) => (
          <ProcessCard
            key={process.id}
            process={process}
            getStateColor={getStateColor}
          />
        ))}

      </div>

      {/* Control Buttons */}
      <div className="flex justify-center mt-8">

        <ControlPanel
          startSimulation={startSimulation}
          resetSimulation={resetSimulation}
          addProcess={addProcess}
          isRunning={isRunning}
        />

      </div>

      {/* Queue + Critical Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

        <QueuePanel processes={processes} />

        <CriticalSection processes={processes} />

      </div>

      {/* Logs */}
      <LogsPanel logs={logs} />

    </div>
  );

}

export default App;