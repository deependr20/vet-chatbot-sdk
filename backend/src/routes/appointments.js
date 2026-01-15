/**
 * Appointment Routes
 * Defines all appointment-related endpoints
 */

const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');

// POST /api/appointments - Save an appointment
router.post('/', appointmentController.saveAppointment);

module.exports = router;
