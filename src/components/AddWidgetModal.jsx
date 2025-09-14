// src/components/AddWidgetModal.jsx
import { useState } from "react";
import { X } from "lucide-react";

function AddWidgetModal({ isOpen, onClose, categories, onAddWidget }) {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedWidgets, setSelectedWidgets] = useState({
    "Widget-1": false,
    "Widget-2": false,
  });

  const handleConfirm = () => {
    // Add selected widgets to category
    Object.entries(selectedWidgets).forEach(([widgetName, isSelected]) => {
      if (isSelected && selectedCategory) {
        const newWidget = {
          id: `widget-${Date.now()}-${widgetName}`,
          name: widgetName,
          type: "empty",
          data: { message: "No Graph data available!" },
        };
        onAddWidget(selectedCategory, newWidget);
      }
    });

    // Reset and close
    setSelectedWidgets({ "Widget-1": false, "Widget-2": false });
    setSelectedCategory("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full">
        {/* Header */}
        <div className="bg-blue-600 text-white px-6 py-4 rounded-t-lg">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Add Widget</h3>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-gray-600 mb-4">
            Personalise your dashboard by adding the following widget
          </p>

          {/* Category Tabs */}
          <div className="flex space-x-1 mb-4 border-b">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 text-sm font-medium rounded-t-lg ${
                  selectedCategory === category.id
                    ? "bg-gray-100 text-gray-900 border-b-2 border-blue-500"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {category.id.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Widget Selection */}
          <div className="space-y-3">
            {Object.entries(selectedWidgets).map(([widgetName, isSelected]) => (
              <label
                key={widgetName}
                className="flex items-center space-x-3 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={(e) =>
                    setSelectedWidgets((prev) => ({
                      ...prev,
                      [widgetName]: e.target.checked,
                    }))
                  }
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{widgetName}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end space-x-3 px-6 py-4 border-t bg-gray-50 rounded-b-lg">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={
              !selectedCategory || !Object.values(selectedWidgets).some(Boolean)
            }
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddWidgetModal;
