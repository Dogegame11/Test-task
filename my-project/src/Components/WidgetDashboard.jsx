import React, { useState } from "react";
import WidgetLoader from "./WidgetLoader";

const WidgetDashboard = () => {
  const [widgets, setWidgets] = useState([]);

  const availableWidgets = [
    {
      id: "weather",
      name: "Погода",
      file: "WeatherWidget.jsx",
    },
    {
      id: "clock",
      name: "Годинник",
      file: "ClockWidget.jsx",
    },
    {
      id: "todo",
      name: "Замітки",
      file: "TodoWidget.jsx",
    },
  ];

  const addWidget = (widgetId) => {
    const widget = availableWidgets.find((w) => w.id === widgetId);
    if (widget) {
      setWidgets((prev) => [
        ...prev,
        {
          id: `${widgetId}_${Date.now()}`,
          type: widgetId,
          name: widget.name,
          file: widget.file,
        },
      ]);
    }
  };

  const removeWidget = (widgetId) => {
    setWidgets((prev) => prev.filter((w) => w.id !== widgetId));
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8 p-4 bg-white rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-4">add widgets</h2>
        <div className="flex gap-3">
          {availableWidgets.map((widget) => (
            <button
              key={widget.id}
              onClick={() => addWidget(widget.id)}
              className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
            >
              {widget.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {widgets.map((widget) => (
          <div
            key={widget.id}
            className="bg-white rounded-xl shadow-lg p-4 border relative"
          >
            <button
              onClick={() => removeWidget(widget.id)}
              className="absolute top-2 right-2 text-black hover:text-red-700"
            >
              ✕
            </button>
            <WidgetLoader widget={widget} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default WidgetDashboard;
