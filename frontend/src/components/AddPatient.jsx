// AddPatient.jsx
import React, { useState, useEffect } from "react";
import { diseases, patients } from "../services/api";
import { Plus, X } from "lucide-react";

const AddPatient = ({ user }) => {
  const [patientData, setPatientData] = useState({
    name: "",
    age: "",
    gender: "",
    diagnoses: [],
    room: "",
    status: "waiting",
  });

  const [diseaseList, setDiseaseList] = useState([]);
  const [newDiagnosis, setNewDiagnosis] = useState({ disease: "", score: "" });
  const [newDiseaseName, setNewDiseaseName] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDiseases();
  }, []);

  const fetchDiseases = async () => {
    try {
      const response = await diseases.getAll();
      setDiseaseList(response);
    } catch (error) {
      console.error("❌ Error fetching diseases:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPatientData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDiagnosisChange = (e) => {
    const { name, value } = e.target;
    setNewDiagnosis((prev) => ({ ...prev, [name]: value }));
  };

  const addDiagnosis = () => {
    const { disease, score } = newDiagnosis;
    const scoreNum = Number(score);

    if (!disease || !score || isNaN(scoreNum) || scoreNum < 1 || scoreNum > 10) {
      setError("Please enter a valid disease and score (1–10).");
      return;
    }

    setPatientData((prev) => ({
      ...prev,
      diagnoses: [...prev.diagnoses, { disease, score: scoreNum }],
    }));

    setNewDiagnosis({ disease: "", score: "" });
    setError("");
  };

  const removeDiagnosis = (index) => {
    setPatientData((prev) => ({
      ...prev,
      diagnoses: prev.diagnoses.filter((_, i) => i !== index),
    }));
  };

  const handleAddDisease = async () => {
    if (!newDiseaseName.trim()) return;

    try {
      await diseases.create({ name: newDiseaseName });
      await fetchDiseases(); // 🔁 Refresh disease list
      setNewDiseaseName("");
    } catch (err) {
      console.error("❌ Error adding disease:", err);
      setError("Failed to add disease. Make sure you're authorized.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      await patients.create(patientData);
      setSuccess(true);
      setPatientData({
        name: "",
        age: "",
        gender: "",
        diagnoses: [],
        room: "",
        status: "waiting",
      });
    } catch (err) {
      console.error("❌ Patient creation failed:", err);
      setError("Error adding patient. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10 col-xl-9">
          <div className="card shadow border-0">
            <div className="card-body">
              <h2 className="mb-4 text-primary fw-bold">Add New Patient</h2>

              {success && <div className="alert alert-success">✅ Patient added successfully!</div>}
              {error && <div className="alert alert-danger">❌ {error}</div>}

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Patient Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      value={patientData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-3">
                    <label className="form-label">Age</label>
                    <input
                      type="number"
                      name="age"
                      className="form-control"
                      value={patientData.age}
                      onChange={handleChange}
                      required
                      min="0"
                    />
                  </div>

                  <div className="col-md-3">
                    <label className="form-label">Gender</label>
                    <select
                      name="gender"
                      className="form-select"
                      value={patientData.gender}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Status</label>
                    <select
                      name="status"
                      className="form-select"
                      value={patientData.status}
                      onChange={handleChange}
                    >
                      <option value="waiting">Waiting</option>
                      <option value="admitted">Admitted</option>
                    </select>
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Room Number</label>
                    <input
                      type="text"
                      name="room"
                      className="form-control"
                      value={patientData.room}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <hr className="my-4" />
                <h5 className="text-secondary">Diagnoses</h5>

                <div className="row g-2 align-items-end mb-3">
                  <div className="col-md-6">
                    <select
                      name="disease"
                      className="form-select"
                      value={newDiagnosis.disease}
                      onChange={handleDiagnosisChange}
                    >
                      <option value="">Select Disease</option>
                      {diseaseList.map((d) => (
                        <option key={d._id} value={d._id}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-3">
                    <input
                      type="number"
                      name="score"
                      className="form-control"
                      placeholder="Score (1–10)"
                      min="1"
                      max="10"
                      value={newDiagnosis.score}
                      onChange={handleDiagnosisChange}
                    />
                  </div>

                  <div className="col-md-3 d-grid">
                    <button type="button" onClick={addDiagnosis} className="btn btn-outline-primary">
                      <Plus size={16} className="me-1" /> Add Diagnosis
                    </button>
                  </div>
                </div>

                <div className="row g-2 mb-3">
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="New disease name"
                      value={newDiseaseName}
                      onChange={(e) => setNewDiseaseName(e.target.value)}
                    />
                  </div>
                  <div className="col-md-3 d-grid">
                    <button
                      type="button"
                      className="btn btn-outline-success"
                      onClick={handleAddDisease}
                      disabled={!newDiseaseName.trim()}
                    >
                      ➕ Add New Disease
                    </button>
                  </div>
                </div>

                {patientData.diagnoses.length > 0 && (
                  <ul className="list-group mb-4">
                    {patientData.diagnoses.map((diag, index) => {
                      const disease = diseaseList.find((d) => d._id === diag.disease);
                      return (
                        <li
                          key={index}
                          className="list-group-item d-flex justify-content-between align-items-center"
                        >
                          <span>
                            {disease?.name || "Unknown"}
                            <span className="badge bg-primary ms-2">Score: {diag.score}</span>
                          </span>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => removeDiagnosis(index)}
                          >
                            <X size={16} />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}

                <div className="text-end">
                  <button type="submit" className="btn btn-success px-4" disabled={loading}>
                    {loading ? "Adding..." : "Add Patient"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddPatient;
