/**
 * Gemini Service
 * Handles all interactions with Google Gemini API
 * 
 * Responsibility:
 * - AI API calls
 * - Response parsing
 * - Error handling
 */

const { getGeminiClient } = require('../config/gemini');
const logger = require('../utils/logger');

class GeminiService {
  /**
   * Generate a response from Gemini API for any question
   * 
   * @param {string} userMessage - The user's message
   * @param {Array} conversationHistory - Previous messages for context
   * @param {Object} context - User context
   * @returns {Promise<{reply: string, error?: string}>}
   */
  async generateResponse(userMessage, conversationHistory = [], context = {}) {
    try {
      // Mock mode - use fake responses without API key
      if (process.env.GEMINI_API_KEY === 'mock') {
        logger.info('Using mock response (no API key)');
        return this._generateMockResponse(userMessage);
      }

      const client = getGeminiClient();
      const model = client.getGenerativeModel({ model: 'gemini-1.5-flash' });

      // Send user message directly to Gemini
      const result = await model.generateContent(userMessage);
      const response = await result.response;
      const reply = response.text();

      return {
        reply,
        error: null,
      };
    } catch (error) {
      logger.error('Gemini API error:', error.message);

      // If API fails, fall back to mock in development
      if (process.env.NODE_ENV === 'development') {
        logger.info('Falling back to mock response due to API error');
        return this._generateMockResponse(userMessage);
      }

      // Graceful fallback
      return {
        reply: "Sorry, I couldn't process your request. Please try again.",
        error: error.message,
      };
    }
  }

  /**
   * Generate a mock response for development/testing
   */
  _generateMockResponse(userMessage) {
    const responses = [
      "That's an interesting question! Here's what I think about it: The topic you're asking about is quite important and has many aspects to consider.",
      "Great question! This is something many people are curious about. In general, this involves several key factors and considerations.",
      "I appreciate the question! This is a complex topic, but the main points are: it depends on various circumstances, and different approaches can work.",
      "That's a thoughtful question. The answer involves looking at it from multiple perspectives. Overall, the key takeaway is that context matters a lot.",
      "Good inquiry! This is related to several important principles. The bottom line is that there are multiple valid approaches depending on your situation.",
    ];

    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    
    return {
      reply: randomResponse,
      error: null,
      _mock: true,
    };
  }
}

module.exports = new GeminiService();
