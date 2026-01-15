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
    genAI = new GoogleGenerativeAI(config.gemini.apiKey);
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
