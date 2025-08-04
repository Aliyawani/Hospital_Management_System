// frontend/src/components/DoctorDashboard.jsx
import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const DoctorDashboard = () => {
  const navigate = useNavigate();

  return (
    <Container fluid className="bg-light min-vh-100 p-4">
      <Card className="shadow border-0 rounded-4 p-4">
        <h2 className="fw-bold text-primary mb-1">👨‍⚕️ Doctor Dashboard</h2>
        <p className="text-muted mb-4 fs-6">
          Welcome back, <strong>Dr. Sharma</strong>. Here's your quick overview.
        </p>

        <Row className="g-4">
          <Col md={6} lg={4}>
            <Card className="h-100 border-0 shadow-sm rounded-4">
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
                <p className="text-secondary">
                  Manage, diagnose, and monitor your patient list efficiently.
                </p>
                <Button variant="primary" size="sm" onClick={() => navigate("/doctor/patients")}>
                  View Patients
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} lg={4}>
            <Card className="h-100 border-0 shadow-sm rounded-4">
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
                <p className="text-secondary">
                  Access medical notes and past diagnosis details.
                </p>
                <Button variant="warning" size="sm" onClick={() => navigate("/doctor/diagnosis")}>
                  Open History
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} lg={4}>
            <Card className="h-100 border-0 shadow-sm rounded-4">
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
                <p className="text-secondary">
                  See upcoming appointments and hospital rounds.
                </p>
                <Button variant="success" size="sm" onClick={() => navigate("/doctor/schedule")}>
                  View Calendar
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Card>
    </Container>
  );
};

export default DoctorDashboard;
