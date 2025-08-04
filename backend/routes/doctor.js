// backend/routes/doctor.js

import express from 'express';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

/**
 * @route   GET /api/doctor/schedule
 * @desc    Get logged-in doctor's schedule
 * @access  Private (doctor only)
 */
router.get('/schedule', auth, authorize('doctor'), async (req, res) => {
  try {
    // Dummy schedule – replace with real DB logic later
    const dummySchedule = [
      { day: 'Monday', time: '10:00 AM - 1:00 PM' },
      { day: 'Wednesday', time: '2:00 PM - 5:00 PM' },
      { day: 'Friday', time: '11:00 AM - 2:00 PM' },
    ];

    res.status(200).json({
      doctorId: req.user.id,
      schedule: dummySchedule,
    });
  } catch (err) {
    console.error('❌ Error fetching doctor schedule:', err.message);
    res.status(500).json({ message: 'Server Error' });
  }
});

export default router;
