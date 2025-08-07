import React, { useEffect, useState } from 'react';
import { Modal, Button, Form, Spinner, Alert } from 'react-bootstrap';
import DataTable from 'react-data-table-component';
import { patients } from '../services/api';

const NurseDashboard = () => {
  const [patientList, setPatientList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [vitals, setVitals] = useState({
    temperature: '',
    pulse: '',
    bloodPressure: '',
    respiratoryRate: '',
    oxygenSaturation: '',
  });
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Fetch patients
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const all = await patients.getAll();
        setPatientList(all.filter((p) => p.status === 'admitted'));
      } catch (error) {
        console.error('❌ Failed to fetch patients:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, []);

  // Filter patients by name
  const filteredPatients = patientList.filter((p) =>
    p.name?.toLowerCase().includes(search.toLowerCase())
  );

  // Open vitals modal
  const openVitalsModal = (patient) => {
    setSelectedPatient(patient);
    setShowModal(true);
  };

  // Submit vitals
  const handleSubmitVitals = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await patients.recordVitals(selectedPatient._id, vitals);
      setSuccessMessage(`✅ Vitals recorded for ${selectedPatient.name}`);
      setShowModal(false);
      setVitals({
        temperature: '',
        pulse: '',
        bloodPressure: '',
        respiratoryRate: '',
        oxygenSaturation: '',
      });
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('❌ Failed to record vitals:', error);
      alert('Failed to record vitals.');
    } finally {
      setSubmitting(false);
    }
  };

  const columns = [
    { name: '#', cell: (_, index) => index + 1, width: '60px' },
    { name: 'Name', selector: (row) => row.name || 'N/A', sortable: true },
    { name: 'Age', selector: (row) => row.age || 'N/A', sortable: true },
    { name: 'Gender', selector: (row) => row.gender || 'N/A' },
    { name: 'Room', selector: (row) => row.room || 'N/A' },
    {
      name: 'Vitals',
      cell: (row) => (
        <Button
          variant="outline-primary"
          size="sm"
          onClick={() => openVitalsModal(row)}
        >
          Record Vitals
        </Button>
      ),
    },
  ];

  return (
    <div className="container py-4">
      <div className="p-4 bg-light shadow rounded">
        <h2 className="fw-bold mb-3 text-primary">🧑‍⚕️ Nurse Dashboard</h2>
        <p className="text-muted mb-4">
          Monitor all <strong>admitted</strong> patients and record their vital signs in real-time.
        </p>

        {successMessage && <Alert variant="success">{successMessage}</Alert>}

        <Form.Control
          type="text"
          placeholder="🔍 Search by patient name"
          className="mb-3"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <DataTable
          title="Admitted Patients"
          columns={columns}
          data={filteredPatients}
          progressPending={loading}
          pagination
          highlightOnHover
          responsive
          striped
          noDataComponent="No admitted patients found."
          className="border rounded shadow-sm"
        />
      </div>

      {/* Modal to Record Vitals */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            Record Vitals – {selectedPatient?.name}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmitVitals}>
            <Form.Group className="mb-3">
              <Form.Label>Temperature (°C)</Form.Label>
              <Form.Control
                type="number"
                required
                min={30}
                value={vitals.temperature}
                onChange={(e) => setVitals({ ...vitals, temperature: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Pulse (bpm)</Form.Label>
              <Form.Control
                type="number"
                required
                min={30}
                value={vitals.pulse}
                onChange={(e) => setVitals({ ...vitals, pulse: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Blood Pressure (e.g., 120/80)</Form.Label>
              <Form.Control
                type="text"
                required
                value={vitals.bloodPressure}
                onChange={(e) => setVitals({ ...vitals, bloodPressure: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Respiratory Rate (breaths/min)</Form.Label>
              <Form.Control
                type="number"
                required
                value={vitals.respiratoryRate}
                onChange={(e) => setVitals({ ...vitals, respiratoryRate: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Oxygen Saturation (%)</Form.Label>
              <Form.Control
                type="number"
                required
                min={50}
                max={100}
                value={vitals.oxygenSaturation}
                onChange={(e) => setVitals({ ...vitals, oxygenSaturation: e.target.value })}
              />
            </Form.Group>

            <div className="text-end">
              <Button variant="secondary" onClick={() => setShowModal(false)} className="me-2">
                Cancel
              </Button>
              <Button type="submit" variant="primary" disabled={submitting}>
                {submitting ? <Spinner animation="border" size="sm" /> : 'Submit Vitals'}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default NurseDashboard;
