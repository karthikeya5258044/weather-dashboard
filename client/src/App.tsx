import React, { useState, useEffect } from 'react';
import { Sun, Moon, Cloud, MapPin } from 'lucide-react';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import Charts from './components/Charts';
import SearchBar from './components/SearchBar';
import { useWeatherData } from './hooks/useWeatherData';
import { City } from './types/weather';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [location, setLocation] = useState<{ lat: number; lon: number } | null>(null);
  const [cityName, setCityName] = useState<string>('Loading...');
  const { currentWeather, forecast, isLoading, error } = useWeatherData(location);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({ lat: position.coords.latitude, lon: position.coords.longitude });
        },
        () => {
          setLocation({ lat: 40.7128, lon: -74.006 });
          setCityName('New York, US');
        }
      );
    }
  }, []);

  const handleLocationSelect = (city: City) => {
    setLocation({ lat: city.lat, lon: city.lon });
    setCityName(`${city.name}${city.country ? ', ' + city.country : ''}`);
  };

  if (!location) {
    return (
      <div className={`flex items-center justify-center min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-blue-100'}`}>
        <div className="text-center">
          <Cloud className="w-16 h-16 mx-auto mb-4 animate-bounce text-blue-500" />
          <p className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-smooth ${darkMode ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-black' : 'bg-gradient-to-br from-blue-400 via-blue-500 to-purple-600'}`}>
      <header className={`sticky top-0 z-50 backdrop-blur-md ${darkMode ? 'bg-gray-900/80' : 'bg-white/20'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Cloud className="w-8 h-8 text-blue-400" />
            <h1 className="text-2xl font-bold text-white">Weather Dashboard</h1>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg transition-smooth ${darkMode ? 'bg-gray-800 hover:bg-gray-700 text-yellow-400' : 'bg-white/20 hover:bg-white/30 text-white'}`}
          >
            {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchBar onLocationSelect={handleLocationSelect} darkMode={darkMode} />

        {cityName && (
          <div className={`flex items-center gap-2 mb-6 ${darkMode ? 'text-gray-300' : 'text-white'}`}>
            <MapPin className="w-5 h-5" />
            <p className="text-lg font-medium">{cityName}</p>
          </div>
        )}

        {error && <div className="mb-6 p-4 bg-red-500/20 border border-red-500 rounded-lg"><p className="text-red-200">{error}</p></div>}

        {isLoading && !currentWeather ? (
          <div className="text-center py-12">
            <Cloud className="w-12 h-12 mx-auto mb-4 animate-spin text-blue-400" />
            <p className={darkMode ? 'text-gray-400' : 'text-white'}>Fetching weather data...</p>
          </div>
        ) : (
          <>
            {currentWeather && <CurrentWeather data={currentWeather} darkMode={darkMode} />}
            {forecast && <div className="mt-8"><Charts data={forecast} darkMode={darkMode} /></div>}
            {forecast && <Forecast data={forecast} darkMode={darkMode} />}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
