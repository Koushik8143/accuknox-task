// src/components/CategorySection.jsx
import { Plus } from "lucide-react";
import Widget from "./Widget";

function CategorySection({ category, onRemoveWidget, onAddWidget }) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium text-gray-900">{category.name}</h2>
        <button
          onClick={() => onAddWidget(category.id)}
          className="flex items-center space-x-2 px-3 py-1 text-sm text-gray-600 border border-dashed border-gray-300 rounded-lg hover:border-gray-400 hover:text-gray-700"
        >
          <Plus className="w-4 h-4" />
          <span>Add Widget</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {category.widgets.map((widget) => (
          <Widget
            key={widget.id}
            widget={widget}
            onRemove={onRemoveWidget}
            categoryId={category.id}
          />
        ))}

        {/* Add Widget Placeholder */}
        <button
          onClick={() => onAddWidget(category.id)}
          className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-8 flex flex-col items-center justify-center text-gray-500 hover:border-gray-400 hover:text-gray-600 transition-colors min-h-[200px]"
        >
          <Plus className="w-8 h-8 mb-2" />
          <span className="text-sm font-medium">Add Widget</span>
        </button>
      </div>
    </div>
  );
}

export default CategorySection;
