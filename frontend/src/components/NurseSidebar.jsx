// src/components/NurseSidebar.jsx

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUserNurse, FaSignOutAlt, FaTachometerAlt } from 'react-icons/fa';

const NurseSidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="sidebar bg-light">
      <div className="sidebar-header text-center py-3 border-bottom">
        <h5 className="mb-0 text-primary"><FaUserNurse className="me-2" />Nurse Panel</h5>
      </div>

      <ul className="list-group list-group-flush">
        <li className="list-group-item">
          <Link to="/dashboard" className="text-decoration-none text-dark">
            <FaTachometerAlt className="me-2" /> Dashboard
          </Link>
        </li>

        {/* Add more items here if needed */}
        <li className="list-group-item text-danger" role="button" onClick={handleLogout}>
          <FaSignOutAlt className="me-2" /> Logout
        </li>
      </ul>
    </div>
  );
};

export default NurseSidebar;
