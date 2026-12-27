import { useState, useEffect } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

function Search({ setInfo }) {
  let [city, setCity] = useState("");

  let handleChange = (event) => {
    setCity(event.target.value);
  };

  let handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setInfo(await getWeatherInfo(city));
    } catch (error) {
      alert(error.message);
    } finally {
      setCity("");
    }
  };

  let getWeatherInfo = async (city) => {
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
    const res = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`,
    );

    if (!res.ok) throw new Error("City not found or request failed");
    const data = await res.json();

    console.log(data);
    return {
      city: data.location.name,
      temp: data.current.temp_c,
      feelslike: data.current.feelslike_c,
      humidity: data.current.humidity,
      latsUpdated: data.current.last_updated,
      conditionText: data.current.condition.text,
      conditionIcon: data.current.condition.icon.replace("64x64", "128x128"),
      chanceOfRain: data.current.chance_of_rain,
    };
  };

  useEffect(() => {
    getWeatherInfo("Lucknow")
      .then((data) => setInfo(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="search-box">
      <form onSubmit={handleSubmit}>
        <TextField
          id="City"
          label="City Name"
          variant="outlined"
          onChange={handleChange}
          value={city}
          required
        />
        <br />
        <br />
        <Button variant="contained" type="submit">
          Search
        </Button>
      </form>
    </div>
  );
}

export default Search;
