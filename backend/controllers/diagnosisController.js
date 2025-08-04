// backend/controllers/diagnosisController.js

import Patient from '../models/Patient.js';

/**
 * @desc   Get diagnosis history for the logged-in doctor
 * @route  GET /api/diagnosis/history
 * @access Private (Doctor only)
 */
export const getDiagnosisHistory = async (req, res) => {
  try {
    const doctorId = req.user.id;

    // 🔍 Find all patients assigned to this doctor
    const patients = await Patient.find({ assignedDoctor: doctorId })
      .populate('diagnoses.disease', 'name') // Only populate disease name
      .select('name diagnoses'); // Return only patient name and diagnoses

    const history = [];

    patients.forEach((patient) => {
      patient.diagnoses.forEach((diag) => {
        history.push({
          patientName: patient.name,
          diagnosis: diag.disease?.name || 'Unknown Disease',
          score: diag.score,
          warningSnoozedUntil: diag.warningSnoozedUntil,
          date: patient.updatedAt, // when patient data was last updated
        });
      });
    });

    res.status(200).json(history);
  } catch (error) {
    console.error('❌ Error fetching diagnosis history:', error.message);
    res.status(500).json({ msg: 'Server error while fetching diagnosis history' });
  }
};
