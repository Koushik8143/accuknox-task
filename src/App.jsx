// src/App.jsx
import { useState } from "react";
import { Plus, RotateCcw, MoreVertical } from "lucide-react";

// Import components
import Header from "./components/Header";
import CategorySection from "./components/CategorySection";
import AddWidgetModal from "./components/AddWidgetModal";

// Import data
import { initialDashboardData } from "./data/dashboardData";

function App() {
  const [dashboardData, setDashboardData] = useState(initialDashboardData);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCategoryForModal, setSelectedCategoryForModal] = useState("");

  const handleAddWidget = (categoryId, widget = null) => {
    if (widget) {
      // Add the widget directly
      setDashboardData((prev) => ({
        ...prev,
        categories: prev.categories.map((category) =>
          category.id === categoryId
            ? { ...category, widgets: [...category.widgets, widget] }
            : category
        ),
      }));
    } else {
      // Open modal for widget selection
      setSelectedCategoryForModal(categoryId);
      setShowAddModal(true);
    }
  };

  const handleRemoveWidget = (categoryId, widgetId) => {
    setDashboardData((prev) => ({
      ...prev,
      categories: prev.categories.map((category) =>
        category.id === categoryId
          ? {
              ...category,
              widgets: category.widgets.filter((w) => w.id !== widgetId),
            }
          : category
      ),
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-semibold text-gray-900">
            CNAPP Dashboard
          </h1>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Add Widget <Plus className="w-4 h-4 ml-2" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600">
              <RotateCcw className="w-4 h-4" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
        </div>

        {dashboardData.categories.map((category) => (
          <CategorySection
            key={category.id}
            category={category}
            onRemoveWidget={handleRemoveWidget}
            onAddWidget={handleAddWidget}
          />
        ))}
      </div>

      <AddWidgetModal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          setSelectedCategoryForModal("");
        }}
        categories={dashboardData.categories}
        onAddWidget={handleAddWidget}
      />
    </div>
  );
}

export default App;
