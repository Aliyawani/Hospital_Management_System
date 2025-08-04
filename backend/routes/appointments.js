import express from 'express';
import {
  createAppointment,
  getAllAppointments,
  getAppointmentsByDoctor,
  getAppointmentsForLoggedInDoctor,
} from '../controllers/appointmentController.js';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

// 🔒 Create new appointment (Admin only)
router.post('/', auth, authorize('admin'), createAppointment);

// 🔒 Get all appointments (Admin only)
router.get('/', auth, authorize('admin'), getAllAppointments);

// 🔒 Get appointments for the logged-in doctor
router.get('/doctor/me', auth, authorize('doctor'), async (req, res) => {
  try {
    const doctorId = req.user._id || req.user.id; // ✅ fallback-safe
    const data = await getAppointmentsForLoggedInDoctor(doctorId);
    res.json(data);
  } catch (error) {
    console.error('❌ Fetch doctor appointments error:', error.message);
    res.status(500).json({ msg: 'Server error while fetching appointments' });
  }
});

export default router;
