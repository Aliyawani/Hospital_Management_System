import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

/**
 * @route   POST /api/auth/login
 * @desc    Authenticate user with username & password, return JWT
 * @access  Public
 */
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  // Validate input
  if (!username || !password) {
    return res.status(400).json({ msg: '⚠️ Please enter both username and password.' });
  }

  try {
    // 🔍 Log attempt
    console.log('🔐 Login attempt:', username);

    // Find user by username
    const user = await User.findOne({ username });

    if (!user) {
      console.log('❌ User not found');
      return res.status(400).json({ msg: '❌ Invalid username or password.' });
    }

    // Compare password
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      console.log('❌ Password mismatch for user:', username);
      return res.status(400).json({ msg: '❌ Invalid username or password.' });
    }

    // Prepare JWT payload
    const payload = {
      user: {
        id: user._id,
        role: user.role,
      },
    };

    // Sign JWT
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '1h',
    });

    // ✅ Success
    console.log('✅ Login successful for:', username);

    return res.status(200).json({
      token,
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('❌ Login error:', error.message);
    return res.status(500).json({ msg: 'Server error. Please try again later.' });
  }
});

export default router;
