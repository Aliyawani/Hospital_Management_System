// frontend/src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Components
import Sidebar from './components/Sidebar';
import DoctorSidebar from './components/DoctorSidebar';
import NurseSidebar from './components/NurseSidebar'; // ✅ NEW
import NurseDashboard from './components/NurseDashboard';
import PatientDashboard from './components/PatientDashboard';
import AddPatient from './components/AddPatient';
import LoginForm from './components/LoginForm';
import SettingsPage from './pages/SettingsPage';

function App() {
  const user = JSON.parse(localStorage.getItem('user'));
  const role = user?.role;

  return (
    <Router>
      {/* Role-based Sidebar */}
      {role === 'admin' && <Sidebar />}
      {role === 'doctor' && <DoctorSidebar />}
      {role === 'nurse' && <NurseSidebar />} {/* ✅ Added */}

      <Routes>
        {/* Public Route */}
        <Route path="/" element={<LoginForm />} />

        {/* Admin Routes */}
        {role === 'admin' && (
          <>
            <Route path="/dashboard" element={<PatientDashboard />} />
            <Route path="/add-patient" element={<AddPatient />} />
            <Route path="/settings" element={<SettingsPage />} />
          </>
        )}

        {/* Doctor Routes */}
        {role === 'doctor' && (
          <>
            <Route path="/dashboard" element={<PatientDashboard />} />
          </>
        )}

        {/* Nurse Routes */}
        {role === 'nurse' && (
          <>
            <Route path="/dashboard" element={<NurseDashboard />} />
          </>
        )}

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
