/**
 * ChatWindow Component
 * Expanded chat view
 * Contains message history and input
 */

import React from 'react';
import MessageList from '../MessageList/MessageList';
import MessageInput from '../MessageInput/MessageInput';
import './ChatWindow.css';

const ChatWindow = ({ messages, isLoading, onSendMessage, onClose, userName, petName }) => {
  return (
    <div className="chat-window">
      {/* Header */}
      <div className="chat-header">
        <div className="chat-header-content">
          <h2>Vet Chatbot</h2>
          {petName && <p className="chat-header-subtitle">For {petName}</p>}
        </div>
        <button
          className="chat-close-button"
          onClick={onClose}
          title="Close chat"
          aria-label="Close"
        >
          ✕
        </button>
      </div>

      {/* Message List */}
      <MessageList messages={messages} isLoading={isLoading} />

      {/* Input */}
      <MessageInput onSendMessage={onSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default ChatWindow;
