// deleteDoctor.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const deleteDoctor = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const result = await User.deleteOne({ username: 'doctor' });
    console.log('🗑️ Delete result:', result);
    process.exit(0);
  } catch (err) {
    console.error('❌ Delete failed:', err.message);
    process.exit(1);
  }
};

deleteDoctor();
