import express from 'express';
import { body, validationResult } from 'express-validator';
import { auth, authorize } from '../middleware/auth.js';
import Patient from '../models/Patient.js';

const router = express.Router();

/**
 * @route   GET /api/patients
 * @desc    Get all patients
 * @access  Private (Authenticated users)
 */
router.get('/', auth, async (req, res) => {
  try {
    const patients = await Patient.find()
      .populate('diagnoses.disease')
      .sort({ createdAt: -1 });

    res.json(patients);
  } catch (err) {
    console.error('❌ Get Patients Error:', err.message);
    res.status(500).json({ msg: 'Server error while fetching patients' });
  }
});

/**
 * @route   POST /api/patients
 * @desc    Add a new patient
 * @access  Private (Admin, Doctor, Nurse)
 */
router.post(
  '/',
  [
    auth,
    authorize('admin', 'doctor', 'nurse'),
    body('name').notEmpty().withMessage('Patient name is required'),
    body('age').isNumeric().withMessage('Age must be a number'),
    body('gender').notEmpty().withMessage('Gender is required'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, age, gender, diagnoses, room, status } = req.body;

    try {
      const newPatient = new Patient({ name, age, gender, diagnoses, room, status });
      const patient = await newPatient.save();
      res.status(201).json(patient);
    } catch (err) {
      console.error('❌ Add Patient Error:', err.message);
      res.status(500).json({ msg: 'Server error while adding patient' });
    }
  }
);

/**
 * @route   PUT /api/patients/:id
 * @desc    Update patient details
 * @access  Private (Admin, Doctor, Nurse)
 */
router.put(
  '/:id',
  [
    auth,
    authorize('admin', 'doctor', 'nurse'),
    body('name').notEmpty().withMessage('Name is required'),
    body('age').isNumeric().withMessage('Age must be a number'),
    body('gender').notEmpty().withMessage('Gender is required'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, age, gender, diagnoses, room, status } = req.body;

    try {
      const updatedPatient = await Patient.findByIdAndUpdate(
        req.params.id,
        { $set: { name, age, gender, diagnoses, room, status } },
        { new: true }
      );

      if (!updatedPatient)
        return res.status(404).json({ msg: 'Patient not found' });

      res.json(updatedPatient);
    } catch (err) {
      console.error('❌ Update Patient Error:', err.message);
      res.status(500).json({ msg: 'Server error while updating patient' });
    }
  }
);

/**
 * @route   DELETE /api/patients/:id
 * @desc    Delete a patient
 * @access  Private (Admin, Doctor)
 */
router.delete('/:id', auth, authorize('admin', 'doctor'), async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient)
      return res.status(404).json({ msg: 'Patient not found' });

    await patient.deleteOne();
    res.json({ msg: 'Patient removed successfully' });
  } catch (err) {
    console.error('❌ Delete Patient Error:', err.message);
    res.status(500).json({ msg: 'Server error while deleting patient' });
  }
});

/**
 * @route   PUT /api/patients/:id/snooze
 * @desc    Snooze patient warning for 24 hours
 * @access  Private (Admin, Doctor)
 */
router.put('/:id/snooze', auth, authorize('admin', 'doctor'), async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient)
      return res.status(404).json({ msg: 'Patient not found' });

    const snoozeUntil = new Date(Date.now() + 24 * 60 * 60 * 1000);

    patient.diagnoses = patient.diagnoses.map((diagnosis) => ({
      ...diagnosis._doc,
      warningSnoozedUntil: snoozeUntil,
    }));

    await patient.save();
    res.json(patient);
  } catch (err) {
    console.error('❌ Snooze Error:', err.message);
    res.status(500).json({ msg: 'Server error while snoozing warnings' });
  }
});

export default router;
