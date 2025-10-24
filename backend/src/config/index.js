import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const config = {
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  
  database: {
    url: process.env.DATABASE_URL,
  },
  
  gemini: {
    apiKey: process.env.GEMINI_API_KEY,
  },
  
  upload: {
    maxFileSizeMB: parseInt(process.env.MAX_FILE_SIZE_MB || '10', 10),
  },
  
  isDevelopment() {
    return this.nodeEnv === 'development';
  },
  
  isProduction() {
    return this.nodeEnv === 'production';
  },
};

const validateConfig = () => {
  const required = ['gemini.apiKey'];
  
  if (!config.database.url) {
    console.error('❌ Missing database configuration: DATABASE_URL');
    process.exit(1);
  }
  
  const missing = [];
  
  for (const key of required) {
    const keys = key.split('.');
    let value = config;
    
    for (const k of keys) {
      value = value[k];
      if (value === undefined || value === null || value === '') {
        missing.push(key);
        break;
      }
    }
  }
  
  if (missing.length > 0) {
    console.error('❌ Missing required configuration:');
    missing.forEach(key => console.error(`   - ${key}`));
    console.error('\nPlease check your .env file.');
    process.exit(1);
  }
};

if (process.env.NODE_ENV !== 'test') {
  validateConfig();
}

export default config;