import api from './api'; // Axios instance

const appointments = {
  // Fetch all appointments (admin use)
  getAll: () => api.get('/appointments'),

  // ✅ Recommended: Automatically use doctor ID from token
  getByDoctor: () => api.get('/appointments/doctor/me'),

  // Create a new appointment
  create: (data) => api.post('/appointments', data),

  // Update appointment by ID
  update: (id, data) => api.put(`/appointments/${id}`, data),

  // Delete appointment by ID
  delete: (id) => api.delete(`/appointments/${id}`),
};

export default appointments;
