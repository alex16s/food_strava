import { Router } from 'express';
import prisma from '../lib/prisma';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.get('/', async (req, res) => {
  const recipes = await prisma.recipe.findMany({
    orderBy: { createdAt: 'desc' },
    include: { creator: { select: { id: true, name: true } } }
  });

  res.json(recipes.map((recipe) => ({
    ...recipe,
    instructions: JSON.parse(recipe.instructions),
    ingredients: JSON.parse(recipe.ingredients),
    creatorName: recipe.creator.name
  })));
});

router.get('/:id', async (req, res) => {
  const { id } = req.params;
  const recipe = await prisma.recipe.findUnique({
    where: { id },
    include: { creator: { select: { id: true, name: true } } }
  });
  if (!recipe) {
    return res.status(404).json({ error: 'Recipe not found' });
  }
  return res.json({
    ...recipe,
    instructions: JSON.parse(recipe.instructions),
    ingredients: JSON.parse(recipe.ingredients),
    creatorName: recipe.creator.name
  });
});

router.post('/', requireAuth, async (req, res) => {
  const { title, snippet, videoUrl, instructions, ingredients } = req.body;
  const userId = req.userId!;

  if (!title || !snippet || !instructions || !ingredients) {
    return res.status(400).json({ error: 'Title, snippet, instructions, and ingredients are required' });
  }

  const recipe = await prisma.recipe.create({
    data: {
      title,
      snippet,
      videoUrl: videoUrl || null,
      instructions: JSON.stringify(instructions),
      ingredients: JSON.stringify(ingredients),
      creatorId: userId
    }
  });

  res.status(201).json(recipe);
});

export default router;
