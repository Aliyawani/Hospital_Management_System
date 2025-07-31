// src/pages/DoctorDashboard.jsx
import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

const DoctorDashboard = () => {
  return (
    <Container fluid className="p-4 bg-light min-vh-100">
      <Row className="mb-4">
        <Col>
          <h2 className="fw-bold text-primary">👨‍⚕️ Doctor Dashboard</h2>
          <p className="text-muted fs-6">
            Welcome back, <strong>Dr. Sharma</strong>. Here's your quick overview.
          </p>
        </Col>
      </Row>

      <Row className="g-4">
        {/* My Patients */}
        <Col md={6} lg={4}>
          <Card className="shadow-sm border-0 rounded-4 h-100">
            <Card.Body>
              <div className="d-flex align-items-center mb-3">
                <div className="bg-primary-subtle text-primary-emphasis p-3 rounded-3 me-3">
                  <i className="bi bi-person-vcard fs-3"></i>
                </div>
                <div>
                  <h5 className="fw-semibold mb-0">My Patients</h5>
                  <small className="text-muted">Assigned to your care</small>
                </div>
              </div>
              <p className="text-secondary">Manage, diagnose, and monitor your patient list.</p>
              <Button variant="primary" size="sm">View Patients</Button>
            </Card.Body>
          </Card>
        </Col>

        {/* Diagnosis History */}
        <Col md={6} lg={4}>
          <Card className="shadow-sm border-0 rounded-4 h-100">
            <Card.Body>
              <div className="d-flex align-items-center mb-3">
                <div className="bg-warning-subtle text-warning-emphasis p-3 rounded-3 me-3">
                  <i className="bi bi-clipboard-check fs-3"></i>
                </div>
                <div>
                  <h5 className="fw-semibold mb-0">Diagnosis History</h5>
                  <small className="text-muted">Track previous records</small>
                </div>
              </div>
              <p className="text-secondary">Access medical notes and past diagnosis data.</p>
              <Button variant="warning" size="sm">Open History</Button>
            </Card.Body>
          </Card>
        </Col>

        {/* My Schedule */}
        <Col md={6} lg={4}>
          <Card className="shadow-sm border-0 rounded-4 h-100">
            <Card.Body>
              <div className="d-flex align-items-center mb-3">
                <div className="bg-success-subtle text-success-emphasis p-3 rounded-3 me-3">
                  <i className="bi bi-calendar-event fs-3"></i>
                </div>
                <div>
                  <h5 className="fw-semibold mb-0">My Schedule</h5>
                  <small className="text-muted">Today’s activities</small>
                </div>
              </div>
              <p className="text-secondary">See upcoming appointments and rounds.</p>
              <Button variant="success" size="sm">View Calendar</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default DoctorDashboard;
