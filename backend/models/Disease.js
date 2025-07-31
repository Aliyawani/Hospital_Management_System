// models/Disease.js
import mongoose from 'mongoose';

const diseaseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String
  }
});

const Disease = mongoose.model('Disease', diseaseSchema);
export default Disease;
