function ProcessCard({
  process,
  getStateColor
}) {

  return (
    <div
      className={`
        ${getStateColor(process.state)}
        p-6
        rounded-2xl
        shadow-lg
        border
        border-white/10
        transition-all
        duration-500
        hover:scale-105
        ${
          process.state === "Executing"
            ? "ring-4 ring-green-400 shadow-green-500/50"
            : ""
        }
      `}
    >

      <div className="flex items-center justify-between mb-4">

        <h2 className="text-3xl font-bold">
          P{process.id}
        </h2>

        <div className="text-sm px-3 py-1 rounded-full bg-black/30">
          #{process.ticket}
        </div>

      </div>

      <div className="space-y-2">

        <p className="text-lg">
          <span className="font-semibold">
            State:
          </span>{" "}
          {process.state}
        </p>

      </div>

    </div>
  );

}

export default ProcessCard;