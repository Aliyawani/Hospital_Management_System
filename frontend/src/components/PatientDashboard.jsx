import React, { useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import { patients } from "../services/api";
import { Search, Users } from "lucide-react";

// ✅ Custom DataTable styles
const customStyles = {
  rows: { style: { minHeight: "60px" } },
  headCells: {
    style: {
      backgroundColor: "#f1f3f5",
      color: "#495057",
      fontWeight: "bold",
      fontSize: "14px",
    },
  },
  cells: { style: { fontSize: "14px" } },
};

const PatientDashboard = () => {
  const [allPatients, setAllPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPatients = async () => {
      setLoading(true);
      try {
        const data = await patients.getAll();
        setAllPatients(data);
        setFilteredPatients(data);
      } catch (err) {
        console.error("❌ Error fetching patients:", err);
        setError("Failed to load patient data. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchPatients();
  }, []);

  useEffect(() => {
    const term = searchTerm.toLowerCase();
    const filtered = allPatients.filter((p) =>
      p.name?.toLowerCase().includes(term)
    );
    setFilteredPatients(filtered);
  }, [searchTerm, allPatients]);

  const total = allPatients.length;
  const admitted = allPatients.filter((p) => p.status === "admitted").length;
  const waiting = allPatients.filter((p) => p.status === "waiting").length;

  const columns = [
    {
      name: "#",
      cell: (_, index) => index + 1,
      width: "60px",
    },
    {
      name: "Patient",
      selector: (row) => row.name || "N/A",
      sortable: true,
    },
    {
      name: "Age",
      selector: (row) => row.age || "N/A",
      sortable: true,
    },
    {
      name: "Gender",
      selector: (row) => row.gender || "N/A",
    },
    {
      name: "Diseases",
      cell: (row) =>
        Array.isArray(row.diagnoses) && row.diagnoses.length > 0 ? (
          row.diagnoses.map((d, i) => (
            <span
              key={i}
              className="badge bg-info text-dark me-1 mb-1"
              title={`Score: ${d.score}`}
            >
              {d?.disease?.name || "Unknown"}
            </span>
          ))
        ) : (
          <span className="badge bg-secondary">No Diseases</span>
        ),
    },
    {
      name: "Status",
      selector: (row) => row.status || "N/A",
      sortable: true,
      cell: (row) => (
        <span
          className={`badge rounded-pill px-3 py-2 fw-semibold ${
            row.status === "admitted"
              ? "bg-success text-light"
              : row.status === "waiting"
              ? "bg-warning text-dark"
              : "bg-secondary"
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      name: "Treatment",
      cell: (row) => {
        if (!row.treatment || !row.treatment.notes) {
          return <span className="text-muted">No Treatment</span>;
        }

        return (
          <div>
            <div className="fw-semibold">{row.treatment.notes}</div>
            <small className="text-muted">
              by {row.treatment.prescribedBy?.username || "Unknown"} on{" "}
              {new Date(row.treatment.prescribedAt).toLocaleDateString()}
            </small>
            <ul className="mb-0 mt-1">
              {row.treatment.medicines?.map((med, idx) => (
                <li key={idx}>
                  {med.name} - {med.dosage} - {med.frequency}
                </li>
              ))}
            </ul>
          </div>
        );
      },
    },
  ];

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 bg-white">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger shadow-sm" role="alert">
          <strong>Error:</strong> {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-5 px-lg-5 bg-white min-vh-100">
      <div className="row justify-content-center">
        <div className="col-xl-10">
          {/* 🧾 Header */}
          <div
            className="card shadow-lg border-0 text-white mb-4"
            style={{ backgroundColor: "#007bff", borderRadius: "1.5rem" }}
          >
            <div className="card-body d-flex justify-content-between align-items-center p-4">
              <div>
                <h2 className="fw-bold mb-1 text-white">Patient Dashboard</h2>
                <p className="mb-0 text-white-50">
                  Overview of all patients with their health status
                </p>
              </div>
              <Users size={50} color="white" />
            </div>
          </div>

          {/* 📈 Stats */}
          <div className="row g-4 mb-4">
            <div className="col-md-4">
              <div className="card shadow-sm border-start border-4 border-primary rounded-3">
                <div className="card-body">
                  <h6 className="text-muted">Total Patients</h6>
                  <h4 className="fw-bold text-primary">{total}</h4>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm border-start border-4 border-success rounded-3">
                <div className="card-body">
                  <h6 className="text-muted">Admitted</h6>
                  <h4 className="fw-bold text-success">{admitted}</h4>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm border-start border-4 border-warning rounded-3">
                <div className="card-body">
                  <h6 className="text-muted">Waiting</h6>
                  <h4 className="fw-bold text-warning">{waiting}</h4>
                </div>
              </div>
            </div>
          </div>

          {/* 🔍 Search + Table */}
          <div className="card shadow border-0 rounded-4">
            <div className="card-body p-4">
              <div className="input-group mb-4 w-50 ms-auto">
                <span className="input-group-text bg-white border-end-0">
                  <Search size={18} />
                </span>
                <input
                  type="text"
                  className="form-control border-start-0"
                  placeholder="Search by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="table-responsive">
                <DataTable
                  columns={columns}
                  data={filteredPatients}
                  pagination
                  highlightOnHover
                  responsive
                  fixedHeader
                  fixedHeaderScrollHeight="400px"
                  noDataComponent={
                    <div className="text-center text-muted py-4">
                      No patients found.
                    </div>
                  }
                  customStyles={customStyles}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
