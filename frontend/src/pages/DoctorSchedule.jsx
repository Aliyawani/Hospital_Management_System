import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Spinner,
  Alert,
  Table,
  Form,
  Button,
} from "react-bootstrap";
import { appointments } from "../services/api";

const DoctorSchedule = ({ user }) => {
  const navigate = useNavigate();
  const [appointmentsData, setAppointmentsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDate, setFilterDate] = useState("");

  useEffect(() => {
    if (!user || user.role !== "doctor") {
      navigate("/");
      return;
    }

    const fetchAppointments = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await appointments.getByDoctor();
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

  const handleMarkCompleted = async (apptId) => {
    try {
      const appt = appointmentsData.find((a) => a._id === apptId);
      const updated = await appointments.update(apptId, {
        ...appt,
        status: "completed",
      });

      setAppointmentsData((prev) =>
        prev.map((a) => (a._id === apptId ? updated : a))
      );
    } catch (err) {
      console.error("❌ Failed to mark completed:", err);
      alert("Error marking appointment as completed");
    }
  };

  const filteredAppointments = appointmentsData
    .filter((appt) => {
      if (filterStatus !== "all" && appt.status !== filterStatus) return false;
      if (filterDate && new Date(appt.date).toISOString().split("T")[0] !== filterDate)
        return false;
      return true;
    })
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <Container className="py-4">
      <Row>
        <Col md={10} className="mx-auto">
          <Card className="shadow-sm rounded-4">
            <Card.Header as="h4">🩺 Doctor Schedule</Card.Header>
            <Card.Body>
              {/* Filters */}
              <Row className="mb-3">
                <Col md={4}>
                  <Form.Group>
                    <Form.Label>Status Filter</Form.Label>
                    <Form.Select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                    >
                      <option value="all">All</option>
                      <option value="pending">Pending</option>
                      <option value="completed">Completed</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group>
                    <Form.Label>Date Filter</Form.Label>
                    <Form.Control
                      type="date"
                      value={filterDate}
                      onChange={(e) => setFilterDate(e.target.value)}
                    />
                  </Form.Group>
                </Col>
              </Row>

              {loading && (
                <div className="text-center my-5">
                  <Spinner animation="border" />
                </div>
              )}

              {error && <Alert variant="danger">{error}</Alert>}

              {!loading && !error && filteredAppointments.length === 0 && (
                <p className="text-muted">No matching appointments found.</p>
              )}

              {!loading && !error && filteredAppointments.length > 0 && (
                <Table striped bordered hover responsive className="mt-3">
                  <thead>
                    <tr>
                      <th>Patient Name</th>
                      <th>Date & Time</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAppointments.map((appt) => (
                      <tr key={appt._id}>
                        <td>{appt.patientName || "Unknown"}</td>
                        <td>{new Date(appt.date).toLocaleString()} {appt.time}</td>
                        <td className="text-capitalize">{appt.status}</td>
                        <td>
                          {appt.status !== "completed" && (
                            <Button
                              variant="success"
                              size="sm"
                              onClick={() => handleMarkCompleted(appt._id)}
                            >
                              Mark Completed
                            </Button>
                          )}
                        </td>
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
