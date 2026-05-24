import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

router.post('/', async (req, res) => {
  const { nome_disciplina, carga_horaria, professor_responsavel, curso, semestre } = req.body;

  if (!nome_disciplina) {
    return res.status(400).json({ error: 'Subject name is required' });
  }

  try {
    const newSubject = await prisma.subject.create({
      data: {
        nome_disciplina,
        carga_horaria,
        professor_responsavel,
        curso,
        semestre,
      },
    });
    res.status(201).json(newSubject);
  } catch (error) {
    console.error('Error creating subject:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
