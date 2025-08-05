// src/components/DoctorTreatPatientModal.jsx
import React, { useState } from 'react';
import { Modal, Button, Form, Row, Col, Alert } from 'react-bootstrap';

const DoctorTreatPatientModal = ({ show, onHide, patient, onSubmit }) => {
  const [treatment, setTreatment] = useState('');
  const [medicines, setMedicines] = useState(['']);
  const [error, setError] = useState('');

  const handleMedicineChange = (index, value) => {
    const newList = [...medicines];
    newList[index] = value;
    setMedicines(newList);
  };

  const addMedicineField = () => {
    setMedicines([...medicines, '']);
  };

  const removeMedicineField = (index) => {
    const newList = medicines.filter((_, i) => i !== index);
    setMedicines(newList);
  };

  const handleSubmit = () => {
    setError('');
    if (!treatment.trim()) return setError('Treatment is required');
    const filteredMeds = medicines.filter((m) => m.trim());
    if (filteredMeds.length === 0) return setError('At least one medicine is required');

    // Send treatment + medicines to parent component
    onSubmit({
      patientId: patient._id,
      treatment,
      medicines: filteredMeds,
    });

    // Reset form
    setTreatment('');
    setMedicines(['']);
    onHide();
  };

  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>📝 Assign Treatment & Medicines</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {error && <Alert variant="danger">{error}</Alert>}

        <p>
          <strong>Patient:</strong> {patient?.name} ({patient?.age} yrs)
        </p>

        <Form>
          <Form.Group className="mb-3" controlId="treatment">
            <Form.Label>Treatment Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Describe treatment plan..."
              value={treatment}
              onChange={(e) => setTreatment(e.target.value)}
            />
          </Form.Group>

          <Form.Label className="fw-semibold">Medicines</Form.Label>
          {medicines.map((med, index) => (
            <Row key={index} className="mb-2">
              <Col xs={10}>
                <Form.Control
                  type="text"
                  placeholder={`Medicine ${index + 1}`}
                  value={med}
                  onChange={(e) => handleMedicineChange(index, e.target.value)}
                />
              </Col>
              <Col xs={2}>
                {medicines.length > 1 && (
                  <Button
                    variant="danger"
                    onClick={() => removeMedicineField(index)}
                    size="sm"
                  >
                    ✖
                  </Button>
                )}
              </Col>
            </Row>
          ))}

          <Button variant="secondary" onClick={addMedicineField} size="sm">
            ➕ Add Medicine
          </Button>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          ✅ Submit Treatment
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default DoctorTreatPatientModal;
