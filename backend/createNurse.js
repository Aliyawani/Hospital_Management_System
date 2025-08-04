// backend/createNurse.js

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js'; // Adjust path if necessary

// Load environment variables from .env
dotenv.config();

const createNurse = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error('MONGO_URI not found. Please check your .env file.');
    }

    // Connect to MongoDB
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');

    // Check if nurse already exists
    const existingNurse = await User.findOne({ username: 'nurse' });
    if (existingNurse) {
      console.log('⚠️ Nurse already exists.');
      process.exit(0);
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash('nurse123', 10);

    // Create nurse user
    const nurse = new User({
      username: 'nurse',
      password: hashedPassword,
      role: 'nurse',
    });

    await nurse.save();
    console.log('✅ Nurse created: nurse / nurse123');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating nurse:', error.message);
    process.exit(1);
  }
};

createNurse();
