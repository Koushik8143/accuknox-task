// src/components/charts/ProgressBar.jsx
function ProgressBar({ data, type }) {
  const { total, critical, high, medium, low } = data;

  if (type === "vulnerability") {
    const criticalPercent = (critical / total) * 100;
    const highPercent = (high / total) * 100;

    return (
      <div className="space-y-4">
        <div className="text-center">
          <div className="text-2xl font-bold">{total}</div>
          <div className="text-sm text-gray-500">Total Vulnerabilities</div>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-red-500 h-2 rounded-l-full"
            style={{ width: `${criticalPercent}%` }}
          ></div>
        </div>

        <div className="flex justify-between text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span>Critical ({critical})</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
            <span>High ({high})</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "issues") {
    return (
      <div className="space-y-4">
        <div className="text-center">
          <div className="text-2xl font-bold">{total}</div>
          <div className="text-sm text-gray-500">Total Images</div>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-red-500 h-2 rounded-full w-full"></div>
        </div>

        <div className="flex justify-between text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span>Critical ({critical})</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-red-400 rounded-full"></div>
            <span>High ({high})</span>
          </div>
        </div>
      </div>
    );
  }
}

export default ProgressBar;
