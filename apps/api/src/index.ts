import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';
import recipeRoutes from './routes/recipes';
import mealPlanRoutes from './routes/mealPlans';
import orderRoutes from './routes/orders';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/recipes', recipeRoutes);
app.use('/api/meal-plans', mealPlanRoutes);
app.use('/api/orders', orderRoutes);

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.listen(port, () => {
  console.log(`API server listening on http://localhost:${port}`);
});
