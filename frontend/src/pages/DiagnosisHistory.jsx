import React, { useEffect, useState } from 'react';
import {
  Container,
  Card,
  Row,
  Col,
  Badge,
  Spinner,
  Alert,
} from 'react-bootstrap';
import api from '../services/api'; // Axios instance

const DiagnosisHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDiagnosisHistory = async () => {
      setLoading(true);
      setError('');

      try {
        const data = await api.get('/diagnosis/history');
        setHistory(data.data); // Axios returns { data: [...] }
      } catch (err) {
        console.error('❌ Error fetching diagnosis history:', err);
        setError('Failed to load diagnosis history.');
      } finally {
        setLoading(false);
      }
    };

    fetchDiagnosisHistory();
  }, []);

  return (
    <Container fluid className="p-4">
      <h3 className="fw-bold text-primary mb-4">📋 Diagnosis History</h3>

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
        </div>
      ) : error ? (
        <Alert variant="danger">{error}</Alert>
      ) : history.length === 0 ? (
        <Alert variant="info">No diagnosis history available.</Alert>
      ) : (
        <Row className="g-4">
          {history.map((entry, idx) => (
            <Col md={6} lg={4} key={idx}>
              <Card className="shadow-sm border-0 rounded-4 h-100">
                <Card.Body>
                  <div className="mb-2">
                    <h5 className="fw-semibold mb-0 text-dark">
                      {entry.patientName}
                    </h5>
                    <small className="text-muted">
                      Diagnosis Score: <strong>{entry.score}</strong>
                    </small>
                  </div>

                  <Badge bg="warning" className="text-dark mb-3 text-uppercase">
                    {entry.diagnosis}
                  </Badge>

                  {entry.warningSnoozedUntil && (
                    <div className="mb-2">
                      <small className="text-muted">
                        Snoozed until:{' '}
                        {new Date(entry.warningSnoozedUntil).toLocaleString()}
                      </small>
                    </div>
                  )}

                  <div className="text-end">
                    <small className="text-muted">
                      🗓 {new Date(entry.date).toLocaleDateString()}
                    </small>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default DiagnosisHistory;
