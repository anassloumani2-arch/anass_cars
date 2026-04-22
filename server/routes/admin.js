const express = require('express');
const router = express.Router();
const Car = require('../models/Car');
const User = require('../models/User');
const Booking = require('../models/Booking');
const { adminAuth } = require('../middleware/auth');

// Get dashboard stats
router.get('/stats', adminAuth, async (req, res) => {
  try {
    const totalCars = await Car.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalRevenue = await Booking.aggregate([
      { $match: { paymentStatus: 'paid' } },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } },
    ]);

    res.json({
      totalCars,
      totalUsers,
      totalBookings,
      totalRevenue: totalRevenue[0]?.total || 0,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add car
router.post('/cars', adminAuth, async (req, res) => {
  try {
    const car = new Car(req.body);
    await car.save();
    res.status(201).json(car);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update car
router.put('/cars/:id', adminAuth, async (req, res) => {
  try {
    const car = await Car.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(car);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete car
router.delete('/cars/:id', adminAuth, async (req, res) => {
  try {
    await Car.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ message: 'Car deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all bookings
router.get('/bookings', adminAuth, async (req, res) => {
  try {
    const bookings = await Booking.find().populate('car').populate('user').sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update booking status
router.put('/bookings/:id', adminAuth, async (req, res) => {
  try {
    const { status, driverNotes, damageReport } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status, driverNotes, damageReport },
      { new: true }
    );
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
