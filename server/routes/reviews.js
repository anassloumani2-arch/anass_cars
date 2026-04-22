const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const { auth } = require('../middleware/auth');

// Create review
router.post('/', auth, async (req, res) => {
  try {
    const { carId, bookingId, rating, title, comment } = req.body;
    const review = new Review({
      user: req.userId,
      car: carId,
      booking: bookingId,
      rating,
      title,
      comment,
      verified: true,
    });
    await review.save();
    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get car reviews
router.get('/car/:carId', async (req, res) => {
  try {
    const reviews = await Review.find({ car: req.params.carId, verified: true })
      .populate('user', 'firstName lastName profileImage')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
