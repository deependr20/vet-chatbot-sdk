/**
 * App.js - Root React Component
 * Mounts the ChatWidget with session and config
 */

import React from 'react';
import ChatWidget from './components/ChatWidget/ChatWidget';
import sessionManager from './services/sessionManager';
import './App.css';

function App() {
  const sessionId = sessionManager.getSessionId();
  const config = sessionManager.getConfig();

  return (
    <div className="app">
      <ChatWidget sessionId={sessionId} config={config} />
    </div>
  );
}

export default App;
