/**
 * MessageBubble Component
 * Individual chat message display
 * Handles both user and bot messages
 */

import React from 'react';
import './MessageBubble.css';

const MessageBubble = ({ message }) => {
  const isBot = message.role === 'bot';
  const isError = message.isError;

  return (
    <div className={`message-bubble ${isBot ? 'bot' : 'user'} ${isError ? 'error' : ''}`}>
      <div className="message-content">
        {message.content}
      </div>
      {message.timestamp && (
        <div className="message-time">
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </div>
      )}
    </div>
  );
};

export default MessageBubble;
