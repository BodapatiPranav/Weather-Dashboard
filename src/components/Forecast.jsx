import React from 'react';
import WeatherIcon from './WeatherIcon';

const Forecast = ({ forecast }) => {
  if (!forecast || !forecast.list) return null;

  // Group 40 timestamps by date (YYYY-MM-DD)
  const dailyForecasts = forecast.list.reduce((acc, item) => {
    const dateStr = item.dt_txt.split(' ')[0]; // Extract "YYYY-MM-DD" from "YYYY-MM-DD HH:mm:ss"
    
    if (!acc[dateStr]) {
      acc[dateStr] = [];
    }
    acc[dateStr].push(item);
    return acc;
  }, {});

  // Get sorted dates and pick TODAY + next 4 days (5 total)
  const sortedDates = Object.keys(dailyForecasts).sort();
  const fiveDays = sortedDates.slice(0, 5).map((dateStr) => {
    const dayItems = dailyForecasts[dateStr];
    const date = new Date(dateStr + 'T12:00:00'); // Use noon to avoid timezone issues
    
    // Calculate min/max temps from all items in the day
    const tempMax = Math.max(...dayItems.map(item => item.main.temp_max));
    const tempMin = Math.min(...dayItems.map(item => item.main.temp_min));
    
    // Use the first item's weather icon and description (or most common)
    const weatherInfo = dayItems[0].weather[0];
    
    return {
      date: date,
      minTemp: Math.round(tempMin),
      maxTemp: Math.round(tempMax),
      icon: weatherInfo.icon,
      description: weatherInfo.description,
    };
  });

  const forecastDays = fiveDays;

  if (forecastDays.length === 0) return null;

  const formatDate = (date) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`;
  };

  return (
    <div className="glass-card p-6 md:p-8">
      <h3 className="text-2xl font-bold text-white mb-6">5-Day Forecast</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {forecastDays.map((day, index) => (
          <div
            key={index}
            className="bg-white/10 rounded-xl p-4 text-center hover:bg-white/20 transition-colors"
          >
            <p className="text-white/80 text-sm mb-2 font-semibold">
              {formatDate(day.date)}
            </p>
            <WeatherIcon icon={day.icon} size="w-16 h-16 mx-auto mb-2" />
            <p className="text-white/70 text-xs mb-2 capitalize">{day.description}</p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-white text-lg font-bold">{day.maxTemp}°</span>
              <span className="text-white/60 text-sm">/</span>
              <span className="text-white/70 text-sm">{day.minTemp}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;
