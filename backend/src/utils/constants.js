/**
 * Application constants
 * Validation rules and configuration constants
 */

// Appointment booking state machine
const BOOKING_STATES = {
  INITIAL: 'ask_owner_name',
  OWNER_NAME: 'ask_pet_name',
  PET_NAME: 'ask_phone',
  PHONE: 'ask_datetime',
  DATETIME: 'confirm',
  CONFIRM: 'booked',
};

// Validation patterns
const VALIDATION_PATTERNS = {
  phone: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
  date: /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/, // ISO 8601 format check
};

// Session configuration
const SESSION_CONFIG = {
  SESSION_TIMEOUT_HOURS: 24,
};

module.exports = {
  BOOKING_STATES,
  VALIDATION_PATTERNS,
  SESSION_CONFIG,
};
