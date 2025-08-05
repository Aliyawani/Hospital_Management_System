import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Components
import Sidebar from './components/Sidebar';
import DoctorSidebar from './components/DoctorSidebar';
import PatientDashboard from './components/PatientDashboard';
import AddPatient from './components/AddPatient';
import LoginForm from './components/LoginForm';
import NurseDashboard from './components/NurseDashboard';

// Pages
import SettingsPage from './pages/SettingsPage';
import DoctorDashboard from './pages/DoctorDashboard';
import DoctorPatients from './pages/DoctorPatients';
import DiagnosisHistory from './pages/DiagnosisHistory';
import DoctorSchedule from './pages/DoctorSchedule';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');

  // ✅ Validate token from localStorage with backend
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedRole = localStorage.getItem('role');

    const validateToken = async () => {
      if (!storedToken || !storedRole || !['admin', 'doctor', 'nurse'].includes(storedRole)) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const res = await fetch('/api/auth/validate', {
          method: 'GET',
          headers: { Authorization: `Bearer ${storedToken}` },
        });

        if (res.ok) {
          setUser({ token: storedToken, role: storedRole });
        } else {
          localStorage.removeItem('token');
          localStorage.removeItem('role');
          setUser(null);
        }
      } catch (err) {
        console.error("❌ Token validation failed:", err);
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    validateToken();
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
    document.body.classList.toggle('bg-dark', darkMode);
    document.body.classList.toggle('text-light', darkMode);
    document.body.classList.toggle('bg-light', !darkMode);
    document.body.classList.toggle('text-dark', !darkMode);
  }, [darkMode]);

  const sharedProps = {
    user,
    setUser,
    darkMode,
    toggleDarkMode: () => setDarkMode((prev) => !prev),
  };

  const renderLayout = (SidebarComponent, routes, sidebarProps = {}) => (
    <div className="d-flex min-vh-100 w-100">
      <SidebarComponent {...sharedProps} {...sidebarProps} />
      <div className="flex-grow-1 overflow-auto p-4">
        <Routes>{routes}</Routes>
      </div>
    </div>
  );

  const getRoutesByRole = (role) => {
    switch (role) {
      case 'admin':
        return renderLayout(Sidebar, [
          <Route key="admin-dashboard" path="/admin/dashboard" element={<PatientDashboard {...sharedProps} />} />,
          <Route key="add-patient" path="/add-patient" element={<AddPatient {...sharedProps} />} />,
          <Route key="settings" path="/settings" element={<SettingsPage {...sharedProps} />} />,
          <Route key="admin-catch" path="*" element={<Navigate to="/admin/dashboard" />} />,
        ]);

      case 'doctor':
        return renderLayout(
          DoctorSidebar,
          [
            <Route key="doctor-dashboard" path="/doctor/dashboard" element={<DoctorDashboard {...sharedProps} />} />,
            <Route key="doctor-patients" path="/doctor/patients" element={<DoctorPatients {...sharedProps} />} />,
            <Route key="doctor-diagnosis" path="/doctor/diagnosis" element={<DiagnosisHistory {...sharedProps} />} />,
            <Route key="doctor-schedule" path="/doctor/schedule" element={<DoctorSchedule {...sharedProps} />} />,
            <Route key="doctor-catch" path="*" element={<Navigate to="/doctor/dashboard" />} />,
          ],
          { onLogout: () => setUser(null) }
        );

      case 'nurse':
        return renderLayout(Sidebar, [
          <Route key="nurse-dashboard" path="/nurse/dashboard" element={<NurseDashboard {...sharedProps} />} />,
          <Route key="nurse-catch" path="*" element={<Navigate to="/nurse/dashboard" />} />,
        ]);

      default:
        return (
          <Routes>
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        );
    }
  };

  return (
    <Router>
      {loading ? (
        <div className="d-flex align-items-center justify-content-center min-vh-100">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : user ? (
        getRoutesByRole(user.role)
      ) : (
        <Routes>
          <Route path="/login" element={<LoginForm setUser={setUser} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </Router>
  );
}

export default App;
