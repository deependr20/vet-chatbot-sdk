/**
 * Chat Controller
 * Handles HTTP requests for chat endpoints
 * 
 * Responsibility:
 * - Validate incoming requests
 * - Call chatService
 * - Format and return responses
 * 
 * Key principle: Controllers should be thin
 * No business logic, just request/response handling
 */

const chatService = require('../services/chatService');
const logger = require('../utils/logger');

/**
 * POST /chat
 * Main chat endpoint
 * 
 * Request body:
 * {
 *   sessionId: string,
 *   message: string,
 *   context?: { userId, userName, petName, source }
 * }
 */
const sendMessage = async (req, res) => {
  try {
    const { sessionId, message, context = {} } = req.body;

    // Validate required fields
    if (!sessionId || !message) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: sessionId, message',
      });
    }

    if (message.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Message cannot be empty',
      });
    }

    // Process message through chat service
    const result = await chatService.processMessage(sessionId, message, context);

    return res.json({
      success: true,
      reply: result.reply,
      metadata: result.metadata,
      sessionId: result.sessionId,
    });
  } catch (error) {
    logger.error('Chat endpoint error:', error.message);

    return res.status(500).json({
      success: false,
      error: 'Failed to process message. Please try again.',
    });
  }
};

module.exports = {
  sendMessage,
};
