// backend/routes/diagnosis.js
import express from 'express';
import { getDiagnosisHistory } from '../controllers/diagnosisController.js';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

// 🔒 Route to get diagnosis history for the logged-in doctor
router.get('/history', auth, authorize('doctor'), getDiagnosisHistory);

export default router;
