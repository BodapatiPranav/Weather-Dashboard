import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import Favorites from './components/Favorites';

const API_KEY = process.env.REACT_APP_API_KEY;
const CURRENT_WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather';
const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';

function App() {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // ✅ FIX: Initialize state FROM localStorage (lazy initializer function)
  // This runs ONCE on mount, BEFORE first render, avoiding race conditions
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('favoriteCities');
      if (saved) {
        const parsed = JSON.parse(saved);
        console.log('Favorites loaded from localStorage:', parsed);
        return parsed;
      }
      return [];
    } catch (error) {
      console.error('Error loading favorites from localStorage:', error);
      return [];
    }
  });

  // ✅ FIX: Save favorites to localStorage EVERY time they change
  useEffect(() => {
    try {
      localStorage.setItem('favoriteCities', JSON.stringify(favorites));
      console.log('Favorites saved to localStorage:', favorites);
    } catch (error) {
      console.error('Error saving favorites to localStorage:', error);
    }
  }, [favorites]);

  const fetchWeather = async (city) => {
    if (!API_KEY) {
      setError('API key not found. Please add REACT_APP_API_KEY to your .env file.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Fetch current weather and forecast in parallel
      const [currentResponse, forecastResponse] = await Promise.all([
        axios.get(CURRENT_WEATHER_URL, {
          params: {
            q: city,
            appid: API_KEY,
            units: 'metric',
          },
        }),
        axios.get(FORECAST_URL, {
          params: {
            q: city,
            appid: API_KEY,
            units: 'metric',
          },
        }),
      ]);

      setCurrentWeather(currentResponse.data);
      setForecast(forecastResponse.data);
    } catch (err) {
      if (err.response?.status === 404) {
        setError(`City "${city}" not found. Please check the spelling and try again.`);
      } else if (err.response?.status === 401) {
        setError('Invalid API key. Please check your REACT_APP_API_KEY in .env file.');
      } else {
        setError('Failed to fetch weather data. Please try again later.');
      }
      setCurrentWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (city) => {
    fetchWeather(city);
  };

  const handleAddFavorite = (cityName) => {
    if (!favorites.includes(cityName)) {
      // ✅ Use functional update to avoid stale closure issues
      setFavorites((prev) => {
        const updated = [...prev, cityName];
        console.log('Adding favorite:', cityName, '→', updated);
        return updated;
      });
    } else {
      handleRemoveFavorite(cityName);
    }
  };

  const handleRemoveFavorite = (cityName) => {
    // ✅ Use functional update to avoid stale closure issues
    setFavorites((prev) => {
      const updated = prev.filter((city) => city !== cityName);
      console.log('Removing favorite:', cityName, '→', updated);
      return updated;
    });
  };

  const handleSelectFavorite = (cityName) => {
    fetchWeather(cityName);
  };

  const isFavorite = currentWeather ? favorites.includes(currentWeather.name) : false;

  return (
    <div className="gradient-bg min-h-screen py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            🌤️ Perfect Weather Dashboard
          </h1>
          <p className="text-white/80 text-lg">Real-time weather information for any city</p>
        </header>

        <SearchBar onSearch={handleSearch} isLoading={loading} />

        {error && (
          <div className="error-toast glass-card p-4 mb-6 bg-red-500/20 border-red-500/50">
            <div className="flex items-center gap-2">
              <svg
                className="w-5 h-5 text-red-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-red-200 font-medium">{error}</p>
            </div>
          </div>
        )}

        {loading && (
          <div className="glass-card p-8 mb-6 text-center">
            <div className="flex items-center justify-center gap-2">
              <div className="loading-dot w-3 h-3 bg-white rounded-full"></div>
              <div className="loading-dot w-3 h-3 bg-white rounded-full"></div>
              <div className="loading-dot w-3 h-3 bg-white rounded-full"></div>
            </div>
            <p className="text-white/80 mt-4">Loading weather data...</p>
          </div>
        )}

        <Favorites
          favorites={favorites}
          onSelectCity={handleSelectFavorite}
          onRemoveFavorite={handleRemoveFavorite}
        />

        {currentWeather && !loading && (
          <CurrentWeather
            weather={currentWeather}
            onAddFavorite={handleAddFavorite}
            isFavorite={isFavorite}
          />
        )}

        {forecast && !loading && <Forecast forecast={forecast} />}

        {!currentWeather && !loading && !error && (
          <div className="glass-card p-8 text-center">
            <p className="text-white/70 text-lg">
              Search for a city to see current weather and 5-day forecast
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
