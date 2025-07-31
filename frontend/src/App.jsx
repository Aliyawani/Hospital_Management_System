import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import PatientDashboard from './components/PatientDashboard';
import AddPatient from './components/AddPatient';
import LoginForm from './components/LoginForm';
import SettingsPage from './pages/SettingsPage';
import DoctorDashboard from './pages/DoctorDashboard';
import NurseDashboard from './pages/NurseDashboard';
import { auth } from './services/api';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });

  // Check if user is authenticated
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const userData = await auth.getUser();
        setUser(userData);
      } catch (error) {
        console.log('Not authenticated');
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  // Apply dark mode class to body
  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
    document.body.classList.toggle('bg-dark', darkMode);
    document.body.classList.toggle('text-light', darkMode);
    document.body.classList.toggle('bg-light', !darkMode);
    document.body.classList.toggle('text-dark', !darkMode);
  }, [darkMode]);

  if (loading) {
    return (
      <div className="d-flex align-items-center justify-content-center min-vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  const sharedProps = {
    user,
    setUser,
    darkMode,
    toggleDarkMode: () => setDarkMode((prev) => !prev),
  };

  const renderLayout = (routes) => (
    <div className="d-flex min-vh-100 w-100">
      <Sidebar {...sharedProps} />
      <div className="flex-grow-1 overflow-auto p-4">
        <Routes>{routes}</Routes>
      </div>
    </div>
  );

  const getRoutesByRole = (role) => {
    switch (role) {
      case 'admin':
        return renderLayout([
          <Route key="admin-dashboard" path="/admin/dashboard" element={<PatientDashboard {...sharedProps} />} />,
          <Route key="add-patient" path="/add-patient" element={<AddPatient {...sharedProps} />} />,
          <Route key="settings" path="/settings" element={<SettingsPage {...sharedProps} />} />,
          <Route key="redirect-admin" path="*" element={<Navigate to="/admin/dashboard" />} />,
        ]);

      case 'doctor':
        return renderLayout([
          <Route key="doctor-dashboard" path="/doctor/dashboard" element={<DoctorDashboard />} />,
          <Route key="redirect-doctor" path="*" element={<Navigate to="/doctor/dashboard" />} />,
        ]);

      case 'nurse':
        return renderLayout([
          <Route key="nurse-dashboard" path="/nurse/dashboard" element={<NurseDashboard />} />,
          <Route key="redirect-nurse" path="*" element={<Navigate to="/nurse/dashboard" />} />,
        ]);

      default:
        return <Navigate to="/login" />;
    }
  };

  return (
    <Router>
      {user ? (
        getRoutesByRole(user.role)
      ) : (
        <div className="w-100">
          <Routes>
            <Route path="/login" element={<LoginForm setUser={setUser} />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </div>
      )}
    </Router>
  );
}

export default App;
