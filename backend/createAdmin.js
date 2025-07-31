// backend/createAdmin.js

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './models/User.js';
import connectDB from './config/db.js';

dotenv.config();

const createAdminUser = async () => {
  try {
    await connectDB();

    const existingAdmin = await User.findOne({ username: 'admin' });

    if (existingAdmin) {
      console.log('✅ Admin user already exists');
      return;
    }

    const hashedPassword = await bcrypt.hash('admin123', 10);

    const adminUser = new User({
      username: 'admin',
      password: hashedPassword,
      role: 'admin',
    });

    await adminUser.save();

    console.log('\n✅ Admin user created successfully!');
    console.log('---------------------------');
    console.log('👤 Username: admin');
    console.log('🔐 Password: admin123');
    console.log('🛡️ Role: admin');
    console.log('---------------------------\n');
  } catch (error) {
    console.error('❌ Error creating admin user:', error.message);
  } finally {
    mongoose.connection.close();
  }
};

createAdminUser();
