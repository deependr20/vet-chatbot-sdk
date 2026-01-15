/**
 * MessageList Component
 * Displays chat history
 * Auto-scrolls to latest message
 */

import React, { useEffect, useRef } from 'react';
import MessageBubble from '../MessageBubble/MessageBubble';
import './MessageList.css';

const MessageList = ({ messages, isLoading }) => {
  const containerRef = useRef(null);
  const lastMessageRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    lastMessageRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="message-list-container">
      <div className="message-list">
        {messages.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🐾</div>
            <p>Welcome to Vet Chatbot!</p>
            <p className="empty-state-subtitle">
              Ask me anything about pet care, nutrition, or book an appointment.
            </p>
          </div>
        ) : (
          messages.map((message, index) => (
            <MessageBubble key={index} message={message} />
          ))
        )}

        {isLoading && (
          <div className="loading-indicator">
            <span className="loading-dot"></span>
            <span className="loading-dot"></span>
            <span className="loading-dot"></span>
          </div>
        )}

        <div ref={lastMessageRef} />
      </div>
    </div>
  );
};

export default MessageList;
