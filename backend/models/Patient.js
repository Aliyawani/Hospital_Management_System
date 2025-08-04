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
    timestamps: true, // ✅ adds createdAt to each diagnosis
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
      trim: true,
      enum: ['male', 'female', 'other'],
    },
    diagnoses: [diagnosisSchema], // ✅ with timestamps now
    room: {
      type: String,
      default: null,
      trim: true,
    },
    status: {
      type: String,
      enum: ['admitted', 'waiting'],
      default: 'waiting',
    },
    assignedDoctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

const Patient = mongoose.model('Patient', patientSchema);
export default Patient;
