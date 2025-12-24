import { PrismaClient } from '@/generated/prisma-slide-generator';

// Create a separate Prisma client for the slide generator database
const globalForPrisma = globalThis as unknown as {
  slideGeneratorPrisma: PrismaClient | undefined;
};

export const slideGeneratorPrisma =
  globalForPrisma.slideGeneratorPrisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.slideGeneratorPrisma = slideGeneratorPrisma;
}