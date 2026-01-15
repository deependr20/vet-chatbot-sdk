/**
 * Gemini Service
 * Handles all interactions with Google Gemini API
 * 
 * Responsibility:
 * - AI API calls
 * - Prompt management
 * - Response parsing
 * 
 * Key Design:
 * - System prompt enforces veterinary-only responses
 * - Conversation history passed for context awareness
 * - Error handling with fallback messages
 */

const { getGeminiClient } = require('../config/gemini');
const { VETERINARY_SYSTEM_PROMPT } = require('../utils/constants');
const logger = require('../utils/logger');

class GeminiService {
  /**
   * Generate a response from Gemini API
   * 
   * @param {string} userMessage - The user's current message
   * @param {Array} conversationHistory - Previous messages for context
   * @param {Object} context - Pet/user context (name, petName, etc.)
   * @returns {Promise<{reply: string, error?: string}>}
   */
  async generateResponse(userMessage, conversationHistory = [], context = {}) {
    try {
      const client = getGeminiClient();
      const model = client.getGenerativeModel({ model: 'gemini-pro' });

      // Build conversation context to pass to the model
      const systemContext = this._buildSystemContext(context);
      const fullPrompt = `${VETERINARY_SYSTEM_PROMPT}\n\n${systemContext}\n\nUser: ${userMessage}`;

      const result = await model.generateContent(fullPrompt);
      const response = await result.response;
      const reply = response.text();

      return {
        reply,
        error: null,
      };
    } catch (error) {
      logger.error('Gemini API error:', error.message);

      // Graceful fallback
      return {
        reply: "I apologize, but I'm having trouble processing your request right now. Please try again in a moment.",
        error: error.message,
      };
    }
  }

  /**
   * Build system context string from user/pet info
   * This helps Gemini understand who it's talking to
   */
  _buildSystemContext(context) {
    const parts = [];

    if (context.userName) {
      parts.push(`User name: ${context.userName}`);
    }
    if (context.petName) {
      parts.push(`Pet name: ${context.petName}`);
    }

    return parts.length > 0 ? parts.join('\n') : '';
  }
}

module.exports = new GeminiService();
