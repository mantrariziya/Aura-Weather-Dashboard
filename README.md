# AuraWeather

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vite.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![Lucide](https://img.shields.io/badge/Lucide_Icons-FF6F61?style=for-the-badge&logo=lucide&logoColor=white)](https://lucide.dev/)

A premium, glassmorphic Single Page Weather Dashboard built with React JS, Vite, and Vanilla CSS, powered by the free Open-Meteo API.

---

## GitHub Repo Details
* **Repository name**: `Aura-Weather`
* **Repository URL**: [https://github.com/mantrariziya/Aura-Weather](https://github.com/mantrariziya/Aura-Weather)
* **Description**: `A premium, glassmorphic React weather dashboard featuring real-time timezone-synced clocks, detailed parameters, and persistent favorite cities.`

---

## 🌟 Why This Project?
Standard weather apps often show outdated information or fail to represent the actual time of the target city (displaying the user's timezone instead). **AuraWeather** solves this by implementing:
* A stateful, ticking local clock that formats the exact current time in the city's respective timezone using `Intl.DateTimeFormat`.
* A high-fidelity stats grid containing pressure, humidity, wind velocity, and UV levels.
* Sleek glassmorphism visual styles and smooth micro-animations.

---

## 🛠️ Features

| Feature | Description | Status |
|---|---|---|
| **Debounced Search** | Live geocoding search for global cities with autocomplete. | Complete |
| **GPS Geolocation** | One-click button to detect local coordinates and auto-load weather via Nominatim reverse lookup. | Complete |
| **Stateful Local Clock** | Real-time timezone-synced ticking clock displaying local city time. | Complete |
| **Detailed Stats Grid** | Displays UV Index, Wind, Barometric Pressure, Humidity, Sunrise, and Sunset. | Complete |
| **7-Day Forecast Grid** | Fully responsive CSS grid rendering weekly outlooks (no scrollbars on desktop). | Complete |
| **Persistent Favorites** | Bookmark favorite cities with persistence cached via `localStorage`. | Complete |
| **Dynamic Unit Toggles** | Seamlessly switch all panels between Celsius (°C) and Fahrenheit (°F). | Complete |

---

## ⚙️ Tech Stack & Dependencies

| Dependency | Version | Purpose |
|---|---|---|
| **React** | `^19.2.6` | Client framework for dynamic views and state management |
| **React-DOM** | `^19.2.6` | Entrypoint bindings for virtual DOM renders |
| **Lucide-React** | `^1.17.0` | SVG icons utility package |
| **Vite** | `^8.0.12` | HMR dev-server and production compiler |

---

## 👤 User Roles

| Role | Access Level | Description |
|---|---|---|
| **Visitor** | Read-Only Weather Data | Can search cities, use GPS, switch temperature units, and view detailed statistics and forecasts. Can save/remove bookmarks to `localStorage`. |

---

## 📁 Project Structure

```text
G:/Aura Weather/
├── index.html                   # Base HTML with fonts and branding
├── LICENSE                      # MIT LICENSE file
├── package.json                 # Dependency manifests
├── vite.config.js               # Vite configurations
├── src/
│   ├── main.jsx                 # Client entry point
│   ├── App.jsx                  # Main dashboard layout shell
│   ├── index.css                # Fluid CSS layout grid and design tokens
│   ├── components/
│   │   ├── SearchBar.jsx        # Geocoding suggestions & GPS trigger
│   │   ├── WeatherCard.jsx      # Current condition & ticking timezone clock
│   │   ├── DetailedStats.jsx    # Stats grid (humidity, UV, wind, pressure, sun)
│   │   ├── ForecastList.jsx     # Responsive 7-day outlook grid
│   │   └── Favorites.jsx        # Favorite cities bookmarks list
│   └── services/
│       └── weatherService.js    # Fetch API abstractions for geocoding and forecasting
```

---

## 🔒 Security
* **No Hardcoded Keys**: The application queries free APIs that do not require secret API keys, preventing credentials leakage.
* **HTTPS Protocol**: All external calls are made over secure HTTPS protocols.
* **Input Sanitization**: Location query inputs are sanitized and URI-encoded before fetching to prevent query injection bugs.

---

## 🗺️ Roadmap
* [ ] Multi-City Side-by-Side Comparison panel.
* [ ] Historical weather charts showing temperature patterns over the last month.
* [ ] Interactive wind direction animations.
* [ ] Offline support via Service Workers caching.

---

## 🚀 Getting Started

### Installation Steps
1. Clone the repository:
   ```bash
   git clone https://github.com/mantrariziya/Aura-Weather.git
   cd Aura-Weather
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Run the development server locally:
   ```bash
   npm run dev
   ```
   Open **http://localhost:5173/** (or your local active port) in your browser.

4. Build the production package:
   ```bash
   npm run build
   ```

---

## 🔑 Environment Variables
No custom `.env` variables or private API keys are required for this project. All requests are routed through public, open APIs.

---

## 👤 Author

Mantra Riziya

[![GitHub](https://img.shields.io/badge/GitHub-mantrariziya-181717?style=flat&logo=github)](https://github.com/mantrariziya)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-mantra--riziya-0A66C2?style=flat&logo=linkedin)](https://linkedin.com/in/mantra-riziya-7aa1752b6)
[![Email](https://img.shields.io/badge/Email-riziyamantra@gmail.com-D14836?style=flat&logo=gmail)](mailto:riziyamantra@gmail.com)

---

## 📄 License
This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
