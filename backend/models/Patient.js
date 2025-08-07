// models/Patient.js
import mongoose from 'mongoose';

const diagnosisSchema = new mongoose.Schema(
  {
    disease: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Disease',
      required: true,
    },
    score: {
      type: Number,
      required: true,
    },
    warningSnoozedUntil: {
      type: Date,
    },
  },
  {
    _id: true,
    timestamps: true,
  }
);

const treatmentSchema = new mongoose.Schema(
  {
    notes: {
      type: String,
      required: true,
      trim: true,
    },
    medicines: [
      {
        name: { type: String, required: true },
        dosage: { type: String, required: true },
        frequency: { type: String, required: true },
      },
    ],
    prescribedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    prescribedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    _id: false,
  }
);

const vitalSchema = new mongoose.Schema(
  {
    temperature: { type: Number, required: true },
    pulse: { type: Number, required: true },
    bloodPressure: { type: String, required: true }, // e.g., "120/80"
    respiratoryRate: { type: Number, required: true },
    oxygenSaturation: { type: Number, required: true },
    recordedAt: {
      type: Date,
      default: Date.now,
    },
    recordedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // Nurse who recorded
      required: true,
    },
  },
  {
    _id: true,
    timestamps: false,
  }
);

const patientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    age: {
      type: Number,
      required: true,
    },
    gender: {
      type: String,
      required: true,
      enum: ['male', 'female', 'other'],
    },
    diagnoses: [diagnosisSchema],
    room: {
      type: String,
      trim: true,
      default: null,
    },
    status: {
      type: String,
      enum: ['admitted', 'waiting'],
      default: 'waiting',
    },
    assignedDoctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    treatment: treatmentSchema,
    vitals: [vitalSchema], // ✅ New vitals field for nurse
  },
  {
    timestamps: true,
  }
);

const Patient = mongoose.model('Patient', patientSchema);
export default Patient;
