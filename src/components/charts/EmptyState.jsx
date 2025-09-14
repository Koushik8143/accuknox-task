// src/components/charts/EmptyState.jsx
function EmptyState({ message }) {
  return (
    <div className="flex flex-col items-center justify-center h-32 text-gray-500">
      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2">
        <div className="w-6 h-6 bg-gray-300 rounded"></div>
      </div>
      <div className="text-sm">{message}</div>
    </div>
  );
}

export default EmptyState;
