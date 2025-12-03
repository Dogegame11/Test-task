import React from "react";

const WeatherContainer = ({ weatherData }) => {
  if (!weatherData.weather) return null;

  return (
    <div className="flex justify-center mt-8">
      <div
        className={`w-[500px] shadow-2xl rounded-2xl p-6 flex flex-col justify-between 
  ${
    weatherData.weather
      ? weatherData.weather[0].main === "Clear"
        ? "bg-gradient-to-b from-yellow-200 to-yellow-400 text-gray-800"
        : weatherData.weather[0].main === "Rain"
        ? "bg-gradient-to-b from-blue-300 to-blue-700 text-white"
        : weatherData.weather[0].main === "Snow"
        ? "bg-gradient-to-b from-gray-200 to-white text-gray-700"
        : weatherData.weather[0].main === "Clouds"
        ? "bg-gradient-to-b from-gray-300 to-gray-500 text-gray-900"
        : "bg-gradient-to-b from-blue-200 to-blue-400 text-gray-800"
      : "bg-gradient-to-b from-blue-200 to-blue-400 text-gray-800"
  }`}
      >
        <div className="flex justify-between items-start">
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold mb-1">
              {weatherData.name}, {weatherData.sys.country}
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
      </div>
    </div>
  );
};

export default WeatherContainer;
