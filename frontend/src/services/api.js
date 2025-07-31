// frontend/src/services/api.js
import axios from 'axios';

// ✅ Use relative URL for proxy support
const API_BASE_URL = '/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for global error handling (optional but useful)
api.interceptors.response.use(
  (response) => response, // If status is in 2xx range, return response
  (error) => {
    // Example: Automatically logout on 401 Unauthorized
    if (error.response && error.response.status === 401) {
      // Clear token from localStorage
      localStorage.removeItem('token');
      // Redirect to login page or update app state
      // This part requires integration with your App's state management
      // For example, you could call a function passed down from App.js
      // if (typeof window.handleUnauthorized === 'function') {
      //   window.handleUnauthorized(); 
      // } else {
        // Fallback: reload the page to trigger App.js useEffect check
        window.location.reload();
      // }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const auth = {
  login: async (username, password) => {
    const response = await api.post('/auth/login', { username, password });
    const { token, role } = response.data;
    localStorage.setItem('token', token);
    return { token, role }; // Return role as per your App.js expectation
  },
  
  getUser: async () => {
    const response = await api.get('/auth/user');
    return response.data;
  },
  
  logout: () => {
    localStorage.removeItem('token');
    // Note: The calling component (e.g., Sidebar) should also update its state
    // to reflect the logout, typically by calling a prop function like setUser(null)
  }
};

// Patients API
export const patients = {
  getAll: async () => {
    const response = await api.get('/patients');
    return response.data;
  },
  
  create: async (patientData) => {
    const response = await api.post('/patients', patientData);
    return response.data;
  },
  
  update: async (id, patientData) => {
    const response = await api.put(`/patients/${id}`, patientData);
    return response.data;
  },
  
  delete: async (id) => {
    const response = await api.delete(`/patients/${id}`);
    return response.data;
  },
  
  snoozeWarning: async (id) => {
    const response = await api.put(`/patients/${id}/snooze`);
    return response.data;
  }
};

// Diseases API
export const diseases = {
  getAll: async () => {
    const response = await api.get('/diseases');
    return response.data;
  },
  
  create: async (diseaseData) => {
    const response = await api.post('/diseases', diseaseData);
    return response.data;
  }
};

// Export the base api instance if needed for direct calls
export default api;