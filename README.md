# AuraWeather

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vite.dev/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![Lucide](https://img.shields.io/badge/Lucide_Icons-FF6F61?style=for-the-badge&logo=lucide&logoColor=white)](https://lucide.dev/)

A glassmorphic Single Page Weather Dashboard built with React JS, Vite, **Bootstrap 5 panels and cards**, and custom CSS overrides, powered by the free Open-Meteo API.

![AuraWeather Dashboard](screenshots/aura_desktop.png)

---

## Why This Project?

Standard weather apps often show outdated information, lack multi-city side-by-side visibility, or fail to represent the target city's local time. **AuraWeather** solves this by implementing:

* A responsive Bootstrap 5 panel and card layout paired with a sleek dark glassmorphic theme across mobile, tablet, and desktop breakpoints.
* Dynamic city-wise live weather cards comparing multiple cities concurrently with one-click dashboard selection.
* A timezone-synced local clock using `Intl.DateTimeFormat`, detailed atmospheric telemetry, and unit switching (°C / °F).

---

## Features

| Feature | Description | Status |
|---|---|---|
| Debounced Search | Live Open-Meteo geocoding search for global cities with autocomplete suggestions. | Complete |
| GPS Geolocation | One-click browser geolocation with reverse lookup via OpenStreetMap Nominatim. | Complete |
| Stateful Local Clock | Real-time timezone-synced clock displaying local city time. | Complete |
| Atmospheric Telemetry Panel | Bootstrap card grid displaying Wind Speed, Humidity, Pressure, UV Index, Sunrise, and Sunset. | Complete |
| 7-Day Forecast Panel | Responsive Bootstrap forecast panel rendering daily highs, lows, icons, and WMO conditions. | Complete |
| City-Wise Live Weather Cards | Dynamic multi-city Bootstrap card grid comparing Delhi, Mumbai, Surat, London, and pinned cities. | Complete |
| Persistent Bookmarks | Save/remove favorite cities and tracked city cards in `localStorage`. | Complete |
| Dynamic Unit Toggle | Switch all panels and multi-city cards seamlessly between Celsius (°C) and Fahrenheit (°F). | Complete |

---

## Tech Stack & Dependencies

| Dependency | Version | Purpose |
|---|---|---|
| React | `^19.2.6` | Client UI library for dynamic views and state management |
| React-DOM | `^19.2.6` | DOM entry bindings |
| Bootstrap | `^5.3.x` | Responsive 12-column grid, cards, headers, badges, and panels |
| Lucide-React | `^1.17.0` | Clean SVG weather and UI icon set |
| Vite | `^8.0.12` | Fast HMR dev server and production bundler |

---

## User Roles

| Role | Access Level | Description |
|---|---|---|
| Visitor | Read-Only Weather Data | Can search cities, use GPS, pin city cards, toggle temperature units, and view forecasts persisted in `localStorage`. |

---

## Project Structure

```text
Aura-Weather-Dashboard/
├── index.html                   # Base HTML with fonts and branding
├── LICENSE                      # MIT License file
├── package.json                 # Dependency manifests
├── vite.config.js               # Vite build configuration
├── screenshots/
│   └── aura_desktop.png         # Desktop dashboard preview
└── src/
    ├── main.jsx                 # Client entry point (Bootstrap + custom CSS)
    ├── App.jsx                  # Main Bootstrap dashboard layout shell
    ├── index.css                # Glassmorphic design tokens and responsive overrides
    ├── components/
    │   ├── SearchBar.jsx        # Geocoding suggestions & GPS trigger
    │   ├── WeatherCard.jsx      # Active city weather card & timezone clock
    │   ├── DetailedStats.jsx    # Atmospheric telemetry Bootstrap panel
    │   ├── ForecastList.jsx     # 7-day forecast Bootstrap panel
    │   ├── CityWeatherPanel.jsx # Dynamic city-wise Bootstrap weather cards
    │   └── Favorites.jsx        # Favorite cities quick chips
    └── services/
        └── weatherService.js    # Open-Meteo geocoding & forecast API client
```

---

## Security

* **No Hardcoded Keys:** Queries public Open-Meteo and Nominatim APIs that require no secret API keys.
* **HTTPS Protocol:** All external requests run over HTTPS.
* **Input Sanitization:** Search queries and timezone parameters are encoded with `encodeURIComponent`.

---

## Roadmap

* [ ] Historical weather charts showing temperature patterns over the last month.
* [ ] Interactive wind direction animations.
* [ ] Offline support via Service Workers caching.

---

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/mantrariziya/Aura-Weather-Dashboard.git
   cd Aura-Weather-Dashboard
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Run the development server locally:
   ```bash
   npm run dev
   ```
4. Build the production bundle:
   ```bash
   npm run build
   ```

---

## Environment Variables

No custom `.env` variables or private API keys are required for this project. All weather and geocoding requests route through public Open-Meteo and OpenStreetMap Nominatim endpoints.

---

## Author

Mantra Riziya

[![Portfolio](https://img.shields.io/badge/Portfolio-mantos.in-22D3EE?style=flat&logo=googlechrome&logoColor=white)](https://mantos.in)
[![GitHub](https://img.shields.io/badge/GitHub-mantrariziya-181717?style=flat&logo=github)](https://github.com/mantrariziya)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-mantra--riziya-0A66C2?style=flat&logo=linkedin)](https://linkedin.com/in/mantra-riziya-7aa1752b6)
[![Email](https://img.shields.io/badge/Email-riziyamantra@gmail.com-D14836?style=flat&logo=gmail)](mailto:riziyamantra@gmail.com)

---

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
