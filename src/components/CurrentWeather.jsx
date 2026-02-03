import React from 'react';
import WeatherIcon from './WeatherIcon';

const CurrentWeather = ({ weather, onAddFavorite, isFavorite }) => {
  if (!weather) return null;

  const {
    name,
    main: { temp, feels_like, humidity },
    wind: { speed },
    weather: [weatherInfo],
  } = weather;

  return (
    <div className="glass-card p-6 md:p-8 mb-6">
      <div className="flex flex-col md:flex-row items-center md:items-start justify-between mb-4">
        <div className="text-center md:text-left mb-4 md:mb-0">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
            <h2 className="text-3xl md:text-4xl font-bold text-white">{name}</h2>
            <button
              onClick={() => onAddFavorite(name)}
              className="text-2xl hover:scale-110 transition-transform"
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              {isFavorite ? '❤️' : '🤍'}
            </button>
          </div>
          <p className="text-white/80 text-lg capitalize">{weatherInfo.description}</p>
        </div>
        <WeatherIcon icon={weatherInfo.icon} size="w-20 h-20 md:w-24 md:h-24" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        <div className="bg-white/10 rounded-xl p-4 text-center">
          <p className="text-white/70 text-sm mb-1">Temperature</p>
          <p className="text-3xl font-bold text-white">{Math.round(temp)}°C</p>
          <p className="text-white/60 text-xs mt-1">Feels like {Math.round(feels_like)}°C</p>
        </div>
        <div className="bg-white/10 rounded-xl p-4 text-center">
          <p className="text-white/70 text-sm mb-1">Humidity</p>
          <p className="text-3xl font-bold text-white">{humidity}%</p>
        </div>
        <div className="bg-white/10 rounded-xl p-4 text-center">
          <p className="text-white/70 text-sm mb-1">Wind Speed</p>
          <p className="text-3xl font-bold text-white">{speed} m/s</p>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
