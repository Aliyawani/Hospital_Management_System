// backend/controllers/appointmentController.js
import Appointment from '../models/Appointment.js';

/**
 * @desc    Create a new appointment (Admin only)
 * @route   POST /api/appointments
 * @access  Private (Admin)
 */
export const createAppointment = async (req, res) => {
  const { patientName, doctor, date, time } = req.body;

  if (!patientName || !doctor || !date || !time) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const newAppointment = new Appointment({
      patientName,
      doctor,
      date,
      time,
    });

    const savedAppointment = await newAppointment.save();
    res.status(201).json(savedAppointment);
  } catch (err) {
    console.error('❌ Error creating appointment:', err.message);
    res.status(500).json({ error: 'Server error while creating appointment' });
  }
};

/**
 * @desc    Get all appointments (Admin only)
 * @route   GET /api/appointments
 * @access  Private (Admin)
 */
export const getAllAppointments = async (req, res) => {
  const { date, doctor, patientName } = req.query;

  const filter = {};
  if (date) filter.date = new Date(date);
  if (doctor) filter.doctor = doctor;
  if (patientName) filter.patientName = new RegExp(patientName, 'i');

  try {
    const appointments = await Appointment.find(filter)
      .populate('doctor', 'username email role');

    res.status(200).json(appointments);
  } catch (err) {
    console.error('❌ Error fetching appointments:', err.message);
    res.status(500).json({ error: 'Server error while fetching appointments' });
  }
};

/**
 * @desc    Get appointments for the logged-in doctor
 * @route   GET /api/appointments/doctor/me
 * @access  Private (Doctor)
 */
export const getAppointmentsForLoggedInDoctor = async (doctorId) => {
  try {
    const appointments = await Appointment.find({ doctor: doctorId })
      .sort({ date: 1, time: 1 })
      .populate('doctor', 'username email');

    return appointments;
  } catch (err) {
    console.error('❌ Error fetching doctor appointments:', err.message);
    throw new Error('Server error while fetching appointments');
  }
};

/**
 * @desc    Get appointments by doctor ID (Admin only)
 * @route   GET /api/appointments/doctor/:id
 * @access  Private (Admin)
 */
export const getAppointmentsByDoctor = async (req, res) => {
  const { id: doctorId } = req.params;

  if (!doctorId) {
    return res.status(400).json({ error: 'Doctor ID is required in params' });
  }

  try {
    const appointments = await Appointment.find({ doctor: doctorId })
      .sort({ date: 1, time: 1 })
      .populate('doctor', 'username email');

    if (!appointments || appointments.length === 0) {
      return res.status(404).json({ message: 'No appointments found for this doctor' });
    }

    res.status(200).json(appointments);
  } catch (err) {
    console.error('❌ Error fetching appointments by doctor ID:', err.message);
    res.status(500).json({ error: 'Server error while fetching appointments' });
  }
};
