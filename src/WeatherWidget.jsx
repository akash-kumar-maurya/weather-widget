import { useState } from "react";
import Search from "./Search";
import Show from "./Show";
import "./WeatherWidget.css";

function WeatherWidget() {
  const [info, setInfo] = useState(null);

  return (
    <div className="weather-widget">
      <h1>Weather Widget</h1>
      <Search setInfo={setInfo} />
      {info && <Show info={info} />}
    </div>
  );
}

export default WeatherWidget;
