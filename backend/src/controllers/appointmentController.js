/**
 * Appointment Controller
 * Handles HTTP requests for appointment endpoints
 */

const appointmentService = require('../services/appointmentService');
const logger = require('../utils/logger');

/**
 * POST /appointments
 * Save appointment
 * 
 * Request body:
 * {
 *   sessionId: string,
 *   ownerName: string,
 *   petName: string,
 *   phone: string,
 *   dateTime: ISO string
 * }
 */
const saveAppointment = async (req, res) => {
  try {
    const { sessionId, ownerName, petName, phone, dateTime } = req.body;

    // Validate required fields
    if (!sessionId || !ownerName || !petName || !phone || !dateTime) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
      });
    }

    // Save appointment
    const result = await appointmentService.saveAppointment(sessionId, {
      ownerName,
      petName,
      phone,
      dateTime,
    });

    if (result.success) {
      return res.json({
        success: true,
        appointmentId: result.appointmentId,
        message: 'Appointment saved successfully',
      });
    } else {
      return res.status(400).json({
        success: false,
        error: result.error,
      });
    }
  } catch (error) {
    logger.error('Appointment save error:', error.message);

    return res.status(500).json({
      success: false,
      error: 'Failed to save appointment',
    });
  }
};

module.exports = {
  saveAppointment,
};
