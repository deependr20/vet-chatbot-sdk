/**
 * MongoDB connection setup
 * Handles connection pooling and error handling
 */

const mongoose = require('mongoose');
const config = require('./env');
const logger = require('../utils/logger');

const connectDatabase = async () => {
  try {
    await mongoose.connect(config.mongodb.uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    logger.info('✓ MongoDB connected successfully');
    return mongoose.connection;
  } catch (error) {
    logger.error('✗ MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

const disconnectDatabase = async () => {
  try {
    await mongoose.disconnect();
    logger.info('✓ MongoDB disconnected');
  } catch (error) {
    logger.error('✗ MongoDB disconnection failed:', error.message);
  }
};

module.exports = {
  connectDatabase,
  disconnectDatabase,
};
