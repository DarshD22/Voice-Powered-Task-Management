import { PrismaClient } from '@prisma/client';
import config from '../config/index.js';

// Create Prisma Client instance
const prisma = new PrismaClient({
  log: config.isDevelopment() ? ['query', 'error', 'warn'] : ['error'],
});

/**
 * Test database connection
 */
export const testConnection = async () => {
  try {
    await prisma.$connect();
    const result = await prisma.$queryRaw`SELECT NOW() as now, current_database() as database`;
    return {
      success: true,
      timestamp: result[0].now,
      database: result[0].database,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
};

/**
 * Close database connection
 */
export const closeDatabase = async () => {
  await prisma.$disconnect();
  console.log('Database connection closed');
};

// Log connection on startup
if (config.isDevelopment()) {
  prisma.$connect().then(() => {
    console.log('   ✓ Prisma Client connected');
  });
}

export default prisma;

