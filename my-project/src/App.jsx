import { Link, BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Weather from "./pages/Weather";
import WidgetDashboard from "./Components/WidgetDashboard";

function App() {
  return (
    <Router>
      <div className=" from-emerald-50 to-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <nav className="flex justify-between items-center">
            <div className="flex gap-8">
              <Link
                to="/"
                className="text-xl font-bold text-black hover:text-gray-900 transition-all hover:scale-105"
              >
                first page
              </Link>
              <Link
                to="/widgets"
                className="text-xl font-bold text-black hover:text-gray-900 transition-all hover:scale-105"
              >
                second page
              </Link>
            </div>
          </nav>
        </div>
      </div>
      <Routes>
        <Route path="/" element={<Weather />} />
        <Route path="/widgets" element={<WidgetDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
