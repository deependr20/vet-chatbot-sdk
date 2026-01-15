/**
 * Environment variable validation and loading
 * Ensures all required variables are present before app starts
 */

require('dotenv').config();

const requiredVars = ['MONGODB_URI', 'GEMINI_API_KEY'];
const missingVars = requiredVars.filter(varName => !process.env[varName]);

if (missingVars.length > 0) {
  throw new Error(
    `Missing required environment variables: ${missingVars.join(', ')}\n` +
    `Copy .env.example to .env and fill in the values`
  );
}

module.exports = {
  mongodb: {
    uri: process.env.MONGODB_URI,
  },
  gemini: {
    apiKey: process.env.GEMINI_API_KEY,
  },
  server: {
    port: process.env.PORT || 5000,
    env: process.env.NODE_ENV || 'development',
  },
  client: {
    frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
  },
};
