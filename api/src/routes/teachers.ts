import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

router.post('/', async (req, res) => {
  const { name, titulacao, area_atuacao, tempo_docencia, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  try {
    const newTeacher = await prisma.teacher.create({
      data: {
        name,
        titulacao,
        area_atuacao,
        tempo_docencia,
        email,
      },
    });
    res.status(201).json(newTeacher);
  } catch (error) {
    console.error('Error creating teacher:', error);
    if ((error as any).code === 'P2002' && (error as any).meta?.target?.includes('email')) {
      return res.status(409).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
