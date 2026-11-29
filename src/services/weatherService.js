export const WMO_CODES = {
  0: { label: "Clear Sky", emoji: "☀️", color: "#f59e0b", iconName: "Sun" },
  1: { label: "Mainly Clear", emoji: "🌤️", color: "#fbbf24", iconName: "CloudSun" },
  2: { label: "Partly Cloudy", emoji: "⛅", color: "#94a3b8", iconName: "Cloud" },
  3: { label: "Overcast", emoji: "☁️", color: "#64748b", iconName: "Cloudy" },
  45: { label: "Fog", emoji: "🌫️", color: "#cbd5e1", iconName: "Haze" },
  48: { label: "Rime Fog", emoji: "🌫️", color: "#cbd5e1", iconName: "Haze" },
  51: { label: "Light Drizzle", emoji: "🌧️", color: "#38bdf8", iconName: "CloudDrizzle" },
  53: { label: "Moderate Drizzle", emoji: "🌧️", color: "#0ea5e9", iconName: "CloudDrizzle" },
  55: { label: "Dense Drizzle", emoji: "🌧️", color: "#0284c7", iconName: "CloudDrizzle" },
  56: { label: "Light Freezing Drizzle", emoji: "🌧️", color: "#0ea5e9", iconName: "CloudDrizzle" },
  57: { label: "Dense Freezing Drizzle", emoji: "🌧️", color: "#0284c7", iconName: "CloudDrizzle" },
  61: { label: "Slight Rain", emoji: "🌧️", color: "#60a5fa", iconName: "CloudRain" },
  63: { label: "Moderate Rain", emoji: "🌧️", color: "#3b82f6", iconName: "CloudRain" },
  65: { label: "Heavy Rain", emoji: "🌧️", color: "#1d4ed8", iconName: "CloudRain" },
  66: { label: "Light Freezing Rain", emoji: "🌧️", color: "#60a5fa", iconName: "CloudRain" },
  67: { label: "Heavy Freezing Rain", emoji: "🌧️", color: "#1d4ed8", iconName: "CloudRain" },
  71: { label: "Slight Snowfall", emoji: "❄️", color: "#e2e8f0", iconName: "Snowflake" },
  73: { label: "Moderate Snowfall", emoji: "❄️", color: "#f1f5f9", iconName: "Snowflake" },
  75: { label: "Heavy Snowfall", emoji: "❄️", color: "#ffffff", iconName: "Snowflake" },
  77: { label: "Snow Grains", emoji: "❄️", color: "#ffffff", iconName: "Snowflake" },
  80: { label: "Slight Showers", emoji: "🌦️", color: "#60a5fa", iconName: "CloudSunRain" },
  81: { label: "Moderate Showers", emoji: "🌦️", color: "#3b82f6", iconName: "CloudSunRain" },
  82: { label: "Violent Showers", emoji: "⛈️", color: "#1d4ed8", iconName: "CloudLightning" },
  85: { label: "Slight Snow Showers", emoji: "❄️", color: "#e2e8f0", iconName: "Snowflake" },
  86: { label: "Heavy Snow Showers", emoji: "❄️", color: "#ffffff", iconName: "Snowflake" },
  95: { label: "Thunderstorm", emoji: "🌩️", color: "#a855f7", iconName: "CloudLightning" },
  96: { label: "Thunderstorm with Hail", emoji: "🌩️", color: "#c084fc", iconName: "CloudLightning" },
  99: { label: "Severe Thunderstorm", emoji: "🌩️", color: "#7e22ce", iconName: "CloudLightning" }
};

export const getWMOInfo = (code) => {
  return WMO_CODES[code] || { label: "Unknown Conditions", emoji: "❓", color: "#ffffff", iconName: "HelpCircle" };
};

export const searchLocations = async (query) => {
  if (!query || query.trim().length < 2) return [];
  const safeQuery = encodeURIComponent(query.trim());
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${safeQuery}&count=8&language=en&format=json`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Geocoding service unavailable");
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error("Geocoding error:", error);
    return [];
  }
};

export const getWeatherForecast = async (lat, lon, timezone, isFahrenheit) => {
  const tUnit = isFahrenheit ? "fahrenheit" : "celsius";
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&timezone=${encodeURIComponent(timezone)}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode,sunrise,sunset&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m,pressure_msl,uv_index&temperature_unit=${tUnit}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Weather forecast service unavailable");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Weather fetch error:", error);
    throw error;
  }
};

export const getCitySnapshot = async (city, isFahrenheit) => {
  const data = await getWeatherForecast(
    city.latitude,
    city.longitude,
    city.timezone || "auto",
    isFahrenheit
  );
  const current = data.current_weather;
  const hourly = data.hourly;
  let humidity = "--";
  if (current && hourly?.time && hourly?.relative_humidity_2m) {
    const idx = hourly.time.indexOf(current.time);
    humidity = hourly.relative_humidity_2m[idx !== -1 ? idx : 0] ?? "--";
  }
  return {
    ...city,
    temperature: current?.temperature ?? null,
    windspeed: current?.windspeed ?? "--",
    windUnit: data.current_weather_units?.windspeed || "km/h",
    weathercode: current?.weathercode ?? 0,
    humidity,
    observedTime: current?.time || "",
    error: false
  };
};
