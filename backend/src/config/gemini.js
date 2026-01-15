/**
 * Google Gemini API configuration
 * Initializes the generative AI client with proper error handling
 */

const { GoogleGenerativeAI } = require('@google/generative-ai');
const config = require('./env');
const logger = require('../utils/logger');

let genAI = null;

const initializeGemini = () => {
  try {
    // Ensure the key is available as an env var for libraries that expect it
    if (config.gemini.apiKey) {
      process.env.GOOGLE_API_KEY = config.gemini.apiKey;
    }

    // Construct client - prefer passing an options object if supported by the SDK.
    // Fall back to passing the key directly if the SDK expects a single arg.
    try {
      genAI = new GoogleGenerativeAI({ apiKey: config.gemini.apiKey, apiBaseUrl: config.gemini.baseUrl });
    } catch (innerErr) {
      genAI = new GoogleGenerativeAI(config.gemini.apiKey);
    }

    logger.info('✓ Gemini API initialized');
    return genAI;
  } catch (error) {
    logger.error('✗ Gemini initialization failed:', error.message);
    throw error;
  }
};

const getGeminiClient = () => {
  if (!genAI) {
    return initializeGemini();
  }
  return genAI;
};

module.exports = {
  initializeGemini,
  getGeminiClient,
};
