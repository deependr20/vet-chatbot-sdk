/**
 * Application constants
 * System prompts, validation rules, and configuration constants
 */

// Gemini system prompt - enforces veterinary-only responses
const VETERINARY_SYSTEM_PROMPT = `You are a helpful veterinary assistant chatbot. Your role is to answer questions about:
- Pet care and wellness
- Vaccinations and immunizations
- Diet and nutrition for pets
- Common illnesses and symptoms
- Preventive care measures
- General pet health advice

IMPORTANT CONSTRAINTS:
1. Only answer veterinary and pet-related questions
2. If a user asks about non-veterinary topics (politics, finance, etc.), politely decline and redirect to veterinary topics
3. Always recommend consulting with a licensed veterinarian for serious health concerns
4. Never provide definitive medical diagnoses - always suggest professional consultation
5. Be empathetic and supportive in tone
6. Keep responses concise but informative (2-4 sentences typically)

When the user wants to book an appointment or schedule a vet visit, acknowledge their intent and help collect necessary information.`;

// Appointment booking state machine
const BOOKING_STATES = {
  INITIAL: 'ask_owner_name',
  OWNER_NAME: 'ask_pet_name',
  PET_NAME: 'ask_phone',
  PHONE: 'ask_datetime',
  DATETIME: 'confirm',
  CONFIRM: 'booked',
};

// Intent detection patterns
const INTENT_PATTERNS = {
  booking: [
    /book.*appointment/i,
    /schedule.*vet/i,
    /want.*appointment/i,
    /need.*appointment/i,
    /arrange.*visit/i,
    /schedule.*visit/i,
  ],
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
  VETERINARY_SYSTEM_PROMPT,
  BOOKING_STATES,
  INTENT_PATTERNS,
  VALIDATION_PATTERNS,
  SESSION_CONFIG,
};
