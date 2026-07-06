import { Router, Request, Response, NextFunction } from 'express';
import { getCurrentWeather, getForecast, searchCities } from '../services/weatherService';

const router = Router();

router.get('/current', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { lat, lon } = req.query;
    if (!lat || !lon) {
      return res.status(400).json({ error: 'Latitude and longitude required' });
    }
    const weather = await getCurrentWeather(parseFloat(lat as string), parseFloat(lon as string));
    res.json(weather);
  } catch (error) {
    next(error);
  }
});

router.get('/forecast', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { lat, lon } = req.query;
    if (!lat || !lon) {
      return res.status(400).json({ error: 'Latitude and longitude required' });
    }
    const forecast = await getForecast(parseFloat(lat as string), parseFloat(lon as string));
    res.json(forecast);
  } catch (error) {
    next(error);
  }
});

router.get('/cities', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).json({ error: 'Search query required' });
    }
    const cities = await searchCities(query as string);
    res.json(cities);
  } catch (error) {
    next(error);
  }
});

export default router;
