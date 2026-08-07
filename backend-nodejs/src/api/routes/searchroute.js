import express from 'express';
import { SearchController } from '../../controllers/searchcontroller.js';

export const router = express.Router();

router.get('/gemini', SearchController.searchwithGemini);

export default router;

