/**
 * Conversation Schema
 * Stores chat history with context and metadata
 * 
 * Design rationale:
 * - sessionId as string for easy filtering/lookup
 * - messages as array of objects for flexibility (can add metadata per message)
 * - context object stores SDK config info for analytics/debugging
 * - metadata field on each message stores intent/step data
 */

const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ['user', 'bot'],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  // Optional: metadata for intent detection, booking state, etc.
  metadata: {
    intent: String,
    step: String,
  },
});

const conversationSchema = new mongoose.Schema(
  {
    sessionId: {
      type: String,
      required: true,
      index: true, // Index for fast lookups
      unique: true,
    },
    messages: [messageSchema],
    context: {
      userId: String,
      userName: String,
      petName: String,
      source: String, // e.g., "marketing-website"
    },
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);

module.exports = mongoose.model('Conversation', conversationSchema);
