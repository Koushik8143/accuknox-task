// src/components/Widget.jsx
import { X } from "lucide-react";
import DonutChart from "./charts/DonutChart";
import ProgressBar from "./charts/ProgressBar";
import EmptyState from "./charts/EmptyState";

function Widget({ widget, onRemove, categoryId }) {
  const renderContent = () => {
    switch (widget.type) {
      case "donut":
        if (widget.name === "Cloud Accounts") {
          return <DonutChart data={widget.data} type="accounts" />;
        } else {
          return <DonutChart data={widget.data} type="risk" />;
        }
      case "progress":
        if (widget.name === "Image Risk Assessment") {
          return <ProgressBar data={widget.data} type="vulnerability" />;
        } else {
          return <ProgressBar data={widget.data} type="issues" />;
        }
      case "empty":
        return <EmptyState message={widget.data.message} />;
      default:
        return <div className="p-4">No data available</div>;
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 relative group">
      <button
        onClick={() => onRemove(categoryId, widget.id)}
        className="absolute top-2 right-2 p-1 text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <X className="w-4 h-4" />
      </button>

      <h3 className="font-medium text-gray-900 mb-4 pr-6">{widget.name}</h3>
      {renderContent()}
    </div>
  );
}

export default Widget;
