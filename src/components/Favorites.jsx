import React from "react";
import { Star, X } from "lucide-react";

export default function Favorites({ favorites, onSelectFavorite, onRemoveFavorite }) {
  if (!favorites || favorites.length === 0) return null;

  return (
    <div className="favorites-container">
      <div className="favorites-header">
        <Star size={14} className="text-magenta" fill="var(--accent-magenta)" />
        <span>Favorite Cities</span>
      </div>
      <div className="favorites-list">
        {favorites.map((city, idx) => (
          <div 
            key={idx} 
            className="favorite-item"
            onClick={() => onSelectFavorite(city)}
          >
            <span>{city.name}</span>
            <button 
              className="remove-btn" 
              onClick={(e) => {
                e.stopPropagation(); // Prevent selecting the location
                onRemoveFavorite(city);
              }}
              title="Remove from favorites"
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
