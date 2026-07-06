import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ForecastData } from '../types/weather';

interface Props {
  data: ForecastData;
  darkMode: boolean;
}

const Charts: React.FC<Props> = ({ data, darkMode }) => {
  const hourlyData = data.list
    .slice(0, 24)
    .map((item) => ({
      time: new Date(item.dt * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      temp: Math.round(item.main.temp),
      humidity: item.main.humidity,
      precipitation: Math.round((item.pop || 0) * 100),
    }));

  const gridColor = darkMode ? '#374151' : 'rgba(255,255,255,0.1)';
  const textColor = darkMode ? '#D1D5DB' : '#FFFFFF';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className={`rounded-2xl p-6 card-shadow ${darkMode ? 'bg-gray-800' : 'bg-white/20'}`}>
        <h4 className="text-lg font-bold mb-4 text-white">Temperature (24h)</h4>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={hourlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="time" tick={{ fill: textColor, fontSize: 12 }} />
            <YAxis tick={{ fill: textColor, fontSize: 12 }} />
            <Tooltip contentStyle={{ backgroundColor: darkMode ? '#1F2937' : 'rgba(0,0,0,0.8)', border: `1px solid ${gridColor}` }} />
            <Line type="monotone" dataKey="temp" stroke="#60A5FA" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className={`rounded-2xl p-6 card-shadow ${darkMode ? 'bg-gray-800' : 'bg-white/20'}`}>
        <h4 className="text-lg font-bold mb-4 text-white">Humidity & Rain (24h)</h4>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={hourlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="time" tick={{ fill: textColor, fontSize: 12 }} />
            <YAxis tick={{ fill: textColor, fontSize: 12 }} />
            <Tooltip contentStyle={{ backgroundColor: darkMode ? '#1F2937' : 'rgba(0,0,0,0.8)' }} />
            <Legend wrapperStyle={{ color: textColor }} />
            <Bar dataKey="humidity" fill="#34D399" />
            <Bar dataKey="precipitation" fill="#F87171" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Charts;
