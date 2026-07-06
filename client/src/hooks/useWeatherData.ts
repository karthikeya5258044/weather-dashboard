import { useQuery } from '@tanstack/react-query';
import { weatherAPI } from '../services/api';
import { WeatherData, ForecastData } from '../types/weather';

export const useWeatherData = (location: { lat: number; lon: number } | null) => {
  const { data: currentWeather, isLoading: currentLoading, error: currentError } = useQuery({
    queryKey: ['weather', location?.lat, location?.lon],
    queryFn: () => (location ? weatherAPI.getCurrentWeather(location.lat, location.lon) : Promise.reject('No location')),
    enabled: !!location,
    refetchInterval: 5 * 60 * 1000,
  });

  const { data: forecast, isLoading: forecastLoading, error: forecastError } = useQuery({
    queryKey: ['forecast', location?.lat, location?.lon],
    queryFn: () => (location ? weatherAPI.getForecast(location.lat, location.lon) : Promise.reject('No location')),
    enabled: !!location,
    refetchInterval: 5 * 60 * 1000,
  });

  return {
    currentWeather,
    forecast,
    isLoading: currentLoading || forecastLoading,
    error: currentError || forecastError ? 'Failed to fetch weather data' : null,
  };
};
