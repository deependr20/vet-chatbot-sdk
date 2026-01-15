/**
 * Simple logging utility
 * Provides consistent logging across the application
 */

const log = (level, message, data = '') => {
  const timestamp = new Date().toISOString();
  const logMessage = data ? `${message} ${data}` : message;
  console.log(`[${timestamp}] [${level}] ${logMessage}`);
};

module.exports = {
  info: (message, data) => log('INFO', message, data),
  error: (message, data) => log('ERROR', message, data),
  warn: (message, data) => log('WARN', message, data),
  debug: (message, data) => log('DEBUG', message, data),
};
