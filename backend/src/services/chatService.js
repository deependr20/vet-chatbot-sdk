/**
 * Chat Service
 * Orchestrates the chat flow - the main business logic
 * 
 * Responsibility:
 * - Detect user intent (booking vs. general question)
 * - Route to appropriate service (Gemini, Appointment)
 * - Maintain conversation state
 * - Orchestrate message flow
 * 
 * Design pattern: Uses other services, doesn't duplicate logic
 */

const conversationService = require('./conversationService');
const geminiService = require('./geminiService');
const appointmentService = require('./appointmentService');
const { INTENT_PATTERNS } = require('../utils/constants');

class ChatService {
  /**
   * Process user message and generate response
   * 
   * @param {string} sessionId - User's session ID
   * @param {string} userMessage - User's input text
   * @param {Object} context - User/pet context from SDK
   * @returns {Promise<{reply, metadata, sessionId}>}
   */
  async processMessage(sessionId, userMessage, context = {}) {
    // Get or create conversation
    const conversation = await conversationService.getOrCreateConversation(sessionId, context);

    // Store user message
    await conversationService.addMessage(sessionId, 'user', userMessage);

    // Detect intent
    const intent = this._detectIntent(userMessage);

    let reply = '';
    let metadata = { intent, step: null };

    // Route based on intent
    if (intent === 'booking') {
      // Handle appointment booking flow
      const result = await this._handleBookingFlow(sessionId, userMessage, context);
      reply = result.reply;
      metadata = result.metadata;
    } else {
      // General veterinary Q&A
      const result = await geminiService.generateResponse(
        userMessage,
        conversation.messages,
        context
      );
      reply = result.reply;
    }

    // Store bot response
    await conversationService.addMessage(sessionId, 'bot', reply, metadata);

    return {
      reply,
      metadata,
      sessionId,
    };
  }

  /**
   * Handle appointment booking flow
   * Manages state machine for collecting appointment details
   */
  async _handleBookingFlow(sessionId, userMessage, context) {
    // Try to get existing booking state from conversation metadata
    let bookingState = this._getOrInitializeBookingState(sessionId);

    // Process user input through state machine
    bookingState = appointmentService.processBookingStep(bookingState, userMessage);

    // If appointment is confirmed, save it
    if (bookingState.isConfirmed) {
      const saveResult = await appointmentService.saveAppointment(
        sessionId,
        bookingState.data
      );

      if (saveResult.success) {
        return {
          reply: `Excellent! Your appointment has been booked. We'll see you and ${bookingState.data.petName} soon! A confirmation will be sent to ${bookingState.data.phone}.`,
          metadata: {
            intent: 'booking',
            step: 'booked',
          },
        };
      } else {
        return {
          reply: `Sorry, there was an error saving your appointment. Please try again or contact us directly.`,
          metadata: {
            intent: 'booking',
            step: 'error',
          },
        };
      }
    }

    // Return current state with next question
    return {
      reply: bookingState.question,
      metadata: {
        intent: 'booking',
        step: bookingState.step,
      },
    };
  }

  /**
   * Get or initialize booking state for a session
   * In a real system, this would be stored in conversation metadata
   */
  _getOrInitializeBookingState(sessionId) {
    // For now, always start fresh
    // In production, would retrieve from conversation metadata
    return appointmentService.getInitialBookingState();
  }

  /**
   * Detect user intent from message
   */
  _detectIntent(message) {
    // Check booking patterns
    for (const pattern of INTENT_PATTERNS.booking) {
      if (pattern.test(message)) {
        return 'booking';
      }
    }

    return 'general_question';
  }
}

module.exports = new ChatService();
