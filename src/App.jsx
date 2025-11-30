import rainBG from "./backgrounds/rain.jpg";
import Forecast from "./components/Forecast";

import "./styles/App.css";

import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";

const API_KEY = "6e6d1fdc49796e49cda40654ef480295";

function App() {
  const [city, setCity] = useState("Delhi");
  const [weatherData, setWeatherData] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [theme, setTheme] = useState("light");
  const [unit, setUnit] = useState("metric");

  const fetchWeather = async () => {
    try {
      setLoading(true);
      setError("");

      // 1. Current weather API
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${unit}`
      );
      if (!res.ok) throw new Error("City not found");

      const data = await res.json();
      setWeatherData(data);

      // 2. 7-day forecast
      const { lat, lon } = data.coord;

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&exclude=minutely,hourly&units=${unit}&appid=${API_KEY}`
      );
      const forecastData = await forecastRes.json();

      setForecast(forecastData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, [city, unit]);

  // ✅ RESTORED DYNAMIC BACKGROUND FUNCTION
  const getBackgroundStyle = () => {
    if (!weatherData) return {};

    const condition = weatherData.weather[0].main.toLowerCase();
    console.log("Condition is:", condition);

    // 🌧 Rain → show rainBG
    if (condition.includes("rain") ) {
      return {
        backgroundImage: `url(${rainBG})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      };
    }

    // Default background (no image)
    return {};
  };

  console.log("RainBG path:", rainBG);

  const getWeatherClass = () => {
  if (!weatherData) return "bg-default";

  const condition = weatherData.weather[0].main.toLowerCase();

  if (condition.includes("clear")) return "bg-clear";
  if (condition.includes("cloud")) return "bg-clouds";
  if (condition.includes("rain")) return "bg-rain";
  if (condition.includes("snow")) return "bg-snow";
  if (condition.includes("thunder")) return "bg-thunder";
  if (
    condition.includes("haze") ||
    condition.includes("mist") ||
    condition.includes("fog")
  )
    return "bg-haze";

  return "bg-default";
};


  return (
    <div className={`app-background ${getWeatherClass()}`}>
      <div className={`app-container ${theme}`}>
        <div className="content-wrapper">
          <h1>Weather App</h1>

          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="btn"
          >
            Switch to {theme === "light" ? "Dark" : "Light"} Mode
          </button>

          <button
            onClick={() => setUnit(unit === "metric" ? "imperial" : "metric")}
            className="btn btn-small-gap"
          >
            Switch to {unit === "metric" ? "°F" : "°C"}
          </button>

          <SearchBar setCity={setCity} />

          <p>Selected city: {city}</p>

          {loading && <p>Loading...</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}

          {weatherData && (
            <div className="weather-card">
              <h2 className="weather-title">{weatherData.name}</h2>

              <img
                src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
                alt=""
              />

              <div className="weather-info">
                <p>
                  <strong>
                    {weatherData.weather[0].description.toUpperCase()}
                  </strong>
                </p>

                <p>
                  🌡 Temperature: {weatherData.main.temp}
                  {unit === "metric" ? "°C" : "°F"}
                </p>

                <p>💧 Humidity: {weatherData.main.humidity}%</p>
                <p>
                  🌬 Wind: {weatherData.wind.speed}{" "}
                  {unit === "metric" ? "m/s" : "mph"}
                </p>
                <p>📊 Pressure: {weatherData.main.pressure} hPa</p>
              </div>
            </div>
          )}

          {forecast?.daily && <Forecast daily={forecast.daily} />}
        </div>
      </div>
    </div>
  );
}

export default App;
