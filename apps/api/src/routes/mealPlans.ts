import { Router } from 'express';
import prisma from '../lib/prisma';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.get('/', requireAuth, async (req, res) => {
  const userId = req.userId!;
  const plans = await prisma.mealPlan.findMany({ where: { userId } });
  res.json(plans);
});

router.post('/', requireAuth, async (req, res) => {
  const userId = req.userId!;
  const { recipeId } = req.body;
  if (!recipeId) {
    return res.status(400).json({ error: 'recipeId is required' });
  }

  const existingPlan = await prisma.mealPlan.findFirst({ where: { userId } });
  const existingRecipeIds = existingPlan?.recipeIds ? JSON.parse(existingPlan.recipeIds) as string[] : [];
  const recipeIds = [...existingRecipeIds, recipeId];

  const plan = existingPlan
    ? await prisma.mealPlan.update({ where: { id: existingPlan.id }, data: { recipeIds: JSON.stringify(recipeIds) } })
    : await prisma.mealPlan.create({ data: { userId, recipeIds: JSON.stringify(recipeIds) } });

  res.status(201).json(plan);
});

router.get('/shopping-list', requireAuth, async (req, res) => {
  const userId = req.userId!;
  const plan = await prisma.mealPlan.findFirst({ where: { userId } });
  if (!plan) {
    return res.json({ shoppingList: [] });
  }

  const recipeIds = JSON.parse(plan.recipeIds) as string[];
  if (recipeIds.length === 0) {
    return res.json({ shoppingList: [] });
  }

  const recipes = await prisma.recipe.findMany({ where: { id: { in: recipeIds } } });
  const merged: Record<string, string> = {};

  recipes.forEach((recipe) => {
    const ingredients = JSON.parse(recipe.ingredients) as Array<{ name: string; quantity: string }>;
    ingredients.forEach((ingredient) => {
      const key = ingredient.name.toLowerCase();
      merged[key] = merged[key] ? `${merged[key]}, ${ingredient.quantity}` : ingredient.quantity;
    });
  });

  const shoppingList = Object.entries(merged).map(([name, quantity]) => ({ name, quantity }));
  res.json({ shoppingList });
});

export default router;
