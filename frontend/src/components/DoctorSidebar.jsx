import React from 'react';
import { Nav, Button } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';

const DoctorSidebar = ({ onLogout }) => {
  const location = useLocation();

  return (
    <div className="bg-white border-end p-3 vh-100 d-flex flex-column" style={{ width: '220px' }}>
      <div>
        <h5 className="text-primary fw-bold mb-4">👨‍⚕️ Doctor</h5>
        <Nav defaultActiveKey="/doctor/dashboard" className="flex-column">
          <Nav.Link
            as={Link}
            to="/doctor/dashboard"
            active={location.pathname === '/doctor/dashboard'}
            className="d-flex align-items-center gap-2"
          >
            <i className="bi bi-house-door-fill"></i> Dashboard
          </Nav.Link>
        </Nav>
      </div>

      <div className="mt-auto">
        <Button variant="outline-danger" className="w-100" onClick={onLogout}>
          <i className="bi bi-box-arrow-right me-2"></i> Logout
        </Button>
      </div>
    </div>
  );
};

export default DoctorSidebar;
