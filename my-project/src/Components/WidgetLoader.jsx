import { useState, useEffect, Suspense } from "react";

const WidgetLoader = ({ widget }) => {
  const [WidgetComponent, setWidgetComponent] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadWidget = async () => {
      try {
        const module = await import(`../widgets/${widget.file}`);
        setWidgetComponent(() => module.default);
        setError(null);
      } catch (e) {
        console.error(`server error ${widget.name}:`, e);
        setError("error load");
      }
    };

    loadWidget();

    return () => {
      setWidgetComponent(null);
    };
  }, [widget.file, widget.name]);

  if (error) {
    return (
      <div className="text-red-500 p-4 border border-red-200 rounded">
        {error}
      </div>
    );
  }

  if (!WidgetComponent) {
    return (
      <div className="flex justify-center items-center h-32">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
      </div>
    );
  }

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <WidgetComponent />
    </Suspense>
  );
};

export default WidgetLoader;
