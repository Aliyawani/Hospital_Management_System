import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Spinner, Alert, Table } from "react-bootstrap";
import { appointments } from "../services/api";

const DoctorSchedule = ({ user }) => {
  const navigate = useNavigate();
  const [appointmentsData, setAppointmentsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user || user.role !== "doctor") {
      navigate("/");
      return;
    }

    const fetchAppointments = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await appointments.getByDoctor(); // ✅ Use user.id only
        setAppointmentsData(data);
      } catch (err) {
        console.error("Error fetching appointments:", err);
        setError("Failed to load appointments. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [user, navigate]);

  return (
    <Container className="py-4">
      <Row>
        <Col md={10} className="mx-auto">
          <Card className="shadow-sm rounded-4">
            <Card.Header as="h4">🩺 Doctor Schedule</Card.Header>
            <Card.Body>
              {loading && (
                <div className="text-center my-5">
                  <Spinner animation="border" />
                </div>
              )}

              {error && <Alert variant="danger">{error}</Alert>}

              {!loading && !error && appointmentsData.length === 0 && (
                <p className="text-muted">No appointments scheduled yet.</p>
              )}

              {!loading && !error && appointmentsData.length > 0 && (
                <Table striped bordered hover responsive>
                  <thead>
                    <tr>
                      <th>Patient Name</th>
                      <th>Date & Time</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointmentsData.map((appt) => (
                      <tr key={appt._id}>
                        <td>{appt.patient?.name || "Unknown"}</td>
                        <td>{new Date(appt.dateTime || appt.date).toLocaleString()}</td>
                        <td>{appt.status || "Pending"}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default DoctorSchedule;
