// routes/diseases.js

import express from 'express';
import { body, validationResult } from 'express-validator';
import { auth, authorize } from '../middleware/auth.js';
import Disease from '../models/Disease.js';

const router = express.Router();

/**
 * @route   GET /api/diseases
 * @desc    Get all diseases
 * @access  Private (authenticated users only)
 */
router.get('/', auth, async (req, res) => {
  try {
    const diseases = await Disease.find().sort({ name: 1 });
    res.json(diseases);
  } catch (err) {
    console.error('❌ Error fetching diseases:', err.message);
    res.status(500).send('Server error');
  }
});

/**
 * @route   POST /api/diseases
 * @desc    Add a new disease
 * @access  Private (admin only)
 */
router.post(
  '/',
  [
    auth,
    authorize('admin'),
    body('name', '⚠️ Name is required').notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, description } = req.body;

    try {
      const newDisease = new Disease({ name, description });
      const disease = await newDisease.save();
      res.status(201).json(disease);
    } catch (err) {
      console.error('❌ Error saving disease:', err.message);
      res.status(500).send('Server error');
    }
  }
);

export default router;
