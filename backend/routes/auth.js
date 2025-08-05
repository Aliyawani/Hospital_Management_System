// backend/routes/auth.js

import express from 'express';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

import User from '../models/User.js';
import { auth } from '../middleware/auth.js';

dotenv.config();
const router = express.Router();

/**
 * @route   POST /api/auth/login
 * @desc    Authenticate user with username, password & role — return JWT
 * @access  Public
 */
router.post('/login', async (req, res) => {
  let { username, password, role } = req.body;

  if (!username || !password || !role) {
    return res.status(400).json({ msg: '⚠️ Please enter username, password, and select role.' });
  }

  username = username.trim();
  role = role.toLowerCase();

  try {
    const user = await User.findOne({ username, role });

    if (!user) {
      return res.status(400).json({ msg: '❌ Invalid username, password, or role.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ msg: '❌ Invalid username or password.' });
    }

    const payload = {
      user: {
        id: user._id,
        role: user.role,
      },
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '1h',
    });

    res.status(200).json({
      token,
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('❌ Login error:', error.message);
    res.status(500).json({ msg: 'Server error. Please try again later.' });
  }
});

/**
 * @route   GET /api/auth/me
 * @desc    Get current logged-in user
 * @access  Private
 */
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ msg: 'User not found' });

    res.json(user);
  } catch (err) {
    console.error('❌ Error fetching user:', err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

/**
 * @route   GET /api/auth/validate
 * @desc    Validate token
 * @access  Private
 */
router.get('/validate', auth, (req, res) => {
  res.json({ success: true, user: req.user });
});

export default router;
