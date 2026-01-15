/**
 * Express Application Entry Point
 * 
 * Sets up:
 * - Middleware (CORS, JSON parsing)
 * - Database connection
 * - Routes
 * - Error handling
 * - Server startup
 */

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const config = require('./config/env');
const { connectDatabase } = require('./config/database');
const { initializeGemini } = require('./config/gemini');
const errorHandler = require('./middleware/errorHandler');
const logger = require('./utils/logger');

// Import routes
const chatRoutes = require('./routes/chat');
const appointmentRoutes = require('./routes/appointments');

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));

// Request logging
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/chat', chatRoutes);
app.use('/api/appointments', appointmentRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
  });
});

// Error handler (must be last)
app.use(errorHandler);

// Startup function
const startServer = async () => {
  try {
    // Initialize database
    await connectDatabase();

    // Initialize Gemini
    initializeGemini();

    // Start server
    const PORT = config.server.port;
    app.listen(PORT, () => {
      logger.info(`✓ Server running on http://localhost:${PORT}`);
      logger.info(`✓ Environment: ${config.server.env}`);
    });
  } catch (error) {
    logger.error('✗ Server startup failed:', error.message);
    process.exit(1);
  }
};

// Start server
startServer();

module.exports = app;
