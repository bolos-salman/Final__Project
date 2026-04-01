const express = require('express');
const { body, validationResult, query } = require('express-validator');
const Car = require('../models/Car');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Get all cars with filters and pagination
router.get('/', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('make').optional().trim().escape(),
  query('model').optional().trim().escape(),
  query('minYear').optional().isInt({ min: 1900 }),
  query('maxYear').optional().isInt(),
  query('minPrice').optional().isFloat({ min: 0 }),
  query('maxPrice').optional().isFloat({ min: 0 }),
  query('fuelType').optional().isIn(['gasoline', 'diesel', 'electric', 'hybrid', 'other']),
  query('transmission').optional().isIn(['manual', 'automatic', 'cvt']),
  query('condition').optional().isIn(['new', 'like-new', 'excellent', 'good', 'fair', 'poor'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Build filter object
    const filter = { isSold: false };
    
    if (req.query.make) filter.make = new RegExp(req.query.make, 'i');
    if (req.query.model) filter.model = new RegExp(req.query.model, 'i');
    if (req.query.minYear || req.query.maxYear) {
      filter.year = {};
      if (req.query.minYear) filter.year.$gte = parseInt(req.query.minYear);
      if (req.query.maxYear) filter.year.$lte = parseInt(req.query.maxYear);
    }
    if (req.query.minPrice || req.query.maxPrice) {
      filter.price = {};
      if (req.query.minPrice) filter.price.$gte = parseFloat(req.query.minPrice);
      if (req.query.maxPrice) filter.price.$lte = parseFloat(req.query.maxPrice);
    }
    if (req.query.fuelType) filter.fuelType = req.query.fuelType;
    if (req.query.transmission) filter.transmission = req.query.transmission;
    if (req.query.condition) filter.condition = req.query.condition;

    const cars = await Car.find(filter)
      .populate('seller', 'username firstName lastName location')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Car.countDocuments(filter);

    res.json({
      cars,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get car by ID
router.get('/:id', async (req, res) => {
  try {
    const car = await Car.findById(req.params.id)
      .populate('seller', 'username firstName lastName email phone location rating');
    
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    // Increment views
    await Car.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } });

    res.json(car);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new car listing
router.post('/', auth, [
  body('make').notEmpty().trim().escape(),
  body('model').notEmpty().trim().escape(),
  body('year').isInt({ min: 1900, max: new Date().getFullYear() + 1 }),
  body('price').isFloat({ min: 0 }),
  body('mileage').isInt({ min: 0 }),
  body('fuelType').isIn(['gasoline', 'diesel', 'electric', 'hybrid', 'other']),
  body('transmission').isIn(['manual', 'automatic', 'cvt']),
  body('condition').isIn(['new', 'like-new', 'excellent', 'good', 'fair', 'poor']),
  body('description').notEmpty().isLength({ max: 2000 }),
  body('images').isArray({ min: 1 }),
  body('location.city').optional().trim().escape(),
  body('location.state').optional().trim().escape(),
  body('location.country').optional().trim().escape()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const car = new Car({
      ...req.body,
      seller: req.userId
    });

    await car.save();

    // Update user's car listings count
    await require('../models/User').findByIdAndUpdate(req.userId, {
      $inc: { 'listings.cars': 1 }
    });

    const populatedCar = await Car.findById(car._id)
      .populate('seller', 'username firstName lastName location');

    res.status(201).json(populatedCar);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update car listing
router.put('/:id', auth, [
  body('make').optional().notEmpty().trim().escape(),
  body('model').optional().notEmpty().trim().escape(),
  body('year').optional().isInt({ min: 1900, max: new Date().getFullYear() + 1 }),
  body('price').optional().isFloat({ min: 0 }),
  body('mileage').optional().isInt({ min: 0 }),
  body('fuelType').optional().isIn(['gasoline', 'diesel', 'electric', 'hybrid', 'other']),
  body('transmission').optional().isIn(['manual', 'automatic', 'cvt']),
  body('condition').optional().isIn(['new', 'like-new', 'excellent', 'good', 'fair', 'poor']),
  body('description').optional().notEmpty().isLength({ max: 2000 }),
  body('images').optional().isArray({ min: 1 }),
  body('location.city').optional().trim().escape(),
  body('location.state').optional().trim().escape(),
  body('location.country').optional().trim().escape()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const car = await Car.findById(req.params.id);
    
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    if (car.seller.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this listing' });
    }

    const updatedCar = await Car.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).populate('seller', 'username firstName lastName location');

    res.json(updatedCar);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete car listing
router.delete('/:id', auth, async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    if (car.seller.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this listing' });
    }

    await Car.findByIdAndDelete(req.params.id);

    // Update user's car listings count
    await require('../models/User').findByIdAndUpdate(req.userId, {
      $inc: { 'listings.cars': -1 }
    });

    res.json({ message: 'Car listing deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Mark car as sold
router.patch('/:id/sold', auth, async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    if (car.seller.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this listing' });
    }

    car.isSold = true;
    await car.save();

    res.json({ message: 'Car marked as sold', car });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
