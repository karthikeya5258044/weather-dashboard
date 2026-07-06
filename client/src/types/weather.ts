export interface WeatherData {
  main: { temp: number; feels_like: number; temp_min: number; temp_max: number; pressure: number; humidity: number };
  weather: Array<{ id: number; main: string; description: string; icon: string }>;
  wind: { speed: number; deg: number };
  clouds: { all: number };
  visibility: number;
  sys: { country: string; sunrise: number; sunset: number };
  name: string;
}

export interface ForecastData {
  list: Array<{
    dt: number;
    main: { temp: number; temp_min: number; temp_max: number; humidity: number };
    weather: Array<{ main: string; description: string; icon: string }>;
    wind: { speed: number };
    pop: number;
    dt_txt: string;
  }>;
  city: { name: string; country: string };
}

export interface City {
  name: string;
  lat: number;
  lon: number;
  country?: string;
  state?: string;
}
