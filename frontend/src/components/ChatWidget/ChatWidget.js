/**
 * ChatWidget Component
 * Main widget - floating button when collapsed, full chat when expanded
 * Entry point for the chatbot UI
 */

import React, { useState } from 'react';
import ChatWindow from '../ChatWindow/ChatWindow';
import useChat from '../../hooks/useChat';
import './ChatWidget.css';

const ChatWidget = ({ sessionId, config }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { messages, isLoading, sendMessage } = useChat(sessionId, config);

  return (
    <div className="chat-widget">
      {/* Floating Button */}
      {!isOpen && (
        <button
          className="chat-button"
          onClick={() => setIsOpen(true)}
          title="Open chat"
          aria-label="Open Vet Chatbot"
        >
          <span className="chat-button-icon">💬</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <ChatWindow
          messages={messages}
          isLoading={isLoading}
          onSendMessage={sendMessage}
          onClose={() => setIsOpen(false)}
          userName={config.userName}
          petName={config.petName}
        />
      )}
    </div>
  );
};

export default ChatWidget;
