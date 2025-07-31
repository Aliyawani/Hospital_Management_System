// createDoctor.js

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const createDoctor = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Debug log: what does Mongo return for this query?
    const existingDoctor = await User.findOne({ username: 'doctor' });
    console.log('👀 Existing doctor user:', existingDoctor);

    if (existingDoctor) {
      console.log('⚠️ Doctor already exists with username "doctor"');
      process.exit(0);
    }

    const doctor = new User({
      username: 'doctor',
      password: 'doctor123', // ✅ Auto-hashed via schema
      role: 'doctor',
    });

    await doctor.save();

    console.log('✅ Doctor user created successfully');
    console.log('\n👨‍⚕️ Login Details:');
    console.log('Username: doctor');
    console.log('Password: doctor123');
    process.exit(0);
  } catch (err) {
    console.error('❌ Failed to create doctor user:', err.message);
    process.exit(1);
  }
};

createDoctor();
