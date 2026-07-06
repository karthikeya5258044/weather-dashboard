import React from 'react';
import { Droplets, Wind, Eye, Gauge, Sun } from 'lucide-react';
import { WeatherData } from '../types/weather';

interface Props {
  data: WeatherData;
  darkMode: boolean;
}

const CurrentWeather: React.FC<Props> = ({ data, darkMode }) => {
  const getWeatherIcon = (code: string) => `https://openweathermap.org/img/wn/${code}@4x.png`;
  const formatTime = (ts: number) => new Date(ts * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      <div className={`lg:col-span-1 rounded-2xl p-8 card-shadow ${darkMode ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-white/20 to-white/10'}`}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className={`text-sm font-medium mb-2 ${darkMode ? 'text-gray-400' : 'text-white/80'}`}>Current</p>
            <h2 className="text-5xl font-bold text-white">{Math.round(data.main.temp)}°C</h2>
          </div>
          <img src={getWeatherIcon(data.weather[0].icon)} alt="" className="w-24 h-24" />
        </div>
        <p className={`text-lg capitalize mb-2 ${darkMode ? 'text-gray-300' : 'text-white'}`}>{data.weather[0].description}</p>
        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-white/70'}`}>Feels {Math.round(data.main.feels_like)}°C</p>
      </div>

      <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className={`rounded-xl p-4 card-shadow ${darkMode ? 'bg-blue-900/50' : 'bg-white/30'}`}>
          <div className="flex items-center gap-3 mb-2"><Droplets className="w-5 h-5 text-blue-400" /><span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-white/80'}`}>Humidity</span></div>
          <p className="text-2xl font-bold text-white">{data.main.humidity}%</p>
        </div>
        <div className={`rounded-xl p-4 card-shadow ${darkMode ? 'bg-cyan-900/50' : 'bg-white/30'}`}>
          <div className="flex items-center gap-3 mb-2"><Wind className="w-5 h-5 text-cyan-400" /><span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-white/80'}`}>Wind</span></div>
          <p className="text-2xl font-bold text-white">{data.wind.speed.toFixed(1)} m/s</p>
        </div>
        <div className={`rounded-xl p-4 card-shadow ${darkMode ? 'bg-green-900/50' : 'bg-white/30'}`}>
          <div className="flex items-center gap-3 mb-2"><Gauge className="w-5 h-5 text-green-400" /><span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-white/80'}`}>Pressure</span></div>
          <p className="text-2xl font-bold text-white">{data.main.pressure} hPa</p>
        </div>
        <div className={`rounded-xl p-4 card-shadow ${darkMode ? 'bg-purple-900/50' : 'bg-white/30'}`}>
          <div className="flex items-center gap-3 mb-2"><Eye className="w-5 h-5 text-purple-400" /><span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-white/80'}`}>Visibility</span></div>
          <p className="text-2xl font-bold text-white">{(data.visibility / 1000).toFixed(1)} km</p>
        </div>
        <div className={`rounded-xl p-4 card-shadow ${darkMode ? 'bg-yellow-900/50' : 'bg-white/30'}`}>
          <div className="flex items-center gap-3 mb-2"><Eye className="w-5 h-5 text-yellow-400" /><span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-white/80'}`}>Clouds</span></div>
          <p className="text-2xl font-bold text-white">{data.clouds.all}%</p>
        </div>
        <div className={`rounded-xl p-4 card-shadow ${darkMode ? 'bg-orange-900/50' : 'bg-white/30'}`}>
          <div className="flex items-center gap-3 mb-2"><Sun className="w-5 h-5 text-orange-400" /><span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-white/80'}`}>Sunrise</span></div>
          <p className="text-sm font-bold text-white">{formatTime(data.sys.sunrise)}</p>
          <p className={`text-xs mt-2 ${darkMode ? 'text-gray-400' : 'text-white/70'}`}>Sunset: {formatTime(data.sys.sunset)}</p>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
