// routes/nurse.js

import express from 'express';
import { verifyToken } from '../middleware/verifyToken.js';
import {
  recordVitals,
  getVitalsHistory,
  getAdmittedPatients,
} from '../controllers/nurseController.js';

const router = express.Router();

/**
 * GET /api/nurse/patients
 * Fetch all admitted patients (used in nurse dashboard)
 */
router.get('/patients', verifyToken, getAdmittedPatients);

/**
 * POST /api/nurse/vitals/:patientId
 * Add a new vital record for a patient
 */
router.post('/vitals/:patientId', verifyToken, recordVitals);

/**
 * GET /api/nurse/vitals/:patientId
 * (Optional) Get vitals history for a patient
 */
router.get('/vitals/:patientId', verifyToken, getVitalsHistory);

export default router;
