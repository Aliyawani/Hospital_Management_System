// routes/patients.js
import express from 'express';
import mongoose from 'mongoose';
import { body, validationResult } from 'express-validator';
import { auth, authorize } from '../middleware/auth.js';
import Patient from '../models/Patient.js';

const router = express.Router();

/**
 * @route   GET /api/patients/assigned
 * @desc    Get patients assigned to the logged-in doctor
 * @access  Private (Doctor only)
 */
router.get('/assigned', auth, authorize('doctor'), async (req, res) => {
  try {
    const assignedPatients = await Patient.find({ assignedDoctor: req.user._id })
      .populate('diagnoses.disease')
      .sort({ createdAt: -1 });

    res.json(assignedPatients);
  } catch (err) {
    console.error('❌ Assigned Patients Error:', err.message);
    res.status(500).json({ msg: 'Server error while fetching assigned patients' });
  }
});

/**
 * @route   GET /api/patients
 * @desc    Get all patients
 * @access  Private
 */
router.get('/', auth, async (req, res) => {
  try {
    const patients = await Patient.find()
      .populate('diagnoses.disease')
      .populate('treatment.prescribedBy', 'username role')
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
    body('name').notEmpty(),
    body('age').isNumeric(),
    body('gender').notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, age, gender, diagnoses, room, status, assignedDoctor } = req.body;

    try {
      const diagnosesWithObjectIds = (diagnoses || []).map((d) => ({
        disease: new mongoose.Types.ObjectId(d.disease),
        score: d.score,
      }));

      const patient = new Patient({
        name,
        age,
        gender,
        diagnoses: diagnosesWithObjectIds,
        room,
        status,
        assignedDoctor: assignedDoctor || null,
      });

      const saved = await patient.save();
      const populated = await saved.populate('diagnoses.disease');
      res.status(201).json(populated);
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
    body('name').notEmpty(),
    body('age').isNumeric(),
    body('gender').notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, age, gender, diagnoses, room, status, assignedDoctor } = req.body;

    try {
      const diagnosesWithObjectIds = (diagnoses || []).map((d) => ({
        disease: new mongoose.Types.ObjectId(d.disease),
        score: d.score,
      }));

      const updatedPatient = await Patient.findByIdAndUpdate(
        req.params.id,
        {
          $set: {
            name,
            age,
            gender,
            diagnoses: diagnosesWithObjectIds,
            room,
            status,
            assignedDoctor: assignedDoctor || null,
          },
        },
        { new: true }
      ).populate('diagnoses.disease');

      if (!updatedPatient) return res.status(404).json({ msg: 'Patient not found' });

      res.json(updatedPatient);
    } catch (err) {
      console.error('❌ Update Patient Error:', err.message);
      res.status(500).json({ msg: 'Server error while updating patient' });
    }
  }
);

/**
 * @route   PUT /api/patients/:id/treatment
 * @desc    Submit treatment
 * @access  Private (Doctor)
 */
router.put(
  '/:id/treatment',
  [
    auth,
    authorize('doctor'),
    body('notes').notEmpty(),
    body('medicines').isArray({ min: 1 }),
    body('medicines.*.name').notEmpty(),
    body('medicines.*.dosage').notEmpty(),
    body('medicines.*.frequency').notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { notes, medicines } = req.body;

    try {
      const patient = await Patient.findById(req.params.id);
      if (!patient) return res.status(404).json({ msg: 'Patient not found' });

      patient.treatment = {
        notes,
        medicines,
        prescribedBy: req.user._id,
        prescribedAt: new Date(),
      };

      patient.updatedAt = new Date();
      await patient.save();

      const updated = await patient.populate('treatment.prescribedBy', 'username role');
      res.json(updated);
    } catch (err) {
      console.error('❌ Treatment Error:', err.message);
      res.status(500).json({ msg: 'Server error while submitting treatment' });
    }
  }
);

/**
 * @route   PUT /api/patients/:id/vitals
 * @desc    Nurse records vitals
 * @access  Private (Nurse)
 */
router.put(
  '/:id/vitals',
  [
    auth,
    authorize('nurse'),
    body('temperature').isNumeric(),
    body('pulse').isNumeric(),
    body('bloodPressure').notEmpty(),
    body('respiratoryRate').isNumeric(),
    body('oxygenSaturation').isNumeric(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const patient = await Patient.findById(req.params.id);
      if (!patient) return res.status(404).json({ msg: 'Patient not found' });

      patient.vitals.push({
        ...req.body,
        recordedBy: req.user._id,
        recordedAt: new Date(),
      });

      await patient.save();
      res.json({ msg: 'Vitals recorded successfully' });
    } catch (err) {
      console.error('❌ Record Vitals Error:', err.message);
      res.status(500).json({ msg: 'Server error while recording vitals' });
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
    if (!patient) return res.status(404).json({ msg: 'Patient not found' });

    await patient.deleteOne();
    res.json({ msg: 'Patient removed successfully' });
  } catch (err) {
    console.error('❌ Delete Error:', err.message);
    res.status(500).json({ msg: 'Server error while deleting patient' });
  }
});

/**
 * @route   PUT /api/patients/:id/snooze
 * @desc    Snooze patient warnings for 24h
 * @access  Private (Admin, Doctor)
 */
router.put('/:id/snooze', auth, authorize('admin', 'doctor'), async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) return res.status(404).json({ msg: 'Patient not found' });

    const snoozeUntil = new Date(Date.now() + 24 * 60 * 60 * 1000);
    patient.diagnoses = patient.diagnoses.map((d) => ({
      ...d.toObject(),
      warningSnoozedUntil: snoozeUntil,
    }));

    await patient.save();
    res.json(patient);
  } catch (err) {
    console.error('❌ Snooze Error:', err.message);
    res.status(500).json({ msg: 'Server error while snoozing' });
  }
});

export default router;