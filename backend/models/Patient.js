// models/Patient.js
import mongoose from 'mongoose';

// Diagnosis sub-schema
const diagnosisSchema = new mongoose.Schema({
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
});

// Main Patient schema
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
    diagnoses: [diagnosisSchema],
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
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

// Create the Patient model
const Patient = mongoose.model('Patient', patientSchema);
export default Patient;
