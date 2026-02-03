import React from 'react';

const Favorites = ({ favorites, onSelectCity, onRemoveFavorite }) => {
  if (favorites.length === 0) {
    return (
      <div className="glass-card p-6 mb-6">
        <h3 className="text-xl font-bold text-white mb-4">❤️ Favorite Cities</h3>
        <p className="text-white/60 text-sm">No favorite cities yet. Search and add cities to favorites!</p>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 mb-6">
      <h3 className="text-xl font-bold text-white mb-4">❤️ Favorite Cities</h3>
      <div className="flex flex-wrap gap-2">
        {favorites.map((city, index) => (
          <div
            key={index}
            className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 hover:bg-white/20 transition-colors"
          >
            <button
              onClick={() => onSelectCity(city)}
              className="text-white text-sm font-medium hover:underline"
            >
              {city}
            </button>
            <button
              onClick={() => onRemoveFavorite(city)}
              className="text-white/70 hover:text-white transition-colors"
              aria-label={`Remove ${city} from favorites`}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
