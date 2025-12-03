import React, { useState, useEffect, useRef } from "react";

const WeatherWidget = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [currentLocation, setCurrentLocation] = useState("Kyiv");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  const API_KEY = "7acea5ea6d2f9739732ff77cb4261fdd";
  const debounceTimer = useRef(null);

  const fetchWeather = async (city) => {
    if (!city || city.trim() === "") {
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("City nit found");
        }
        throw new Error("server error in WeatherWidget");
      }

      const data = await response.json();
      setWeatherData(data);
      setCurrentLocation(city);
      setIsFirstLoad(false);
    } catch (err) {
      if (!isFirstLoad) {
        setError(err.message);
      }
      console.error("error 43 WW.jsx", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(currentLocation);

    const interval = setInterval(() => {
      fetchWeather(currentLocation);
    }, 300000);

    return () => {
      clearInterval(interval);
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
      console.log("WeatherWidget clear");
    };
  }, []);

  const handleSearch = () => {
    if (searchInput.trim() === "") {
      setError("enter city aname");
      return;
    }

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      fetchWeather(searchInput.trim());
    }, 500);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleInputChange = (e) => {
    setSearchInput(e.target.value);
    if (error) {
      setError(null);
    }
  };

  if (isLoading && isFirstLoad) {
    return (
      <div className="p-4">
        <h3 className="text-xl font-bold mb-4">🌤️ Погода</h3>
        <div className="flex justify-center items-center h-48">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h3 className="text-xl font-bold mb-4">🌤️ Погода</h3>

      <div className="mb-6">
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={searchInput}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="enter location"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSearch}
            disabled={isLoading}
            className="px-4 py-2 bg-black text-white rounded-lg hover:bg-emerald-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "..." : "search"}
          </button>
        </div>

        {error && searchInput !== currentLocation && (
          <div className="text-sm text-red-600 bg-red-50 p-2 rounded-lg mb-2">
            {error}
          </div>
        )}
      </div>

      {weatherData && weatherData.weather && (
        <div className="flex justify-center">
          <div
            className={`w-full max-w-md shadow-2xl rounded-2xl p-6 flex flex-col justify-between 
              ${
                weatherData.weather[0].main === "Clear"
                  ? "bg-gradient-to-b from-yellow-200 to-yellow-400 text-gray-800"
                  : weatherData.weather[0].main === "Rain"
                  ? "bg-gradient-to-b from-blue-300 to-blue-700 text-white"
                  : weatherData.weather[0].main === "Snow"
                  ? "bg-gradient-to-b from-gray-200 to-white text-gray-700"
                  : weatherData.weather[0].main === "Clouds"
                  ? "bg-gradient-to-b from-gray-300 to-gray-500 text-gray-900"
                  : "bg-gradient-to-b from-blue-200 to-blue-400 text-gray-800"
              }`}
          >
            <div className="flex justify-between items-start">
              <div className="flex flex-col">
                <h2 className="text-2xl font-bold mb-1">
                  {weatherData.name}, {weatherData.sys?.country}
                </h2>
                <p className="text-sm capitalize text-gray-700 mb-4">
                  {weatherData.weather[0].description}
                </p>
                <h1 className="text-6xl font-bold text-gray-900">
                  {weatherData.main.temp.toFixed()}°C
                </h1>
              </div>

              <div className="flex flex-col items-center">
                <img
                  src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
                  alt="Weather icon"
                  className="w-[100px] h-[100px] drop-shadow-md"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-y-2 gap-x-4 mt-6 text-sm">
              <div className="flex justify-between">
                <p>Feels like:</p>
                <p className="font-semibold">
                  {weatherData.main.feels_like.toFixed()}°C
                </p>
              </div>
              <div className="flex justify-between">
                <p>Humidity:</p>
                <p className="font-semibold">{weatherData.main.humidity}%</p>
              </div>
              <div className="flex justify-between">
                <p>Wind Speed:</p>
                <p className="font-semibold">
                  {weatherData.wind.speed.toFixed()} KPH
                </p>
              </div>
              <div className="flex justify-between">
                <p>Pressure:</p>
                <p className="font-semibold">{weatherData.main.pressure} hPa</p>
              </div>
            </div>

            <div className="mt-4 text-xs text-gray-600 text-center">
              Updated: {new Date().toLocaleTimeString("uk-UA")}
            </div>
          </div>
        </div>
      )}

      {!weatherData && !isLoading && !error && (
        <div className="text-center py-8 text-gray-500">loading data...</div>
      )}
    </div>
  );
};

export default WeatherWidget;
