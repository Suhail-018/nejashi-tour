import { PrismaClient } from '@prisma/client';

/**
 * Prisma Client Singleton
 * 
 * Purpose:
 * This file creates and exports a single instance of the Prisma Client.
 * In development, Next.js hot-reloading can cause multiple instances of the client
 * to be created, which exhausts the database connection limit. This pattern prevents that.
 * 
 * Position in Plan:
 * - Core Infrastructure: This is the bridge between the Next.js backend (Server Actions)
 *   and the PostgreSQL database.
 * 
 * Interaction:
 * - Imported by: src/actions/*.ts (Server Actions) to perform DB operations.
 * - Connects to: PostgreSQL database defined in .env via DATABASE_URL.
 */

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['query'], // Optional: Logs SQL queries to console for debugging
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
