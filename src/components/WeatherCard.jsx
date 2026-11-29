import { useState, useEffect } from "react";
import * as Icons from "lucide-react";
import { getWMOInfo } from "../services/weatherService";

export default function WeatherCard({ 
  location, 
  weatherData, 
  isFahrenheit, 
  onToggleFavorite, 
  isFavorite 
}) {
  const [localTime, setLocalTime] = useState("");
  const current = weatherData.current_weather;

  useEffect(() => {
    const updateTime = () => {
      try {
        const timeZone = location.timezone || "auto";
        const options = {
          weekday: "long",
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
          hour12: true
        };
        
        // If timezone is "auto", we fall back to browser default local time formatting
        const formatted = timeZone && timeZone !== "auto"
          ? new Intl.DateTimeFormat("en-US", { ...options, timeZone }).format(new Date())
          : new Intl.DateTimeFormat("en-US", options).format(new Date());

        setLocalTime(formatted);
      } catch (err) {
        console.error("Timezone formatting error:", err);
        setLocalTime(new Date().toLocaleString("en-US", {
          weekday: "long",
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
          hour12: true
        }));
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 10000); // Update every 10 seconds for real-time clock
    return () => clearInterval(interval);
  }, [location.timezone]);

  if (!current) return null;

  const temp = current.temperature;
  const code = current.weathercode;
  
  const { label, color, iconName } = getWMOInfo(code);
  const IconComponent = Icons[iconName] || Icons.Cloud;

  const formatObservedTime = (isoString) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString("en-US", { 
        hour: "numeric", 
        minute: "2-digit", 
        hour12: true 
      });
    } catch {
      return isoString.split("T")[1] || isoString;
    }
  };

  return (
    <div className="card glass-panel weather-card h-100">
      <div className="card-body d-flex flex-column align-items-center justify-content-between text-center gap-3 p-4 w-100" style={{ zIndex: 1 }}>
        <div className="location-info">
          <h2 className="location-name mb-1">{location.name}</h2>
          <span className="location-country">{location.country}</span>
          <div className="date-time" style={{ fontWeight: 600, color: "var(--text-primary)", marginTop: "0.5rem" }}>
            {localTime}
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>
            Last updated: {formatObservedTime(current.time)}
          </div>
        </div>

        <div className="weather-icon-wrapper">
          <IconComponent size={90} color={color} className="weather-main-icon" />
        </div>

        <div className="temperature-display">
          <span className="temp-num">{Math.round(temp)}°{isFahrenheit ? "F" : "C"}</span>
          <span className="weather-condition">{label}</span>
        </div>

        <button
          type="button"
          className={`fav-toggle-btn ${isFavorite ? "is-fav" : ""}`}
          onClick={onToggleFavorite}
        >
          <Icons.Heart size={16} className="heart-icon" />
          {isFavorite ? "Saved to Favorites" : "Add to Favorites"}
        </button>
      </div>
    </div>
  );
}
