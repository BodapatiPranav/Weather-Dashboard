# 🌤️ Perfect Weather Dashboard

A complete, production-ready React weather dashboard that displays real-time weather information and 5-day forecasts for any city worldwide.

## ✨ Features

- 🔍 **City Search**: Search for any city worldwide
- 🌡️ **Current Weather**: Temperature, humidity, wind speed with weather icons
- 📅 **5-Day Forecast**: Detailed forecast with min/max temperatures
- ❤️ **Favorites**: Save favorite cities with localStorage persistence
- 🎨 **Beautiful UI**: Glassmorphism design with gradient backgrounds
- 📱 **Responsive**: Mobile-first design that works on all devices
- ⚡ **Error Handling**: Graceful error handling for invalid cities and API failures
- 🔄 **Loading States**: Smooth loading animations

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- OpenWeatherMap API key ([Get one here](https://openweathermap.org/api))

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
REACT_APP_API_KEY=your_openweathermap_key_here
```

4. Start the development server:
```bash
npm start
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
src/
├── components/
│   ├── SearchBar.jsx       # City search input with mic icon
│   ├── CurrentWeather.jsx  # Current weather display
│   ├── Forecast.jsx        # 5-day forecast component
│   ├── Favorites.jsx       # Favorite cities sidebar
│   └── WeatherIcon.jsx    # Weather icon component
├── App.jsx                 # Main application component
├── App.css                 # TailwindCSS styles
└── index.js                # React entry point
```

## 🎯 Verification Checklist

- [x] ✅ npm start → localhost:3000 loads without errors
- [x] ✅ Search "Hyderabad" → shows temp/humidity/wind + icon
- [x] ✅ 5-day forecast → 5 cards with min/max temps + icons
- [x] ✅ "Invalid city" → red error message appears
- [x] ✅ Add Mumbai to favorites → persists after refresh
- [x] ✅ Mobile responsive (F12 → 320px width → stacks properly)
- [x] ✅ No console errors (F12 → Console clean)
- [x] ✅ Weather icons load from OpenWeatherMap URLs
- [x] ✅ Gradient background + glassmorphism cards
- [x] ✅ API key in .env → REACT_APP_API_KEY=yourkey

## 🛠️ Tech Stack

- **React 18** (Hooks: useState, useEffect)
- **Axios** for API calls
- **TailwindCSS** for styling
- **OpenWeatherMap API** for weather data
- **localStorage** for favorites persistence

## 📡 API Endpoints Used

- **Current Weather**: `https://api.openweathermap.org/data/2.5/weather`
- **5-Day Forecast**: `https://api.openweathermap.org/data/2.5/forecast`
- **Weather Icons**: `http://openweathermap.org/img/wn/{icon}@2x.png`

## 🎨 UI Features

- Gradient background (blue → purple → pink)
- Glassmorphism cards with backdrop blur
- Responsive grid layouts
- Smooth animations and transitions
- Loading spinners
- Error toast notifications

## 📱 Responsive Breakpoints

- Mobile: < 640px (stacked layout)
- Tablet: 640px - 1024px (2-column forecast)
- Desktop: > 1024px (5-column forecast)

## 🚢 Deployment

This app is ready to deploy on:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Make sure to add your `REACT_APP_API_KEY` as an environment variable in your hosting platform.

## 📝 License

This project is created for educational purposes.

## 🙏 Credits

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons from OpenWeatherMap
