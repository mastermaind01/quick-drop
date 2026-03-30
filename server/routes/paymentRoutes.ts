import { Router } from 'express';

const router = Router();

router.post('/pay', (req, res) => {
  res.json({ success: true, transactionId: 'txn_123' });
});

export default router;
