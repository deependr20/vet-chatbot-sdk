/**
 * useChat Hook
 * Custom React hook for managing chat state
 * Handles message history, loading states, and API calls
 */

import { useState, useCallback } from 'react';
import chatAPI from '../services/chatAPI';

const useChat = (sessionId, config) => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = useCallback(
    async (userMessage) => {
      if (!userMessage.trim()) return;

      setError(null);

      // Add user message to UI immediately
      const userMsg = {
        role: 'user',
        content: userMessage,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, userMsg]);

      setIsLoading(true);

      try {
        // Call backend API
        const response = await chatAPI.sendMessage(
          sessionId,
          userMessage,
          config
        );

        // Add bot response
        const botMsg = {
          role: 'bot',
          content: response.reply,
          timestamp: new Date(),
          metadata: response.metadata,
        };
        setMessages((prev) => [...prev, botMsg]);

        return response;
      } catch (err) {
        const errorMessage = err.message || 'Failed to get response';
        setError(errorMessage);

        // Add error message to chat
        setMessages((prev) => [
          ...prev,
          {
            role: 'bot',
            content: `Sorry, I encountered an error: ${errorMessage}. Please try again.`,
            timestamp: new Date(),
            isError: true,
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [sessionId, config]
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearMessages,
  };
};

export default useChat;
