import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
import { connectDB } from './src/db/db.js';
const router = express.Router();
import searchRouter from './src/api/routes/searchroute.js';
import animeRouter from './src/api/routes/animeroute.js';
import cors from 'cors';
app.use(cors());

app.use(express.json());
connectDB();

app.get('/', (req, res) => {
  res.send('AniGoogle Node.js Backend is running!');
});

app.use('/search', searchRouter);
app.use('/anime', animeRouter);


app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});