// frontend/src/components/PatientDashboard.jsx
import React, { useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import { patients } from "../services/api";

const customStyles = {
  rows: {
    style: {
      minHeight: "60px",
    },
  },
  headCells: {
    style: {
      backgroundColor: "#f8f9fa",
      color: "#212529",
      fontWeight: "bold",
      fontSize: "14px",
    },
  },
  cells: {
    style: {
      fontSize: "14px",
    },
  },
};

const PatientDashboard = ({ user }) => {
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
      } catch (error) {
        console.error("Error fetching patients:", error);
        setError("Failed to load patient data. Please try again later.");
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
      name: "Status",
      selector: (row) => row.status || "N/A",
      sortable: true,
      cell: (row) => (
        <span
          className={`badge rounded-pill px-3 py-2 ${
            row.status === "admitted"
              ? "bg-success-subtle text-success fw-semibold"
              : "bg-warning-subtle text-warning fw-semibold"
          }`}
        >
          {row.status}
        </span>
      ),
    },
  ];

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          <strong>Error:</strong> {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10 col-xl-9">
          <div className="card shadow border-0">
            <div className="card-body">
              <h2 className="mb-4 text-primary fw-bold">Patient Dashboard</h2>
              <p className="text-muted mb-4">Overview of all registered patients</p>

              <div className="mb-3 d-flex justify-content-end">
                <input
                  type="text"
                  className="form-control w-50"
                  placeholder="Search by name"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <DataTable
                columns={columns}
                data={filteredPatients}
                pagination
                highlightOnHover
                responsive
                fixedHeader
                fixedHeaderScrollHeight="400px"
                noDataComponent={
                  <div className="text-center text-muted py-3">No patients found.</div>
                }
                customStyles={customStyles}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
