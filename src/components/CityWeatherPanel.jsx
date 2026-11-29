import * as Icons from "lucide-react";
import { Globe, Plus, RefreshCw, X, Wind, Droplets } from "lucide-react";
import { getWMOInfo } from "../services/weatherService";

export default function CityWeatherPanel({
  cities,
  snapshots,
  activeLocation,
  isFahrenheit,
  loadingCities,
  onSelectCity,
  onAddActiveCity,
  onRemoveCity,
  onRefreshAll
}) {
  const activeInList = cities.some(
    (c) =>
      Math.abs(c.latitude - activeLocation.latitude) < 0.01 &&
      Math.abs(c.longitude - activeLocation.longitude) < 0.01
  );

  return (
    <section className="card glass-panel city-panel mb-0">
      <div className="card-header glass-card-header d-flex flex-wrap justify-content-between align-items-center gap-2">
        <div className="d-flex align-items-center gap-2">
          <Globe size={18} className="text-cyan" />
          <h2 className="section-title mb-0">City-Wise Live Weather</h2>
          <span className="badge rounded-pill city-count-badge">
            {cities.length} {cities.length === 1 ? "City" : "Cities"}
          </span>
        </div>

        <div className="d-flex align-items-center gap-2">
          {!activeInList && (
            <button
              type="button"
              className="btn btn-sm panel-action-btn"
              onClick={onAddActiveCity}
              title={`Add ${activeLocation.name} to City Cards`}
            >
              <Plus size={14} />
              <span>Add {activeLocation.name}</span>
            </button>
          )}
          <button
            type="button"
            className="btn btn-sm panel-action-btn"
            onClick={onRefreshAll}
            disabled={loadingCities}
            title="Refresh all city weather cards"
          >
            <RefreshCw size={14} className={loadingCities ? "animate-spin" : ""} />
            <span>{loadingCities ? "Syncing..." : "Refresh"}</span>
          </button>
        </div>
      </div>

      <div className="card-body p-3">
        <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-4 g-3">
          {cities.map((city) => {
            const key = `${city.latitude.toFixed(2)}_${city.longitude.toFixed(2)}`;
            const snap = snapshots[key];
            const isActive =
              Math.abs(city.latitude - activeLocation.latitude) < 0.01 &&
              Math.abs(city.longitude - activeLocation.longitude) < 0.01;

            const wmo = snap ? getWMOInfo(snap.weathercode) : { label: "Loading...", color: "#94a3b8", iconName: "Cloud" };
            const IconComponent = Icons[wmo.iconName] || Icons.Cloud;

            return (
              <div key={key} className="col">
                <div
                  className={`card h-100 city-weather-card ${isActive ? "is-active-city" : ""}`}
                  onClick={() => onSelectCity(city)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectCity(city);
                    }
                  }}
                >
                  <div className="card-body d-flex flex-column justify-content-between p-3 gap-2">
                    <div className="d-flex justify-content-between align-items-start gap-2">
                      <div className="min-w-0">
                        <div className="d-flex align-items-center gap-2">
                          <h3 className="city-card-title text-truncate mb-0">{city.name}</h3>
                          {isActive && (
                            <span className="badge active-city-badge">Active</span>
                          )}
                        </div>
                        <span className="city-card-country">{city.country}</span>
                      </div>

                      {cities.length > 1 && (
                        <button
                          type="button"
                          className="city-remove-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            onRemoveCity(city);
                          }}
                          title={`Remove ${city.name}`}
                          aria-label={`Remove ${city.name}`}
                        >
                          <X size={13} />
                        </button>
                      )}
                    </div>

                    {loadingCities && !snap ? (
                      <div className="py-2 text-secondary small">Fetching telemetry...</div>
                    ) : snap && !snap.error ? (
                      <>
                        <div className="d-flex justify-content-between align-items-center my-1">
                          <div>
                            <div className="city-card-temp">
                              {snap.temperature !== null ? `${Math.round(snap.temperature)}°` : "--"}
                              <span className="city-card-unit">{isFahrenheit ? "F" : "C"}</span>
                            </div>
                            <div className="city-card-cond">{wmo.label}</div>
                          </div>
                          <IconComponent size={38} color={wmo.color} />
                        </div>

                        <div className="city-card-meta d-flex justify-content-between align-items-center pt-2">
                          <span className="d-inline-flex align-items-center gap-1">
                            <Droplets size={13} className="text-cyan" />
                            {snap.humidity}%
                          </span>
                          <span className="d-inline-flex align-items-center gap-1">
                            <Wind size={13} className="text-cyan" />
                            {snap.windspeed} {snap.windUnit}
                          </span>
                        </div>
                      </>
                    ) : (
                      <div className="py-2 text-secondary small">Unavailable offline</div>
                    )}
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
