import React from 'react';
import { Droplets, Wind } from 'lucide-react';
import { ForecastData } from '../types/weather';

interface Props {
  data: ForecastData;
  darkMode: boolean;
}

const Forecast: React.FC<Props> = ({ data, darkMode }) => {
  const dailyForecasts = data.list.reduce((acc, item) => {
    const date = item.dt_txt.split(' ')[0];
    if (!acc[date]) acc[date] = { temps: [], item, precipitation: 0 };
    acc[date].temps.push(item.main.temp);
    acc[date].precipitation += item.pop || 0;
    return acc;
  }, {} as Record<string, any>);

  const getIcon = (code: string) => `https://openweathermap.org/img/wn/${code}@2x.png`;
  const formatDate = (d: string) => new Date(d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

  return (
    <div className="mt-8">
      <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-white'}`}>7-Day Forecast</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(dailyForecasts)
          .slice(0, 8)
          .map(([date, f]: any) => {
            const temps = f.temps as number[];
            const min = Math.round(Math.min(...temps));
            const max = Math.round(Math.max(...temps));
            return (
              <div key={date} className={`rounded-xl p-4 card-shadow hover:scale-105 transition-smooth ${darkMode ? 'bg-gray-800' : 'bg-white/20'}`}>
                <p className={`text-sm font-medium mb-3 ${darkMode ? 'text-gray-400' : 'text-white/80'}`}>{formatDate(date)}</p>
                <img src={getIcon(f.item.weather[0].icon)} alt="" className="w-12 h-12 mb-2" />
                <p className={`text-sm capitalize mb-3 ${darkMode ? 'text-gray-300' : 'text-white/90'}`}>{f.item.weather[0].main}</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-white/70'}`}>Temp:</span>
                    <span className="text-sm font-bold text-white">{min}° - {max}°C</span>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-1"><Droplets className="w-4 h-4 text-blue-400" /><span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-white/70'}`}>{Math.round(f.precipitation / 3)}%</span></div>
                    <div className="flex items-center gap-1"><Wind className="w-4 h-4 text-cyan-400" /><span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-white/70'}`}>{f.item.wind.speed.toFixed(1)}</span></div>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Forecast;
