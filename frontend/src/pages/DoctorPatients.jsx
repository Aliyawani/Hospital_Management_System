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
  Modal,
  Button,
  Form,
} from 'react-bootstrap';

const DoctorPatients = () => {
  const [patientList, setPatientList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [treatmentNotes, setTreatmentNotes] = useState('');
  const [medicines, setMedicines] = useState([{ name: '', dosage: '', frequency: '' }]);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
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

  const handleView = (patient) => {
    setSelectedPatient(patient);
    setShowModal(true);
    setTreatmentNotes(patient?.treatment?.notes || '');
    setMedicines(
      patient?.treatment?.medicines?.length > 0
        ? patient.treatment.medicines
        : [{ name: '', dosage: '', frequency: '' }]
    );
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedPatient(null);
    setTreatmentNotes('');
    setMedicines([{ name: '', dosage: '', frequency: '' }]);
  };

  const handleMedicineChange = (index, field, value) => {
    const newMeds = [...medicines];
    newMeds[index][field] = value;
    setMedicines(newMeds);
  };

  const addMedicineRow = () => {
    setMedicines([...medicines, { name: '', dosage: '', frequency: '' }]);
  };

  const handleSubmitTreatment = async () => {
    if (!treatmentNotes.trim()) {
      alert('Please enter treatment notes.');
      return;
    }

    if (
      medicines.length === 0 ||
      medicines.some((m) => !m.name || !m.dosage || !m.frequency)
    ) {
      alert('Please complete all medicine fields.');
      return;
    }

    try {
      const updated = await patients.assignTreatment(selectedPatient._id, {
        notes: treatmentNotes,
        medicines,
      });

      setPatientList((prev) =>
        prev.map((p) => (p._id === updated._id ? updated : p))
      );
      handleClose();
    } catch (err) {
      console.error('❌ Treatment submission error:', err);
      alert('❌ Failed to update treatment.');
    }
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
                          <th>Action</th>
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
                            <td>
                              <Button
                                variant="outline-primary"
                                size="sm"
                                onClick={() => handleView(p)}
                              >
                                View
                              </Button>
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

      {/* Patient Details Modal */}
      <Modal show={showModal} onHide={handleClose} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Patient Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedPatient && (
            <>
              <p><strong>Name:</strong> {selectedPatient.name}</p>
              <p><strong>Age:</strong> {selectedPatient.age}</p>
              <p><strong>Gender:</strong> {selectedPatient.gender}</p>
              <p><strong>Status:</strong> {selectedPatient.status}</p>
              <p><strong>Room:</strong> {selectedPatient.room || 'N/A'}</p>

              <hr />
              <h6 className="fw-bold mb-2">Diagnoses:</h6>
              {selectedPatient.diagnoses?.length > 0 ? (
                <ul className="list-group mb-3">
                  {selectedPatient.diagnoses.map((d, i) => (
                    <li key={i} className="list-group-item d-flex justify-content-between align-items-center">
                      {d?.disease?.name || 'Unknown'}
                      <span className="badge bg-info text-dark">Score: {d.score}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted">No diagnoses found.</p>
              )}

              <Form.Group className="mb-3">
                <Form.Label><strong>Treatment Notes</strong></Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={treatmentNotes}
                  onChange={(e) => setTreatmentNotes(e.target.value)}
                  placeholder="Enter treatment instructions..."
                />
              </Form.Group>

              <Form.Label className="fw-bold">Medicines</Form.Label>
              {medicines.map((med, index) => (
                <Row key={index} className="mb-2">
                  <Col>
                    <Form.Control
                      type="text"
                      placeholder="Name"
                      value={med.name}
                      onChange={(e) => handleMedicineChange(index, 'name', e.target.value)}
                    />
                  </Col>
                  <Col>
                    <Form.Control
                      type="text"
                      placeholder="Dosage"
                      value={med.dosage}
                      onChange={(e) => handleMedicineChange(index, 'dosage', e.target.value)}
                    />
                  </Col>
                  <Col>
                    <Form.Control
                      type="text"
                      placeholder="Frequency"
                      value={med.frequency}
                      onChange={(e) => handleMedicineChange(index, 'frequency', e.target.value)}
                    />
                  </Col>
                </Row>
              ))}
              <Button variant="link" onClick={addMedicineRow}>
                + Add Another Medicine
              </Button>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Close</Button>
          <Button variant="success" onClick={handleSubmitTreatment}>Submit Treatment</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default DoctorPatients;
