import React, { useState, useEffect } from "react";
import { CloudSun, RefreshCw, Mail } from "lucide-react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import DetailedStats from "./components/DetailedStats";
import ForecastList from "./components/ForecastList";
import Favorites from "./components/Favorites";
import { getWeatherForecast } from "./services/weatherService";

const DEFAULT_CITY = {
  name: "Delhi",
  country: "India",
  latitude: 28.6353,
  longitude: 77.2250,
  timezone: "Asia/Kolkata"
};

export default function App() {
  const [activeLocation, setActiveLocation] = useState(() => {
    const saved = localStorage.getItem("aura_weather_active");
    return saved ? JSON.parse(saved) : DEFAULT_CITY;
  });

  const [weatherData, setWeatherData] = useState(null);
  const [isFahrenheit, setIsFahrenheit] = useState(() => {
    return localStorage.getItem("aura_weather_unit") === "F";
  });
  
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("aura_weather_favs");
    return saved ? JSON.parse(saved) : [];
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Sync active location to localStorage
  useEffect(() => {
    localStorage.setItem("aura_weather_active", JSON.stringify(activeLocation));
  }, [activeLocation]);

  // Sync temperature unit to localStorage
  useEffect(() => {
    localStorage.setItem("aura_weather_unit", isFahrenheit ? "F" : "C");
  }, [isFahrenheit]);

  // Sync favorites list to localStorage
  useEffect(() => {
    localStorage.setItem("aura_weather_favs", JSON.stringify(favorites));
  }, [favorites]);

  // Fetch forecast data
  const fetchWeather = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getWeatherForecast(
        activeLocation.latitude,
        activeLocation.longitude,
        activeLocation.timezone,
        isFahrenheit
      );
      setWeatherData(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch weather data. Please check your network connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, [activeLocation, isFahrenheit]);

  const handleToggleFavorite = () => {
    const exists = favorites.some(
      (f) => f.latitude === activeLocation.latitude && f.longitude === activeLocation.longitude
    );

    if (exists) {
      setFavorites(
        favorites.filter(
          (f) => f.latitude !== activeLocation.latitude || f.longitude !== activeLocation.longitude
        )
      );
    } else {
      setFavorites([...favorites, activeLocation]);
    }
  };

  const isFavorite = favorites.some(
    (f) => f.latitude === activeLocation.latitude && f.longitude === activeLocation.longitude
  );

  const handleRemoveFavorite = (cityToRemove) => {
    setFavorites(
      favorites.filter(
        (f) => f.latitude !== cityToRemove.latitude || f.longitude !== cityToRemove.longitude
      )
    );
  };

  return (
    <>
      {/* Header Area */}
      <header className="app-header">
        <div className="brand">
          <CloudSun className="brand-icon" size={32} />
          <h1>AuraWeather</h1>
        </div>

        <div className="unit-toggle" onClick={() => setIsFahrenheit(!isFahrenheit)}>
          <button className={`unit-btn ${!isFahrenheit ? "active" : ""}`}>°C</button>
          <button className={`unit-btn ${isFahrenheit ? "active" : ""}`}>°F</button>
        </div>
      </header>

      {/* Search and Shortcuts */}
      <SearchBar onSelectLocation={setActiveLocation} />
      <Favorites 
        favorites={favorites} 
        onSelectFavorite={setActiveLocation}
        onRemoveFavorite={handleRemoveFavorite}
      />

      {/* Main Dashboard Details */}
      {loading ? (
        <div className="loading-wrapper">
          <div className="loading-spinner"></div>
          <p className="text-secondary">Loading weather details...</p>
        </div>
      ) : error ? (
        <div className="glass-panel" style={{ padding: "2.5rem", textAlign: "center" }}>
          <p className="text-magenta" style={{ fontWeight: 600, marginBottom: "1rem" }}>{error}</p>
          <button 
            className="fav-toggle-btn" 
            onClick={fetchWeather} 
            style={{ margin: "0 auto" }}
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        </div>
      ) : weatherData ? (
        <main className="dashboard-grid">
          {/* Column Left: Current Stats */}
          <WeatherCard 
            location={activeLocation}
            weatherData={weatherData}
            isFahrenheit={isFahrenheit}
            onToggleFavorite={handleToggleFavorite}
            isFavorite={isFavorite}
          />

          {/* Column Right: Details & Forecast */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <DetailedStats weatherData={weatherData} />
            <ForecastList weatherData={weatherData} />
          </div>
        </main>
      ) : null}

      {/* Footer Branding */}
      <footer className="glass-panel app-footer-branding" style={{ marginTop: "2rem", padding: "1.5rem", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem", width: "100%" }}>
        <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
          Developed with ❤️ by <a href="https://github.com/mantrariziya" target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600, color: "var(--text-primary)", textDecoration: "none", transition: "var(--transition-smooth)" }} className="footer-link-name">Mantra Riziya</a>
        </p>
        <div style={{ display: "flex", gap: "1.25rem" }}>
          <a href="https://github.com/mantrariziya" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-secondary)", display: "flex", alignItems: "center", transition: "var(--transition-smooth)" }} className="footer-link">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
          </a>
          <a href="https://linkedin.com/in/mantra-riziya-7aa1752b6" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-secondary)", display: "flex", alignItems: "center", transition: "var(--transition-smooth)" }} className="footer-link">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9" rx="1"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
          <a href="mailto:riziyamantra@gmail.com" style={{ color: "var(--text-secondary)", display: "flex", alignItems: "center", transition: "var(--transition-smooth)" }} className="footer-link">
            <Mail size={18} />
          </a>
        </div>
        <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", opacity: 0.8 }}>
          &copy; {new Date().getFullYear()} AuraWeather. All rights reserved.
        </p>
      </footer>
    </>
  );
}
