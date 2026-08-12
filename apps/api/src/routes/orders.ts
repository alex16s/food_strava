import { Router } from 'express';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/', requireAuth, async (req, res) => {
  const { shoppingList, store } = req.body;
  if (!shoppingList || !Array.isArray(shoppingList) || shoppingList.length === 0) {
    return res.status(400).json({ error: 'shoppingList is required' });
  }

  const payload = {
    store: store || 'king-supers',
    items: shoppingList.map((item: { name: string; quantity: string }) => ({
      title: item.name,
      quantityText: item.quantity
    }))
  };

  res.json({
    status: 'order_preview',
    message: 'This is a stubbed King Soopers order payload. Connect your ordering integration to submit it.',
    payload
  });
});

export default router;
