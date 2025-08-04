import Appointment from '../models/Appointment.js';

// ✅ Admin: Create a new appointment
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

// ✅ Admin: View all appointments with optional filters
export const getAllAppointments = async (req, res) => {
  const { date, doctor, patientName } = req.query;

  const filter = {};
  if (date) filter.date = new Date(date);
  if (doctor) filter.doctor = doctor;
  if (patientName) filter.patientName = new RegExp(patientName, 'i');

  try {
    const appointments = await Appointment.find(filter).populate('doctor', 'name email role');
    res.status(200).json(appointments);
  } catch (err) {
    console.error('❌ Error fetching appointments:', err.message);
    res.status(500).json({ error: 'Server error while fetching appointments' });
  }
};

// ✅ Doctor: View appointments for the logged-in doctor (used in /appointments/doctor/me)
export const getAppointmentsForLoggedInDoctor = async (doctorId) => {
  try {
    const appointments = await Appointment.find({ doctor: doctorId }).populate('doctor');
    return appointments;
  } catch (err) {
    console.error('❌ Error fetching appointments by doctor:', err.message);
    throw new Error('Server error while fetching appointments');
  }
};

// 🧪 Optional: GET /appointments/doctor/:id
export const getAppointmentsByDoctor = async (req, res) => {
  const { doctorId } = req.params;

  if (!doctorId) {
    return res.status(400).json({ error: 'Doctor ID is required in params' });
  }

  try {
    const appointments = await Appointment.find({ doctor: doctorId }).populate('doctor');
    if (!appointments || appointments.length === 0) {
      return res.status(404).json({ message: 'No appointments found for this doctor' });
    }
    res.status(200).json(appointments);
  } catch (err) {
    console.error('❌ Failed to fetch appointments:', err.message);
    res.status(500).json({ error: 'Server error while fetching appointments' });
  }
};
