# Weather Dashboard

A modern, responsive weather dashboard that fetches real-time weather data from OpenWeatherMap API. Built with React, TypeScript, and Node.js/Express.

## Features

- 🌍 **Real-time Weather Data** - Current conditions, hourly, and 7-day forecast
- 📍 **Location Search** - Find weather for any city worldwide
- 📊 **Interactive Charts** - Visualize temperature and precipitation trends
- 🎨 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- 🌙 **Dark Mode** - Easy on the eyes with automatic theme switching
- 💾 **Local Storage** - Save favorite locations
- ⚡ **Fast & Optimized** - Caching and lazy loading for performance
- 🔄 **Auto-refresh** - Updates weather data at regular intervals

## Tech Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS for styling
- Recharts for data visualization
- Axios for API calls
- React Query for data fetching and caching

### Backend
- Node.js with Express
- OpenWeatherMap API integration
- Environment configuration with dotenv
- CORS enabled for frontend communication

## Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn
- OpenWeatherMap API key (get free at https://openweathermap.org/api)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/karthikeya5258044/weather-dashboard.git
   cd weather-dashboard
   ```

2. **Set up Backend**
   ```bash
   cd server
   npm install
   cp .env.example .env
   # Edit .env and add your OpenWeatherMap API key
   npm run dev
   ```

3. **Set up Frontend** (in a new terminal)
   ```bash
   cd client
   npm install
   npm start
   ```

4. **Access the Dashboard**
   - Open http://localhost:3000 in your browser

## Environment Variables

**Server (.env)**
```
PORT=5000
NODE_ENV=development
OPENWEATHER_API_KEY=your_api_key_here
CLIENT_URL=http://localhost:3000
```

**Client (.env.local)**
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Docker Setup

```bash
docker-compose up -d
```

This will start both the backend and frontend services.

## API Endpoints

- `GET /api/weather/current?lat=40.7128&lon=-74.0060` - Current weather
- `GET /api/weather/forecast?lat=40.7128&lon=-74.0060` - Forecast data
- `GET /api/weather/cities?query=New` - Search cities

## Features

### Current Weather
- Temperature and "feels like" temperature
- Weather condition with icon
- Humidity, pressure, wind speed
- Visibility and cloud cover
- Sunrise/Sunset times

### Forecast
- 7-day forecast with daily min/max temperatures
- Hourly forecast for the next 48 hours
- Precipitation probability
- Wind speed and direction

### Interactive Charts
- Temperature trend line chart
- Precipitation bar chart
- Humidity visualization
- Wind speed comparison

## License

MIT License - see LICENSE file for details
