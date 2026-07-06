import axios from 'axios';
import NodeCache from 'node-cache';
import { WeatherData, ForecastData, City } from '../types/weather';

const cache = new NodeCache({ stdTTL: 1800 });

const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

if (!OPENWEATHER_API_KEY) {
  throw new Error('OPENWEATHER_API_KEY environment variable is not set');
}

export const getCurrentWeather = async (
  lat: number,
  lon: number
): Promise<WeatherData> => {
  const cacheKey = `weather_${lat}_${lon}`;
  const cached = cache.get<WeatherData>(cacheKey);

  if (cached) return cached;

  const response = await axios.get<WeatherData>(`${BASE_URL}/weather`, {
    params: { lat, lon, appid: OPENWEATHER_API_KEY, units: 'metric' },
  });

  cache.set(cacheKey, response.data);
  return response.data;
};

export const getForecast = async (
  lat: number,
  lon: number
): Promise<ForecastData> => {
  const cacheKey = `forecast_${lat}_${lon}`;
  const cached = cache.get<ForecastData>(cacheKey);

  if (cached) return cached;

  const response = await axios.get<ForecastData>(`${BASE_URL}/forecast`, {
    params: { lat, lon, appid: OPENWEATHER_API_KEY, units: 'metric' },
  });

  cache.set(cacheKey, response.data);
  return response.data;
};

export const searchCities = async (query: string): Promise<City[]> => {
  const cacheKey = `cities_${query}`;
  const cached = cache.get<City[]>(cacheKey);

  if (cached) return cached;

  const response = await axios.get<any[]>(`${GEO_URL}/direct`, {
    params: { q: query, limit: 10, appid: OPENWEATHER_API_KEY },
  });

  const cities: City[] = response.data.map((city) => ({
    name: city.name,
    lat: city.lat,
    lon: city.lon,
    country: city.country,
    state: city.state,
  }));

  cache.set(cacheKey, cities);
  return cities;
};
