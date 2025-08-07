// controllers/nurseController.js

import Patient from '../models/Patient.js';
import User from '../models/User.js';

// Record vitals for a patient
export const recordVitals = async (req, res) => {
  try {
    const { patientId } = req.params;
    const { temperature, pulse, bloodPressure, respiratoryRate, oxygenSaturation, nurseId } = req.body;

    const patient = await Patient.findById(patientId);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    patient.vitals.push({
      temperature,
      pulse,
      bloodPressure,
      respiratoryRate,
      oxygenSaturation,
      recordedBy: nurseId,
      recordedAt: new Date(),
    });

    await patient.save();

    res.status(200).json({ message: 'Vitals recorded successfully', patient });
  } catch (error) {
    res.status(500).json({ message: 'Error recording vitals', error });
  }
};

// (Optional) Get vitals history of a patient
export const getVitalsHistory = async (req, res) => {
  try {
    const { patientId } = req.params;

    const patient = await Patient.findById(patientId).populate('vitals.recordedBy', 'name');
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    res.status(200).json({ vitals: patient.vitals });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching vitals history', error });
  }
};

// (Optional) Get all admitted patients (for nurse dashboard)
export const getAdmittedPatients = async (req, res) => {
  try {
    const patients = await Patient.find({ status: 'admitted' })
      .populate('assignedDoctor', 'name')
      .populate('vitals.recordedBy', 'name');

    res.status(200).json(patients);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching admitted patients', error });
  }
};
