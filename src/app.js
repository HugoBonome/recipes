import dotenv from 'dotenv';
import express from 'express';
import { recipeRoutes } from './routes/recipeRoutes.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/api', recipeRoutes);

app.listen(port, () => {
  console.log(`Server running in http://localhost:${port}`);
});