import React from 'react';

const WeatherIcon = ({ icon, size = 'w-16 h-16' }) => {
  if (!icon) return null;

  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  return (
    <div className={`${size} flex items-center justify-center`}>
      <img
        src={iconUrl}
        alt="Weather icon"
        className="w-full h-full object-contain"
        onError={(e) => {
          e.target.style.display = 'none';
        }}
      />
    </div>
  );
};

export default WeatherIcon;
