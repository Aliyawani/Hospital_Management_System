import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// 🔐 Add token to request headers
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 🚫 Auto logout on 401 Unauthorized
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

//
// 🔐 Auth APIs
//
export const auth = {
  login: async (username, password) => {
    const res = await api.post('/auth/login', { username, password });
    const { token, role } = res.data;
    localStorage.setItem('token', token);
    return { token, role };
  },

  getUser: async () => (await api.get('/auth/me')).data,

  logout: () => {
    localStorage.removeItem('token');
  },
};

//
// 🧑‍🤝‍🧑 Patient APIs
//
export const patients = {
  getAssignedToDoctor: async () => (await api.get('/patients/assigned')).data,

  getAll: async () => {
    const token = localStorage.getItem('token');
    if (!token) throw new Error('No token found');

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const role = payload?.user?.role;

      if (role === 'doctor') {
        return (await api.get('/patients/assigned')).data;
      } else {
        return (await api.get('/patients')).data;
      }
    } catch (err) {
      console.error('❌ Failed to decode token:', err);
      return [];
    }
  },

  create: async (data) => (await api.post('/patients', data)).data,
  update: async (id, data) => (await api.put(`/patients/${id}`, data)).data,
  delete: async (id) => (await api.delete(`/patients/${id}`)).data,
  snoozeWarning: async (id) => (await api.put(`/patients/${id}/snooze`)).data,

  assignTreatment: async (id, data) =>
    (await api.put(`/patients/${id}/treatment`, data)).data,

  // ✅ NEW: Record vitals for a patient (for nurse use)
  recordVitals: async (id, vitalsData) =>
    (await api.put(`/patients/${id}/vitals`, vitalsData)).data,
};

//
// 🦠 Disease APIs
//
export const diseases = {
  getAll: async () => (await api.get('/diseases')).data,
  create: async (data) => (await api.post('/diseases', data)).data,
};

//
// 📅 Appointment APIs
//
export const appointments = {
  getByDoctor: async (doctorId) =>
    (await api.get(`/appointments/doctor/${doctorId}`)).data,

  getAll: async () => (await api.get('/appointments')).data,
  create: async (data) => (await api.post('/appointments', data)).data,
  update: async (id, data) => (await api.put(`/appointments/${id}`, data)).data,
  delete: async (id) => (await api.delete(`/appointments/${id}`)).data,
};

//
// 📈 Diagnosis History (for doctors)
//
export const diagnosis = {
  getDoctorHistory: async () => (await api.get('/diagnosis/history')).data,
};

export default api;
