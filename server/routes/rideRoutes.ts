import { Router } from 'express';

const router = Router();

router.post('/book', (req, res) => {
  const { pickup, dropoff } = req.body;
  res.json({ id: Math.random().toString(36).substr(2, 9), pickup, dropoff, status: 'searching' });
});

router.get('/:id', (req, res) => {
  res.json({ id: req.params.id, status: 'driver-assigned', driver: { name: 'John Doe', rating: 4.8 } });
});

export default router;
