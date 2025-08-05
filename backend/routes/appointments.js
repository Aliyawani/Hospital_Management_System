// backend/routes/appointments.js
import express from 'express';
import {
  createAppointment,
  getAllAppointments,
  getAppointmentsByDoctor,
  getAppointmentsForLoggedInDoctor,
} from '../controllers/appointmentController.js';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

/**
 * @route   POST /api/appointments
 * @desc    Create a new appointment
 * @access  Private (Admin only)
 */
router.post('/', auth, authorize('admin'), createAppointment);

/**
 * @route   GET /api/appointments
 * @desc    Get all appointments
 * @access  Private (Admin only)
 */
router.get('/', auth, authorize('admin'), getAllAppointments);

/**
 * @route   GET /api/appointments/doctor/me
 * @desc    Get appointments for the logged-in doctor
 * @access  Private (Doctor only)
 */
router.get('/doctor/me', auth, authorize('doctor'), async (req, res) => {
  try {
    const doctorId = req.user._id || req.user.id; // fallback-safe
    const data = await getAppointmentsForLoggedInDoctor(doctorId);
    res.json(data);
  } catch (error) {
    console.error('❌ Fetch doctor appointments error:', error.message);
    res.status(500).json({ msg: 'Server error while fetching appointments' });
  }
});

/**
 * @route   GET /api/appointments/doctor/:id
 * @desc    Get appointments by doctor ID (Admin only)
 * @access  Private (Admin only)
 */
router.get('/doctor/:id', auth, authorize('admin'), getAppointmentsByDoctor);

export default router;
