import * as Icons from "lucide-react";
import { getWMOInfo } from "../services/weatherService";

export default function ForecastList({ weatherData }) {
  const daily = weatherData.daily;
  if (!daily) return null;

  const dates = daily.time || [];
  const maxTemps = daily.temperature_2m_max || [];
  const minTemps = daily.temperature_2m_min || [];
  const codes = daily.weathercode || [];

  const tempUnit = weatherData.daily_units?.temperature_2m_max || "°C";

  const getDayName = (dateStr) => {
    try {
      const date = new Date(dateStr + "T00:00:00"); // Avoid timezone shift
      return date.toLocaleDateString("en-US", { weekday: "short" });
    } catch {
      return dateStr;
    }
  };

  const formatDate = (dateStr) => {
    try {
      const date = new Date(dateStr + "T00:00:00"); // Avoid timezone shift
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    } catch {
      return dateStr;
    }
  };

  return (
    <section className="card glass-panel forecast-section mb-0">
      <div className="card-header glass-card-header d-flex align-items-center justify-content-between">
        <h3 className="section-title mb-0">
          <Icons.Calendar size={18} className="text-cyan" />
          7-Day Forecast
        </h3>
        <span className="badge rounded-pill city-count-badge">{tempUnit}</span>
      </div>
      <div className="card-body p-3">
        <div className="forecast-container">
          {dates.map((date, idx) => {
            const code = codes[idx];
            const { label, color, iconName } = getWMOInfo(code);
            const IconComponent = Icons[iconName] || Icons.Cloud;

            return (
              <div key={date} className="card glass-subcard forecast-card">
                <span className="forecast-day">{getDayName(date)}</span>
                <span className="forecast-date">{formatDate(date)}</span>
                <IconComponent size={30} color={color} className="forecast-icon" />
                <div className="forecast-temp">
                  <span className="forecast-max">{Math.round(maxTemps[idx])}°</span>
                  <span className="forecast-min">{Math.round(minTemps[idx])}°</span>
                </div>
                <span
                  className="forecast-desc"
                  style={{
                    fontSize: "0.7rem",
                    color: "var(--text-secondary)",
                    marginTop: "0.2rem",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    width: "100%"
                  }}
                  title={label}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
