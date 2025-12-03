import React from "react";
import { useState } from "react";

import WeatherContainer from "../Components/ComponentsWeather/ComponentsWeather";

const Weather = () => {
  const [data, setData] = useState({});
  const [location, setLocation] = useState("");

  const API_key = "7acea5ea6d2f9739732ff77cb4261fdd";
  const URL = `http://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=${API_key}`;

  function searchLocation(e) {
    if (e.key === "Enter") {
      fetch(URL)
        .then((res) => res.json())
        .then((data) => setData(data))
        .catch((e) => console.log(e));

      setLocation("");
    }
  }

  return (
    <div className="relative w-full h-full mt-20">
      <div className="text-center p-4">
        <input
          type="text"
          className="py-3 px-6 w-[700px] text-lg rounded-3xl border border-gray-100 text-gray-400
      placeholder:text-gray-400 focus:ouline-none bg-white-600/100 shadow-md"
          placeholder="enter location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          onKeyDown={searchLocation}
        ></input>
      </div>
      <WeatherContainer weatherData={data} />
    </div>
  );
};

export default Weather;
