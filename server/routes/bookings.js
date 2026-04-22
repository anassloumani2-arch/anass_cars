const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Car = require('../models/Car');
const { auth } = require('../middleware/auth');

// Create booking
router.post('/', auth, async (req, res) => {
  try {
    const {
      carId,
      pickupLocation,
      dropoffLocation,
      pickupDate,
      dropoffDate,
      insuranceType,
    } = req.body;

    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    const pickupDateObj = new Date(pickupDate);
    const dropoffDateObj = new Date(dropoffDate);
    const daysRented = Math.ceil((dropoffDateObj - pickupDateObj) / (1000 * 60 * 60 * 24));

    let totalPrice = car.price.perDay * daysRented;
    let insurancePrice = 0;

    if (insuranceType === 'basic') insurancePrice = 10 * daysRented;
    else if (insuranceType === 'standard') insurancePrice = 20 * daysRented;
    else if (insuranceType === 'premium') insurancePrice = 35 * daysRented;

    totalPrice += insurancePrice;

    const booking = new Booking({
      user: req.userId,
      car: carId,
      pickupLocation,
      dropoffLocation,
      pickupDate: pickupDateObj,
      dropoffDate: dropoffDateObj,
      daysRented,
      totalPrice,
      insuranceType,
      insurancePrice,
    });

    await booking.save();
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user bookings
router.get('/', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.userId })
      .populate('car')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get booking by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('car').populate('user');
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Cancel booking
router.put('/:id/cancel', auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    booking.status = 'cancelled';
    if (booking.paymentStatus === 'paid') {
      booking.paymentStatus = 'refunded';
      booking.refundAmount = booking.totalPrice;
    }
    await booking.save();
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
