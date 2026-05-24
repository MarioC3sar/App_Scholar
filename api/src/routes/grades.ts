import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Mock data for MVP
const mockGrades = [
  { id: '1', studentId: 'student1', subjectId: 'subj1', disciplina: 'Math', nota1: 8.5, nota2: 9.0, media: 8.75, situacao: 'Approved' },
  { id: '2', studentId: 'student1', subjectId: 'subj2', disciplina: 'History', nota1: 7.0, nota2: 6.5, media: 6.75, situacao: 'Approved' },
  { id: '3', studentId: 'student1', subjectId: 'subj3', disciplina: 'Science', nota1: 4.0, nota2: 5.0, media: 4.5, situacao: 'Failed' },
];

router.get('/', async (req, res) => {
  try {
    // In a real scenario, we would fetch from the database:
    // const grades = await prisma.grade.findMany();
    // For now, we return mock data.
    res.json(mockGrades);
  } catch (error) {
    console.error('Error fetching grades:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
