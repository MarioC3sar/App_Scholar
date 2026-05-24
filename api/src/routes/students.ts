import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

router.post('/', async (req, res) => {
  const { name, matricula, curso, email, telefone, cep, logradouro, numero, Bairro, cidade, estado } = req.body;

  if (!name || !matricula || !curso || !email) {
    return res.status(400).json({ error: 'Required fields are missing' });
  }

  try {
    const newStudent = await prisma.student.create({
      data: {
        name,
        matricula,
        curso,
        email,
        telefone,
        cep,
        logradouro,
        numero,
        Bairro,
        cidade,
        estado,
      },
    });
    res.status(201).json(newStudent);
  } catch (error) {
    console.error('Error creating student:', error);
    // Check for unique constraint violation
    if ((error as any).code === 'P2002' && (error as any).meta?.target?.includes('email')) {
      return res.status(409).json({ error: 'Email already exists' });
    }
    if ((error as any).code === 'P2002' && (error as any).meta?.target?.includes('matricula')) {
      return res.status(409).json({ error: 'Matricula already exists' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
