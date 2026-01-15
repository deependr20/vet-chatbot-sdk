/**
 * chatbot.js - SDK Loader Script
 * 
 * This script is meant to be embedded on any website:
 * 
 * <script src="https://your-domain.com/chatbot.js"></script>
 * <script>
 *   window.VetChatbotConfig = {
 *     userId: "user_123",
 *     userName: "John Doe",
 *     petName: "Buddy",
 *     source: "marketing-website"
 *   };
 * </script>
 * 
 * Design:
 * - Loads React app in an iframe or shadow DOM
 * - Works even without config (graceful fallback)
 * - No dependencies on host website
 * - Self-initializing
 */

(function () {
  'use strict';

  // Configuration
  const SDK_CONFIG = {
    // Where the React app is hosted
    APP_URL: window.VET_CHATBOT_APP_URL || 'http://localhost:3000',
    // Container ID
    CONTAINER_ID: 'vet-chatbot-widget',
    WIDGET_CLASS: 'vet-chatbot-widget-root',
  };

  /**
   * Initialize and inject the chatbot widget
   */
  function initializeChatbot() {
    // Only initialize once
    if (document.getElementById(SDK_CONFIG.CONTAINER_ID)) {
      console.warn('VetChatbot: Widget already initialized');
      return;
    }

    // Check if config is available
    const config = window.VetChatbotConfig || {};

    // Create container
    const container = document.createElement('div');
    container.id = SDK_CONFIG.CONTAINER_ID;
    container.className = SDK_CONFIG.WIDGET_CLASS;
    document.body.appendChild(container);

    // Load React app in iframe
    const iframe = document.createElement('iframe');
    iframe.src = SDK_CONFIG.APP_URL;
    iframe.style.position = 'fixed';
    iframe.style.bottom = '0';
    iframe.style.right = '0';
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.border = 'none';
    iframe.style.zIndex = '10000';
    iframe.style.backgroundColor = 'transparent';
    iframe.style.margin = '0';
    iframe.style.padding = '0';

    container.appendChild(iframe);

    // Pass config to iframe
    iframe.onload = function () {
      try {
        iframe.contentWindow.VetChatbotConfig = config;
      } catch (error) {
        // Handle cross-origin restrictions
        console.warn('VetChatbot: Could not pass config to iframe (cross-origin)', error);
      }
    };

    console.log('VetChatbot: Widget initialized', config);
  }

  /**
   * Wait for DOM to be ready
   */
  function ready(fn) {
    if (document.readyState !== 'loading') {
      fn();
    } else {
      document.addEventListener('DOMContentLoaded', fn);
    }
  }

  // Initialize when DOM is ready
  ready(initializeChatbot);

  // Also provide a manual initialization function
  window.VetChatbotSDK = {
    init: initializeChatbot,
    version: '1.0.0',
  };
})();
