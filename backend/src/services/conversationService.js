/**
 * Conversation Service
 * Handles all database operations related to conversations
 * 
 * Responsibility:
 * - CRUD operations for conversations
 * - Query and retrieval logic
 * - Data persistence
 * 
 * Does NOT contain:
 * - AI logic (delegated to geminiService)
 * - Appointment logic (delegated to appointmentService)
 */

const Conversation = require('../models/Conversation');

class ConversationService {
  /**
   * Get or create a conversation
   */
  async getOrCreateConversation(sessionId, context = {}) {
    let conversation = await Conversation.findOne({ sessionId });

    if (!conversation) {
      conversation = new Conversation({
        sessionId,
        messages: [],
        context,
      });
      await conversation.save();
    }

    return conversation;
  }

  /**
   * Add a message to conversation
   */
  async addMessage(sessionId, role, content, metadata = {}) {
    const conversation = await Conversation.findOne({ sessionId });

    if (!conversation) {
      throw new Error(`Conversation not found: ${sessionId}`);
    }

    conversation.messages.push({
      role,
      content,
      timestamp: new Date(),
      metadata,
    });

    await conversation.save();

    return conversation;
  }

  /**
   * Get conversation by sessionId
   */
  async getConversation(sessionId) {
    return Conversation.findOne({ sessionId });
  }

  /**
   * Get all messages in a conversation
   */
  async getConversationHistory(sessionId) {
    const conversation = await Conversation.findOne({ sessionId });
    return conversation ? conversation.messages : [];
  }

  /**
   * Delete a conversation (for cleanup/testing)
   */
  async deleteConversation(sessionId) {
    return Conversation.deleteOne({ sessionId });
  }
}

module.exports = new ConversationService();
