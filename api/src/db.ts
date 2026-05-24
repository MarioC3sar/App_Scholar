import { PrismaClient } from '@prisma/client';

// A URL de conexão.
const DATABASE_URL = "postgresql://postgres:123456@localhost:5432/scholar_db?schema=public";

// Usamos 'any' para contornar a verificação de tipo do TypeScript,
// forçando a passagem da URL para o construtor.
// Esta é uma medida de depuração para isolar o problema.
const prisma = new PrismaClient({
  datasourceUrl: DATABASE_URL,
} as any);

export default prisma;
