import axios from 'axios';
import { WeatherData, ForecastData, City } from '../types/weather';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const apiClient = axios.create({ baseURL: API_URL, timeout: 10000 });

export const weatherAPI = {
  getCurrentWeather: (lat: number, lon: number) =>
    apiClient.get<WeatherData>('/weather/current', { params: { lat, lon } }).then(r => r.data),
  getForecast: (lat: number, lon: number) =>
    apiClient.get<ForecastData>('/weather/forecast', { params: { lat, lon } }).then(r => r.data),
  searchCities: (query: string) =>
    apiClient.get<City[]>('/weather/cities', { params: { query } }).then(r => r.data),
};

export default apiClient;
