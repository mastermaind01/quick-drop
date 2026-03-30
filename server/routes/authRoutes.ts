import { Router } from 'express';

const router = Router();

router.post('/login', (req, res) => {
  res.json({ token: 'mock-token', user: { id: '1', name: 'User' } });
});

export default router;
