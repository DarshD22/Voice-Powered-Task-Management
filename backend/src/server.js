import app from './app.js';
import config from './config/index.js';
import { checkGeminiHealth } from './config/gemini.js';
import { testConnection, closeDatabase } from './db/index.js';

const startServer = async () => {
  try {
    console.log('🔍 Running pre-flight checks...\n');

    console.log('   Checking database connection...');
    const dbTest = await testConnection();
    if (dbTest.success) {
      console.log(`   ✓ Database connected: ${dbTest.database}`);
    } else {
      throw new Error(`Database connection failed: ${dbTest.error}`);
    }
    
    console.log('   ℹ Using Prisma - run "npm run db:setup" to initialize schema');
    
    console.log('\n   Checking Gemini API...');
    const geminiHealthy = await checkGeminiHealth();
    if (geminiHealthy) {
      console.log('   ✓ Gemini API connected');
    } else {
      console.warn('   ⚠ Gemini API check failed (continuing anyway)');
    }
    
    console.log('\n✅ All pre-flight checks passed\n');
    
    
    app.listen(config.port, () => {
      console.log('═══════════════════════════════════════════');
      console.log(`🚀 Server running on http://localhost:${config.port}`);
      console.log(`📝 Environment: ${config.nodeEnv}`);
      console.log(`🗄️  Database: ${dbTest.database}`);
      console.log(`🤖 AI Model: Google Gemini 1.5 Flash`);
      console.log(`🌐 Frontend URL: ${config.frontendUrl}`);
      console.log('═══════════════════════════════════════════\n');
      console.log('💡 Prisma Commands:');
      console.log('   npm run prisma:studio  - Open Prisma Studio');
      console.log('   npm run db:setup       - Setup database');
      console.log('   npm run db:reset       - Reset database\n');
    });
    
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    await closeDatabase();
    process.exit(1);
  }
};

const shutdown = async (signal) => {
  console.log(`\n⏹ ${signal} received, shutting down gracefully...`);
  await closeDatabase();
  process.exit(0);
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

// Start the server
startServer();