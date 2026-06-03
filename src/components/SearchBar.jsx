import React, { useState, useEffect, useRef } from "react";
import { Search, MapPin } from "lucide-react";
import { searchLocations } from "../services/weatherService";

export default function SearchBar({ onSelectLocation }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loadingGps, setLoadingGps] = useState(false);
  
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch suggestions when query changes (with debounce)
  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      if (query.trim().length >= 2) {
        const results = await searchLocations(query);
        setSuggestions(results);
        setShowDropdown(true);
      } else {
        setSuggestions([]);
        setShowDropdown(false);
      }
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [query]);

  const handleSelect = (loc) => {
    onSelectLocation({
      name: loc.name,
      country: loc.country || loc.country_code || "",
      latitude: loc.latitude,
      longitude: loc.longitude,
      timezone: loc.timezone || "UTC"
    });
    setQuery("");
    setShowDropdown(false);
  };

  const handleGpsClick = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setLoadingGps(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          // Reverse geocode using free OpenStreetMap Nominatim API
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          );
          let name = "Current Location";
          let country = "";
          if (response.ok) {
            const data = await response.json();
            name = data.address.city || data.address.town || data.address.village || "Current Location";
            country = data.address.country || "";
          }
          
          onSelectLocation({
            name,
            country,
            latitude,
            longitude,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "auto"
          });
        } catch (err) {
          onSelectLocation({
            name: "GPS Location",
            country: "",
            latitude,
            longitude,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "auto"
          });
        } finally {
          setLoadingGps(false);
        }
      },
      (error) => {
        console.error("GPS error:", error);
        alert("Failed to get your location. Please check your browser location permissions.");
        setLoadingGps(false);
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  };

  return (
    <div className="search-container" ref={dropdownRef}>
      <div className="search-wrapper">
        <div className="search-input-box">
          <Search className="search-icon" size={18} />
          <input
            type="text"
            className="search-input"
            placeholder="Search for a city..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => query.trim().length >= 2 && setShowDropdown(true)}
          />
        </div>
        <button
          className="gps-btn"
          onClick={handleGpsClick}
          disabled={loadingGps}
          title="Use current location"
        >
          <MapPin size={18} className={loadingGps ? "animate-spin" : ""} />
        </button>
      </div>

      {showDropdown && suggestions.length > 0 && (
        <ul className="suggestions-list">
          {suggestions.map((loc, idx) => (
            <li
              key={loc.id || idx}
              className="suggestion-item"
              onClick={() => handleSelect(loc)}
            >
              <span className="city-name">{loc.name}</span>
              <span className="country-name">
                {loc.admin1 ? `${loc.admin1}, ` : ""}
                {loc.country || loc.country_code}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
