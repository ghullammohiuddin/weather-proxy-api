import {Router } from 'express';
import { fetchWeatherData } from '../controllers/controller.js';

const router = Router();

router.get('/weather/:city', fetchWeatherData);

export default router;