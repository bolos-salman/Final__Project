const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Get user profile
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user profile
router.put('/profile', auth, [
  body('firstName').optional().notEmpty().trim().escape(),
  body('lastName').optional().notEmpty().trim().escape(),
  body('phone').optional().trim().escape(),
  body('location.city').optional().trim().escape(),
  body('location.state').optional().trim().escape(),
  body('location.country').optional().trim().escape(),
  body('bio').optional().isLength({ max: 500 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.userId,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).select('-password');

    res.json(updatedUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's listings
router.get('/listings', auth, async (req, res) => {
  try {
    const Car = require('../models/Car');
    const CarPart = require('../models/CarPart');

    const cars = await Car.find({ seller: req.userId })
      .populate('seller', 'username firstName lastName location')
      .sort({ createdAt: -1 });

    const parts = await CarPart.find({ seller: req.userId })
      .populate('seller', 'username firstName lastName location')
      .sort({ createdAt: -1 });

    res.json({
      cars,
      parts
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get public user profile by ID
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password -email -phone -role');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's public listings
router.get('/:id/listings', async (req, res) => {
  try {
    const Car = require('../models/Car');
    const CarPart = require('../models/CarPart');

    const cars = await Car.find({ seller: req.params.id, isSold: false })
      .populate('seller', 'username firstName lastName location')
      .sort({ createdAt: -1 });

    const parts = await CarPart.find({ seller: req.params.id, isSold: false })
      .populate('seller', 'username firstName lastName location')
      .sort({ createdAt: -1 });

    res.json({
      cars,
      parts
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
