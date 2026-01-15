/**
 * Appointment Schema
 * Stores booked veterinary appointments
 * 
 * Design rationale:
 * - sessionId links back to the conversation that created the appointment
 * - status field enables future management (reschedule, cancel)
 * - basic fields satisfy MVP requirements
 */

const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema(
  {
    sessionId: {
      type: String,
      required: true,
      index: true,
    },
    ownerName: {
      type: String,
      required: true,
    },
    petName: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    dateTime: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Appointment', appointmentSchema);
