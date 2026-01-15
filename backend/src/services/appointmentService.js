/**
 * Appointment Service
 * Manages the conversational appointment booking flow
 * 
 * Design: State-based flow machine
 * - Each step collects one piece of information
 * - State transitions based on what data is available
 * - Validation happens at save time
 * 
 * States flow:
 * ask_owner_name → ask_pet_name → ask_phone → ask_datetime → confirm → booked
 * 
 * Key principle: Flexible branching, not linear
 * (Can skip states if info already provided via config)
 */

const Appointment = require('../models/Appointment');
const { BOOKING_STATES, VALIDATION_PATTERNS } = require('../utils/constants');

class AppointmentService {
  /**
   * Initialize booking state for a session
   * Returns the first question to ask
   */
  getInitialBookingState() {
    return {
      step: BOOKING_STATES.INITIAL,
      data: {},
      question: "I'd love to help you book an appointment! What is the pet owner's name?",
    };
  }

  /**
   * Process user input and advance the booking state
   * @param {Object} bookingState - Current booking state
   * @param {string} userInput - User's response
   * @returns {Object} Updated booking state
   */
  processBookingStep(bookingState, userInput) {
    const { step, data } = bookingState;

    // Collect data based on current step
    switch (step) {
      case BOOKING_STATES.INITIAL:
        data.ownerName = userInput;
        return {
          ...bookingState,
          data,
          step: BOOKING_STATES.OWNER_NAME,
          question: `Great! And what is your pet's name?`,
        };

      case BOOKING_STATES.OWNER_NAME:
        data.petName = userInput;
        return {
          ...bookingState,
          data,
          step: BOOKING_STATES.PET_NAME,
          question: `Nice to meet you and ${userInput}! What's the best phone number to reach you?`,
        };

      case BOOKING_STATES.PET_NAME:
        if (!this._validatePhone(userInput)) {
          return {
            ...bookingState,
            question: "I couldn't validate that phone number. Could you please provide it in a format like (123) 456-7890?",
          };
        }
        data.phone = userInput;
        return {
          ...bookingState,
          data,
          step: BOOKING_STATES.PHONE,
          question:
            'Perfect! What date and time would work best for you? (Please provide in format: 2026-02-15 at 14:00)',
        };

      case BOOKING_STATES.PHONE:
        if (!this._validateDate(userInput)) {
          return {
            ...bookingState,
            question:
              "I couldn't parse that date. Please provide it in format YYYY-MM-DD HH:MM (e.g., 2026-02-15 14:00)",
          };
        }
        data.dateTime = userInput;
        return {
          ...bookingState,
          data,
          step: BOOKING_STATES.DATETIME,
          question: `Let me confirm your appointment details:\n\nOwner: ${data.ownerName}\nPet: ${data.petName}\nPhone: ${data.phone}\nDate/Time: ${userInput}\n\nDoes this look correct?`,
        };

      case BOOKING_STATES.DATETIME:
        if (userInput.toLowerCase() === 'yes' || userInput.toLowerCase() === 'confirm') {
          return {
            ...bookingState,
            step: BOOKING_STATES.CONFIRM,
            isConfirmed: true,
          };
        } else {
          return {
            ...bookingState,
            question: 'No problem, let me ask you again. What is the pet owner name?',
            step: BOOKING_STATES.INITIAL,
            data: {},
          };
        }

      default:
        return bookingState;
    }
  }

  /**
   * Save appointment to database
   */
  async saveAppointment(sessionId, bookingData) {
    try {
      // Final validation before save
      if (!bookingData.ownerName || !bookingData.petName || !bookingData.phone) {
        throw new Error('Missing required appointment fields');
      }

      // Convert dateTime string to Date object
      const dateTime = new Date(bookingData.dateTime);
      if (isNaN(dateTime.getTime())) {
        throw new Error('Invalid date format');
      }

      const appointment = new Appointment({
        sessionId,
        ownerName: bookingData.ownerName,
        petName: bookingData.petName,
        phone: bookingData.phone,
        dateTime,
        status: 'pending',
      });

      await appointment.save();
      return {
        success: true,
        appointmentId: appointment._id,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  /**
   * Validation helpers
   */
  _validatePhone(phoneString) {
    return VALIDATION_PATTERNS.phone.test(phoneString);
  }

  _validateDate(dateString) {
    // Try to parse as "YYYY-MM-DD HH:MM" format
    const datePattern = /^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2})$/;
    const match = dateString.match(datePattern);

    if (!match) return false;

    const [, year, month, day, hour, minute] = match;
    const date = new Date(year, month - 1, day, hour, minute);

    // Check if date is valid and in future
    return !isNaN(date.getTime()) && date > new Date();
  }
}

module.exports = new AppointmentService();
