import { Wind, Droplets, Gauge, Sun, Sunrise, Sunset } from "lucide-react";

export default function DetailedStats({ weatherData }) {
  const current = weatherData.current_weather;
  const hourly = weatherData.hourly;
  const daily = weatherData.daily;

  if (!current || !hourly || !daily) return null;

  // Find index of current hour in hourly data
  const currentHourStr = current.time; // Format: "2026-06-01T12:00"
  const hourIndex = hourly.time.indexOf(currentHourStr) !== -1 
    ? hourly.time.indexOf(currentHourStr) 
    : 0; // Default fallback to index 0

  const humidity = hourly.relative_humidity_2m ? hourly.relative_humidity_2m[hourIndex] : "--";
  const pressure = hourly.pressure_msl ? hourly.pressure_msl[hourIndex] : "--";
  const uvIndex = hourly.uv_index ? hourly.uv_index[hourIndex] : "--";
  
  const windSpeed = current.windspeed;
  const windUnit = weatherData.current_weather_units?.windspeed || "km/h";

  const formatTime = (isoStr) => {
    if (!isoStr) return "--:--";
    try {
      const date = new Date(isoStr);
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch {
      return isoStr.split("T")[1] || isoStr;
    }
  };

  const sunrise = daily.sunrise ? formatTime(daily.sunrise[0]) : "--:--";
  const sunset = daily.sunset ? formatTime(daily.sunset[0]) : "--:--";

  const statItems = [
    {
      label: "Wind Speed",
      value: `${windSpeed} ${windUnit}`,
      desc: `Direction: ${current.winddirection}°`,
      icon: Wind,
      color: "#22d3ee"
    },
    {
      label: "Humidity",
      value: `${humidity}%`,
      desc: humidity > 70 ? "Humid air" : humidity < 30 ? "Dry air" : "Comfortable",
      icon: Droplets,
      color: "#3b82f6"
    },
    {
      label: "Barometric Pressure",
      value: `${pressure} hPa`,
      desc: pressure > 1013 ? "High pressure" : "Normal pressure",
      icon: Gauge,
      color: "#a855f7"
    },
    {
      label: "UV Index",
      value: `${uvIndex}`,
      desc: uvIndex > 5 ? "High risk" : uvIndex > 2 ? "Moderate" : "Low risk",
      icon: Sun,
      color: "#fbbf24"
    },
    {
      label: "Sunrise",
      value: sunrise,
      desc: "Morning twilight",
      icon: Sunrise,
      color: "#f59e0b"
    },
    {
      label: "Sunset",
      value: sunset,
      desc: "Evening twilight",
      icon: Sunset,
      color: "#ec4899"
    }
  ];

  return (
    <section className="card glass-panel mb-0">
      <div className="card-header glass-card-header d-flex align-items-center justify-content-between">
        <h3 className="section-title mb-0">
          <Gauge size={18} className="text-cyan" />
          Atmospheric Telemetry
        </h3>
        <span className="badge rounded-pill city-count-badge">Live Panel</span>
      </div>
      <div className="card-body p-3">
        <div className="row row-cols-2 row-cols-md-3 g-3">
          {statItems.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <div key={idx} className="col">
                <div className="card glass-subcard stat-item h-100">
                  <div className="card-body p-3 d-flex flex-column gap-2">
                    <div className="stat-header">
                      <IconComponent className="stat-icon" style={{ color: stat.color }} />
                      <span>{stat.label}</span>
                    </div>
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-desc">{stat.desc}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
