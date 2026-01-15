/**
 * Session Manager
 * Handles sessionId generation, storage, and retrieval
 * Also manages SDK configuration from window.VetChatbotConfig
 */

const SESSION_STORAGE_KEY = 'vet-chatbot-session-id';
const CONFIG_TIMEOUT_MS = 2000; // Wait for config

class SessionManager {
  constructor() {
    this.sessionId = null;
    this.config = {};
    this._initializeSession();
    this._loadConfig();
  }

  _initializeSession() {
    // Try to get existing session from localStorage
    const storedSessionId = localStorage.getItem(SESSION_STORAGE_KEY);

    if (storedSessionId) {
      this.sessionId = storedSessionId;
    } else {
      // Generate new session ID using UUID v4
      this.sessionId = this._generateUUID();
      localStorage.setItem(SESSION_STORAGE_KEY, this.sessionId);
    }
  }

  _loadConfig() {
    // Check if window.VetChatbotConfig is available
    if (window.VetChatbotConfig) {
      this.config = window.VetChatbotConfig;
    }
  }

  getSessionId() {
    return this.sessionId;
  }

  getConfig() {
    return this.config;
  }

  _generateUUID() {
    // Simple UUID v4 implementation
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }
}

export default new SessionManager();
