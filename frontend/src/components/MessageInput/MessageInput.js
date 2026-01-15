/**
 * MessageInput Component
 * Input field and send button
 * Handles user text input and submission
 */

import React, { useState, useRef, useEffect } from 'react';
import './MessageInput.css';

const MessageInput = ({ onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');
  const inputRef = useRef(null);

  // Focus input when ready
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSend = (e) => {
    e.preventDefault();

    if (!input.trim() || isLoading) {
      return;
    }

    onSendMessage(input);
    setInput('');

    // Refocus input after sending
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleKeyPress = (e) => {
    // Send on Enter, but allow Shift+Enter for multiline
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(e);
    }
  };

  return (
    <form className="message-input-form" onSubmit={handleSend}>
      <input
        ref={inputRef}
        type="text"
        className="message-input-field"
        placeholder="Type your message..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={handleKeyPress}
        disabled={isLoading}
        autoComplete="off"
      />
      <button
        type="submit"
        className="message-send-button"
        disabled={isLoading || !input.trim()}
        title="Send message"
      >
        {isLoading ? '...' : '→'}
      </button>
    </form>
  );
};

export default MessageInput;
