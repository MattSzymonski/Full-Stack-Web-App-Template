import { Router, type Request, type Response } from 'express';

const router = Router();

// GET /api/hello
router.get('/hello', async (req: Request, res: Response) => {
  try {
    res.json({ message: 'Hello' });
    return;
  } catch (err: any) {
    res.status(500).json({ error: err.stderr || err.message });
    return;
  }
});

export default router;