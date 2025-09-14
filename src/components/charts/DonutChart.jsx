// src/components/charts/DonutChart.jsx
function DonutChart({ data, type }) {
  if (type === "accounts") {
    const { total, connected } = data;
    const percentage = (connected / total) * 100;

    return (
      <div className="flex items-center justify-center h-32">
        <div className="relative w-24 h-24">
          <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="#e5e7eb"
              strokeWidth="8"
              fill="transparent"
            />
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="#3b82f6"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={`${percentage * 2.51} 251`}
              className="transition-all duration-300"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-bold">{connected}</span>
            <span className="text-xs text-gray-500">Total</span>
          </div>
        </div>
        <div className="ml-4 space-y-2">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-sm">Connected ({connected})</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            <span className="text-sm">Not Connected ({total - connected})</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "risk") {
    const { total, failed, warning, notAvailable, passed } = data;
    const segments = [
      { value: failed, color: "#dc2626", label: `Failed (${failed})` },
      { value: warning, color: "#f59e0b", label: `Warning (${warning})` },
      {
        value: notAvailable,
        color: "#6b7280",
        label: `Not available (${notAvailable})`,
      },
      { value: passed, color: "#16a34a", label: `Passed (${passed})` },
    ];

    return (
      <div className="flex items-center justify-center h-32">
        <div className="relative w-24 h-24">
          <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="#e5e7eb"
              strokeWidth="8"
              fill="transparent"
            />
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="#16a34a"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray="200 51"
              className="transition-all duration-300"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-bold">{total}</span>
            <span className="text-xs text-gray-500">Total</span>
          </div>
        </div>
        <div className="ml-4 space-y-1">
          {segments.map((segment, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: segment.color }}
              ></div>
              <span className="text-xs">{segment.label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default DonutChart;
