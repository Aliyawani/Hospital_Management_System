import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const LoginForm = ({ setUser }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('doctor');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Autofill username when role changes
  useEffect(() => {
    const roleUsernames = {
      admin: 'admin',
      doctor: 'doctor',
      nurse: 'nurse',
    };
    setUsername(roleUsernames[role]);
  }, [role]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await axios.post('/api/auth/login', {
        username,
        password,
        role, // ✅ This was missing before
      });

      const { token, user } = res.data;

      localStorage.setItem('token', token);
      localStorage.setItem('role', user.role);
      setUser(user);

      if (user.role === 'admin') navigate('/admin/dashboard');
      else if (user.role === 'doctor') navigate('/doctor/dashboard');
      else if (user.role === 'nurse') navigate('/nurse/dashboard');
      else navigate('/');
    } catch (err) {
      console.error('Login error:', err);
      setError('❌ Invalid username or password');
    }
  };

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="card shadow-lg border-0 p-4 rounded-4" style={{ width: '100%', maxWidth: '420px' }}>
        <div className="text-center mb-4">
          <h2 className="text-primary fw-bold">Hospital Login</h2>
          <p className="text-muted mb-0">Secure access panel</p>
        </div>

        {error && (
          <div className="alert alert-danger py-2 px-3 text-center" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="role" className="form-label fw-semibold">Select Role</label>
            <select
              id="role"
              className="form-select form-select-lg"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="admin">Admin</option>
              <option value="doctor">Doctor</option>
              <option value="nurse">Nurse</option>
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="username" className="form-label fw-semibold">Username</label>
            <input
              type="text"
              id="username"
              className="form-control form-control-lg"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              readOnly
            />
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="form-label fw-semibold">Password</label>
            <input
              type="password"
              id="password"
              className="form-control form-control-lg"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-lg w-100 shadow-sm">
            🔒 Login Securely
          </button>
        </form>

        <div className="text-center mt-4">
          <small className="text-muted">© {new Date().getFullYear()} Hospital Portal</small>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
