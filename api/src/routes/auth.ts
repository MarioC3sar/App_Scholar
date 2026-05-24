import { Router } from 'express';
import prisma from '../db';

const router = Router();

router.post('/login', async (req, res) => {
  const { login, password } = req.body;

  if (!login || !password) {
    return res.status(400).json({ error: 'Login and password are required' });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { login },
    });

    // MVP plain-text password check. In a real app we'd use bcrypt/argon2.
    if (user && user.password === password) {
      return res.json({ token: 'mock-jwt-token', user: { id: user.id, login: user.login } });
    }

    return res.status(401).json({ error: 'Invalid credentials' });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
