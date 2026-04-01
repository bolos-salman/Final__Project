const express = require('express');
const { body, validationResult, query } = require('express-validator');
const CarPart = require('../models/CarPart');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Get all car parts with filters and pagination
router.get('/', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('name').optional().trim().escape(),
  query('category').optional().isIn(['engine', 'transmission', 'brakes', 'suspension', 'electrical', 'body', 'interior', 'tires', 'lights', 'exhaust', 'cooling', 'other']),
  query('brand').optional().trim().escape(),
  query('condition').optional().isIn(['new', 'used', 'refurbished']),
  query('minPrice').optional().isFloat({ min: 0 }),
  query('maxPrice').optional().isFloat({ min: 0 }),
  query('make').optional().trim().escape(),
  query('model').optional().trim().escape()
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
    
    if (req.query.name) filter.name = new RegExp(req.query.name, 'i');
    if (req.query.category) filter.category = req.query.category;
    if (req.query.brand) filter.brand = new RegExp(req.query.brand, 'i');
    if (req.query.condition) filter.condition = req.query.condition;
    if (req.query.minPrice || req.query.maxPrice) {
      filter.price = {};
      if (req.query.minPrice) filter.price.$gte = parseFloat(req.query.minPrice);
      if (req.query.maxPrice) filter.price.$lte = parseFloat(req.query.maxPrice);
    }

    // Filter by compatibility
    if (req.query.make || req.query.model) {
      filter.compatibility = {};
      if (req.query.make) filter.compatibility.make = new RegExp(req.query.make, 'i');
      if (req.query.model) filter.compatibility.model = new RegExp(req.query.model, 'i');
    }

    const parts = await CarPart.find(filter)
      .populate('seller', 'username firstName lastName location')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await CarPart.countDocuments(filter);

    res.json({
      parts,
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

// Get car part by ID
router.get('/:id', async (req, res) => {
  try {
    const part = await CarPart.findById(req.params.id)
      .populate('seller', 'username firstName lastName email phone location rating');
    
    if (!part) {
      return res.status(404).json({ message: 'Car part not found' });
    }

    // Increment views
    await CarPart.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } });

    res.json(part);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new car part listing
router.post('/', auth, [
  body('name').notEmpty().trim().escape(),
  body('category').isIn(['engine', 'transmission', 'brakes', 'suspension', 'electrical', 'body', 'interior', 'tires', 'lights', 'exhaust', 'cooling', 'other']),
  body('brand').notEmpty().trim().escape(),
  body('partNumber').optional().trim().escape(),
  body('compatibility').isArray(),
  body('condition').isIn(['new', 'used', 'refurbished']),
  body('price').isFloat({ min: 0 }),
  body('description').notEmpty().isLength({ max: 2000 }),
  body('images').isArray({ min: 1 }),
  body('quantity').isInt({ min: 1 }),
  body('weight').optional().isFloat({ min: 0 }),
  body('dimensions.length').optional().isFloat({ min: 0 }),
  body('dimensions.width').optional().isFloat({ min: 0 }),
  body('dimensions.height').optional().isFloat({ min: 0 }),
  body('warranty').optional().isIn(['no-warranty', '30-days', '90-days', '1-year', 'lifetime'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const part = new CarPart({
      ...req.body,
      seller: req.userId
    });

    await part.save();

    // Update user's parts listings count
    await require('../models/User').findByIdAndUpdate(req.userId, {
      $inc: { 'listings.parts': 1 }
    });

    const populatedPart = await CarPart.findById(part._id)
      .populate('seller', 'username firstName lastName location');

    res.status(201).json(populatedPart);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update car part listing
router.put('/:id', auth, [
  body('name').optional().notEmpty().trim().escape(),
  body('category').optional().isIn(['engine', 'transmission', 'brakes', 'suspension', 'electrical', 'body', 'interior', 'tires', 'lights', 'exhaust', 'cooling', 'other']),
  body('brand').optional().notEmpty().trim().escape(),
  body('partNumber').optional().trim().escape(),
  body('compatibility').optional().isArray(),
  body('condition').optional().isIn(['new', 'used', 'refurbished']),
  body('price').optional().isFloat({ min: 0 }),
  body('description').optional().notEmpty().isLength({ max: 2000 }),
  body('images').optional().isArray({ min: 1 }),
  body('quantity').optional().isInt({ min: 1 }),
  body('weight').optional().isFloat({ min: 0 }),
  body('dimensions.length').optional().isFloat({ min: 0 }),
  body('dimensions.width').optional().isFloat({ min: 0 }),
  body('dimensions.height').optional().isFloat({ min: 0 }),
  body('warranty').optional().isIn(['no-warranty', '30-days', '90-days', '1-year', 'lifetime'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const part = await CarPart.findById(req.params.id);
    
    if (!part) {
      return res.status(404).json({ message: 'Car part not found' });
    }

    if (part.seller.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this listing' });
    }

    const updatedPart = await CarPart.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).populate('seller', 'username firstName lastName location');

    res.json(updatedPart);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete car part listing
router.delete('/:id', auth, async (req, res) => {
  try {
    const part = await CarPart.findById(req.params.id);
    
    if (!part) {
      return res.status(404).json({ message: 'Car part not found' });
    }

    if (part.seller.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this listing' });
    }

    await CarPart.findByIdAndDelete(req.params.id);

    // Update user's parts listings count
    await require('../models/User').findByIdAndUpdate(req.userId, {
      $inc: { 'listings.parts': -1 }
    });

    res.json({ message: 'Car part listing deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Mark car part as sold
router.patch('/:id/sold', auth, async (req, res) => {
  try {
    const part = await CarPart.findById(req.params.id);
    
    if (!part) {
      return res.status(404).json({ message: 'Car part not found' });
    }

    if (part.seller.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this listing' });
    }

    part.isSold = true;
    await part.save();

    res.json({ message: 'Car part marked as sold', part });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get categories
router.get('/categories/list', async (req, res) => {
  try {
    const categories = [
      'engine',
      'transmission', 
      'brakes',
      'suspension',
      'electrical',
      'body',
      'interior',
      'tires',
      'lights',
      'exhaust',
      'cooling',
      'other'
    ];
    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
