// src/components/NurseDashboard.jsx

import React, { useEffect, useState } from 'react';
import { patients } from '../services/api';
import DataTable from 'react-data-table-component';

const NurseDashboard = () => {
  const [patientList, setPatientList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await patients.getAll();
        const data = Array.isArray(response) ? response : [];
        setPatientList(data);
      } catch (error) {
        console.error("❌ Failed to fetch patients:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, []);

  const filteredPatients = patientList.filter((p) =>
    p.name?.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { name: '#', cell: (_, index) => index + 1, width: "60px" },
    { name: 'Name', selector: (row) => row.name || 'N/A', sortable: true },
    { name: 'Age', selector: (row) => row.age || 'N/A', sortable: true },
    { name: 'Gender', selector: (row) => row.gender || 'N/A' },
    { name: 'Status', selector: (row) => row.status || 'N/A' },
  ];

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-3 text-primary">🧑‍⚕️ Nurse Dashboard</h2>
      <p className="text-muted mb-4">Monitor all admitted patients and their current statuses.</p>

      <input
        type="text"
        placeholder="Search by patient name"
        className="form-control mb-3"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <DataTable
        title="Patient List"
        columns={columns}
        data={filteredPatients}
        progressPending={loading}
        pagination
        highlightOnHover
        responsive
        noDataComponent="No patients found."
      />
    </div>
  );
};

export default NurseDashboard;
