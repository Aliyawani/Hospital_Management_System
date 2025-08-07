// controllers/patientController.js

import Patient from '../models/Patient.js';

// 📄 GET: Fetch all patients with doctor and disease info
export const getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.find()
      .populate('assignedDoctor', 'name')
      .populate('diagnoses.disease');

    res.status(200).json(patients);
  } catch (error) {
    console.error('❌ Error fetching patients:', error);
    res.status(500).json({ message: 'Error fetching patients', error: error.message });
  }
};

// 💉 PUT: Submit or update treatment for a patient
export const submitTreatment = async (req, res) => {
  try {
    const { patientId } = req.params;
    const { notes, medicines, prescribedBy } = req.body;

    if (!notes || !medicines || !prescribedBy) {
      return res.status(400).json({ message: 'Missing treatment fields: notes, medicines, or prescribedBy' });
    }

    const updatedPatient = await Patient.findByIdAndUpdate(
      patientId,
      {
        $set: {
          treatment: {
            notes,
            medicines,
            prescribedBy,
            prescribedAt: new Date(),
          },
          status: 'admitted',
        },
      },
      { new: true }
    )
      .populate('assignedDoctor', 'name')
      .populate('diagnoses.disease');

    if (!updatedPatient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    res.status(200).json({
      message: '✅ Treatment submitted successfully',
      patient: updatedPatient,
    });
  } catch (error) {
    console.error('❌ Error submitting treatment:', error);
    res.status(500).json({ message: 'Error submitting treatment', error: error.message });
  }
};
