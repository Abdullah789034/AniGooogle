import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import { AnimeController } from '../../controllers/animecontroller.js';

const router = express.Router();

router.get('/underrated-anime', AnimeController.getUnderratedAnime);
router.post('/save-anime', AnimeController.saveAnime);
router.get('/fetch-anime-img', AnimeController.fetchAnimeImage);

export default router;