/**
 * Chat API Service
 * Handles all HTTP communication with backend
 * Abstraction layer for API calls
 */

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class ChatAPI {
  /**
   * Send a message to the backend and get response
   */
  async sendMessage(sessionId, message, context = {}) {
    try {
      const response = await fetch(`${API_BASE_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sessionId,
          message,
          context,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Failed to send message');
      }

      return data;
    } catch (error) {
      throw new Error(`Chat API error: ${error.message}`);
    }
  }

  /**
   * Save an appointment
   */
  async saveAppointment(sessionId, appointmentData) {
    try {
      const response = await fetch(`${API_BASE_URL}/appointments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sessionId,
          ...appointmentData,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Failed to save appointment');
      }

      return data;
    } catch (error) {
      throw new Error(`Appointment API error: ${error.message}`);
    }
  }
}

const chatAPI = new ChatAPI();
export default chatAPI;
