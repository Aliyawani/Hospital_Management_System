// src/pages/DoctorPatients.jsx
import React, { useEffect, useState } from 'react';
import { patients } from '../services/api';
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Spinner,
  Alert,
  Badge,
} from 'react-bootstrap';

const DoctorPatients = () => {
  const [patientList, setPatientList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        // ✅ Fetch only patients assigned to this doctor
        const data = await patients.getAssignedToDoctor();
        setPatientList(data);
      } catch (err) {
        setError('Failed to fetch patient data.');
      } finally {
        setLoading(false);
      }
    };
    fetchPatients();
  }, []);

  const statusColor = {
    waiting: 'secondary',
    admitted: 'primary',
    discharged: 'success',
    critical: 'danger',
    underObservation: 'warning',
  };

  return (
    <div className="bg-light min-vh-100 p-4">
      <Container fluid className="px-0">
        <Row className="mb-4">
          <Col>
            <h3 className="fw-bold text-primary">🧾 My Assigned Patients</h3>
            <p className="text-muted">List of patients under your supervision.</p>
          </Col>
        </Row>

        <Row>
          <Col>
            <Card className="shadow-sm border-0 rounded-4">
              <Card.Body>
                {loading ? (
                  <div className="text-center py-5">
                    <Spinner animation="border" variant="primary" />
                  </div>
                ) : error ? (
                  <Alert variant="danger">{error}</Alert>
                ) : patientList.length === 0 ? (
                  <Alert variant="info">No patients assigned yet.</Alert>
                ) : (
                  <div className="table-responsive">
                    <Table hover className="align-middle mb-0">
                      <thead className="table-light">
                        <tr>
                          <th>#</th>
                          <th>Name</th>
                          <th>Age</th>
                          <th>Gender</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {patientList.map((p, index) => (
                          <tr key={p._id}>
                            <td>{index + 1}</td>
                            <td className="fw-semibold">{p.name}</td>
                            <td>{p.age}</td>
                            <td>{p.gender}</td>
                            <td>
                              <Badge
                                bg={statusColor[p.status] || 'secondary'}
                                className="text-capitalize"
                              >
                                {p.status}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default DoctorPatients;
