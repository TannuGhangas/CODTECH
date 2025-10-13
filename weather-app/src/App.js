import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import "./styles.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const HomePage = ({
  searchQuery,
  setSearchQuery,
  handleSearch,
  loading,
  error,
  weatherData,
  locationName,
  language,
  unitSystem
}) => (
  <div className="page">
    <h1 className="page-title">Weather Overview</h1>

    <form onSubmit={handleSearch} className="search-form">
      <input
        type="text"
        placeholder="Enter city..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        aria-label="Search city"
      />
      <button type="submit" disabled={loading || !searchQuery.trim()}>
        {loading ? "Searching..." : "Search"}
      </button>
    </form>

    {loading ? (
      <p className="loading">Loading data...</p>
    ) : error ? (
      <p className="error">{error}</p>
    ) : weatherData ? (
      <div className="weather-card">
        <h2>{locationName}</h2>
        <p>
          Temperature: {unitSystem === "imperial" ? (weatherData.current_weather.temperature * 9/5 + 32).toFixed(1) : weatherData.current_weather.temperature}°{unitSystem === "imperial" ? "F" : "C"}
          <br />
          Wind Speed: {unitSystem === "imperial" ? (weatherData.current_weather.windspeed / 1.609).toFixed(1) : weatherData.current_weather.windspeed} {unitSystem === "imperial" ? "mph" : "km/h"}
        </p>
        {weatherData.daily && (
          <p>
            Sunrise: {new Date(weatherData.daily.sunrise[0]).toLocaleTimeString(language)} | Sunset:{" "}
            {new Date(weatherData.daily.sunset[0]).toLocaleTimeString(language)}
          </p>
        )}
      </div>
    ) : null}
  </div>
);

const ChartsPage = ({ weatherData, language, unitSystem }) => {
  if (!weatherData?.hourly) return <p className="loading">No chart data available</p>;

  const labels = weatherData.hourly.time.slice(0, 12).map(t =>
    new Date(t).toLocaleTimeString(language, { hour: "2-digit", minute: "2-digit" })
  );

  const chartData = {
    labels,
    datasets: [
      {
        label: `Temperature (°${unitSystem === 'imperial' ? 'F' : 'C'})`,
        data: weatherData.hourly.temperature_2m.slice(0, 12).map(temp =>
          unitSystem === 'imperial' ? (temp * 9/5 + 32).toFixed(1) : temp
        ),
        borderColor: "#0077b6",
        backgroundColor: "rgba(0, 119, 182, 0.3)",
      }
    ]
  };

  return (
    <div className="page">
      <h1 className="page-title">Hourly Temperature</h1>
      <p className="chart-description">
        This chart shows the temperature forecast for the next 12 hours based on your selected city.
      </p>
      <div className="chart-container">
        <Line data={chartData} />
      </div>
    </div>
  );
};

const SettingsPage = ({ darkMode, setDarkMode, language, setLanguage, unitSystem, setUnitSystem }) => (
  <div className="page">
    <h1 className="page-title">Settings</h1>

    <div className="settings-item">
      <label>Theme:</label>
      <button onClick={() => setDarkMode(prev => !prev)}>
        {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      </button>
    </div>

    <div className="settings-item">
      <label>Language:</label>
      <select value={language} onChange={e => setLanguage(e.target.value)}>
        <option value="en">English</option>
        <option value="hi">Hindi</option>
        <option value="fr">French</option>
      </select>
    </div>

    <div className="settings-item">
      <label>Units:</label>
      <select value={unitSystem} onChange={e => setUnitSystem(e.target.value)}>
        <option value="metric">Metric (°C, km/h)</option>
        <option value="imperial">Imperial (°F, mph)</option>
      </select>
    </div>
  </div>
);

const AboutPage = () => (
  <div className="page">
    <h1 className="page-title">About</h1>
    <p>
      This Weather App is built using React and the Open-Meteo API. It provides real-time weather updates, hourly forecasts visualized with charts, dark/light theme toggle, and multilingual support. 
      The app is fully responsive and designed to give a sleek and modern user experience. Technologies used include React, Chart.js, CSS3, and modern JavaScript.
    </p>
  </div>
);

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");
  const [language, setLanguage] = useState("en");
  const [unitSystem, setUnitSystem] = useState("metric");
  const [currentPage, setCurrentPage] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [locationName, setLocationName] = useState("Loading...");
  const [coords, setCoords] = useState({ latitude: 40.71, longitude: -74.0 });

  const fetchWeather = async (lat, lon) => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,windspeed_10m&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`
      );
      if (!response.ok) throw new Error("Failed to fetch weather data.");
      const data = await response.json();
      setWeatherData(data);
      setError(null);
    } catch (err) {
      setError("Could not load weather data. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setError("Please enter a city name.");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchQuery)}&count=1`
      );
      const geoData = await geoResponse.json();

      if (geoData.results?.length > 0) {
        const result = geoData.results[0];
        setCoords({ latitude: result.latitude, longitude: result.longitude });
        setLocationName(`${result.name}, ${result.country}`);
        setSearchQuery("");
      } else {
        setError("City not found. Try another one.");
      }
    } catch (err) {
      setError(`Search failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(coords.latitude, coords.longitude);
  }, [coords]);

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return (
          <HomePage
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            handleSearch={handleSearch}
            loading={loading}
            error={error}
            weatherData={weatherData}
            locationName={locationName}
            language={language}
            unitSystem={unitSystem}
          />
        );
      case "charts":
        return <ChartsPage weatherData={weatherData} language={language} unitSystem={unitSystem} />;
      case "settings":
        return (
          <SettingsPage
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            language={language}
            setLanguage={setLanguage}
            unitSystem={unitSystem}
            setUnitSystem={setUnitSystem}
          />
        );
      case "about":
        return <AboutPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className={`app-container ${darkMode ? "dark-mode" : ""}`}>
      <nav className="navbar">
        <ul>
          <li><button onClick={() => setCurrentPage("home")}>Home</button></li>
          <li><button onClick={() => setCurrentPage("charts")}>Charts</button></li>
          <li><button onClick={() => setCurrentPage("settings")}>Settings</button></li>
          <li><button onClick={() => setCurrentPage("about")}>About</button></li>
        </ul>
      </nav>
      {renderPage()}
      <footer className="footer">© {new Date().getFullYear()} Weather App</footer>
    </div>
  );
}

export default App;
