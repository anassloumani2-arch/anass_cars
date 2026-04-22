const express = require('express');
const router = express.Router();
const Car = require('../models/Car');

// Get all cars with filters
router.get('/', async (req, res) => {
  try {
    const { category, fuelType, priceMax, brand } = req.query;
    let query = { isActive: true };

    if (category) query.category = category;
    if (fuelType) query.fuelType = fuelType;
    if (brand) query.brand = brand;
    if (priceMax) query['price.perDay'] = { $lte: priceMax };

    const cars = await Car.find(query).sort({ createdAt: -1 });
    res.json(cars);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get car by ID
router.get('/:id', async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }
    res.json(car);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get car categories
router.get('/categories/list', async (req, res) => {
  try {
    const categories = await Car.distinct('category');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
