import dotenv from 'dotenv';
dotenv.config(); // Carrega as variáveis do .env

import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth';
import gradeRoutes from './routes/grades';
import studentRoutes from './routes/students';
import teacherRoutes from './routes/teachers';
import subjectRoutes from './routes/subjects';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/grades', gradeRoutes);
app.use('/students', studentRoutes);
app.use('/teachers', teacherRoutes);
app.use('/subjects', subjectRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'API is running' });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
