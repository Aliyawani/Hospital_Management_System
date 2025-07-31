import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

const NurseDashboard = () => {
  return (
    <Container fluid className="p-4 bg-light min-vh-100">
      <Row className="mb-4">
        <Col>
          <h2 className="fw-bold text-info-emphasis">💉 Nurse Dashboard</h2>
          <p className="text-muted fs-6">
            Welcome, <strong>Nurse</strong>. Here's your quick overview and actions.
          </p>
        </Col>
      </Row>

      <Row className="g-4">
        {/* Assigned Patients */}
        <Col md={6} lg={4}>
          <Card className="shadow-sm border-0 rounded-4 h-100">
            <Card.Body>
              <div className="d-flex align-items-center mb-3">
                <div className="bg-info-subtle text-info-emphasis p-3 rounded-3 me-3">
                  <i className="bi bi-people-fill fs-3"></i>
                </div>
                <div>
                  <h5 className="mb-0 fw-semibold">Assigned Patients</h5>
                  <small className="text-muted">Monitor vitals and care</small>
                </div>
              </div>
              <p className="text-secondary">Keep track of patients under your observation.</p>
              <Button variant="info" size="sm">View Patients</Button>
            </Card.Body>
          </Card>
        </Col>

        {/* Medication Schedule */}
        <Col md={6} lg={4}>
          <Card className="shadow-sm border-0 rounded-4 h-100">
            <Card.Body>
              <div className="d-flex align-items-center mb-3">
                <div className="bg-success-subtle text-success-emphasis p-3 rounded-3 me-3">
                  <i className="bi bi-capsule-pill fs-3"></i>
                </div>
                <div>
                  <h5 className="mb-0 fw-semibold">Medication Schedule</h5>
                  <small className="text-muted">Today's medicines</small>
                </div>
              </div>
              <p className="text-secondary">View and manage patient medication times.</p>
              <Button variant="success" size="sm">Check Schedule</Button>
            </Card.Body>
          </Card>
        </Col>

        {/* Shift Notes */}
        <Col md={6} lg={4}>
          <Card className="shadow-sm border-0 rounded-4 h-100">
            <Card.Body>
              <div className="d-flex align-items-center mb-3">
                <div className="bg-warning-subtle text-warning-emphasis p-3 rounded-3 me-3">
                  <i className="bi bi-journal-medical fs-3"></i>
                </div>
                <div>
                  <h5 className="mb-0 fw-semibold">Shift Notes</h5>
                  <small className="text-muted">Log your updates</small>
                </div>
              </div>
              <p className="text-secondary">Maintain shift records and patient observations.</p>
              <Button variant="warning" size="sm">Write Notes</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default NurseDashboard;
