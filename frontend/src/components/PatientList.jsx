import React from "react";
import { AlertTriangle } from "lucide-react";

const PatientList = ({ patients, onSnooze, onDelete, onMove }) => {
  const getRiskLevel = (score) => {
    if (score >= 8) return "high";
    if (score >= 5) return "medium";
    return "low";
  };

  const isWarningActive = (diagnosis) => {
    if (!diagnosis.warningSnoozedUntil) return true;
    return new Date() > new Date(diagnosis.warningSnoozedUntil);
  };

  const getRiskBadge = (risk) => {
    switch (risk) {
      case "high":
        return "badge bg-danger";
      case "medium":
        return "badge bg-warning text-dark";
      case "low":
        return "badge bg-success";
      default:
        return "badge bg-secondary";
    }
  };

  if (!patients || patients.length === 0) {
    return <div className="alert alert-info text-center my-4">No patients found.</div>;
  }

  return (
    <div className="container-fluid">
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Patient List</h5>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle mb-0">
              <thead className="table-light text-center">
                <tr>
                  <th>#</th>
                  <th>Patient</th>
                  <th>Age / Gender</th>
                  <th>Diagnoses</th>
                  <th>Status</th>
                  <th>Room</th>
                  <th>Risk Level</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {patients.map((patient, index) => (
                  <tr key={patient._id} className="text-center">
                    <td>{index + 1}</td>
                    <td className="fw-semibold text-start">{patient.name || "N/A"}</td>
                    <td>{patient.age || "?"} / {patient.gender || "?"}</td>
                    <td className="text-start">
                      {patient.diagnoses?.length > 0 ? (
                        patient.diagnoses.map((d, idx) => (
                          <div key={idx} className="d-flex align-items-center mb-1">
                            <span>{d.disease?.name || "Unknown"}</span>
                            {isWarningActive(d) && d.score >= 8 && (
                              <AlertTriangle
                                size={16}
                                className="text-danger ms-2"
                                title="Critical Diagnosis"
                              />
                            )}
                          </div>
                        ))
                      ) : (
                        <span className="text-muted">No diagnoses</span>
                      )}
                    </td>
                    <td>
                      <span
                        className={
                          patient.status === "admitted"
                            ? "badge bg-success"
                            : "badge bg-warning text-dark"
                        }
                      >
                        {patient.status || "Unknown"}
                      </span>
                    </td>
                    <td>{patient.room || "N/A"}</td>
                    <td>
                      {patient.diagnoses?.length > 0 ? (
                        patient.diagnoses.map((d, idx) => {
                          const risk = getRiskLevel(d.score);
                          return (
                            <span
                              key={idx}
                              className={`${getRiskBadge(risk)} me-1`}
                              title={`Score: ${d.score}`}
                            >
                              {d.score}
                            </span>
                          );
                        })
                      ) : (
                        <span className="badge bg-secondary">N/A</span>
                      )}
                    </td>
                    <td>
                      <div className="btn-group btn-group-sm" role="group">
                        <button
                          className="btn btn-outline-primary"
                          onClick={() => onSnooze(patient._id)}
                          title="Snooze Warnings"
                        >
                          Snooze
                        </button>
                        <button
                          className="btn btn-outline-warning"
                          onClick={() => onMove(patient._id)}
                          title="Toggle Admission"
                        >
                          {patient.status === "admitted" ? "To Waiting" : "Admit"}
                        </button>
                        <button
                          className="btn btn-outline-danger"
                          onClick={() => onDelete(patient._id)}
                          title="Delete Patient"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientList;
