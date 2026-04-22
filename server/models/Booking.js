const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    bookingNumber: {
      type: String,
      unique: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    car: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Car',
      required: true,
    },
    pickupLocation: {
      type: String,
      required: true,
    },
    dropoffLocation: {
      type: String,
      required: true,
    },
    pickupDate: {
      type: Date,
      required: true,
    },
    dropoffDate: {
      type: Date,
      required: true,
    },
    pickupTime: String,
    dropoffTime: String,
    daysRented: Number,
    totalPrice: {
      type: Number,
      required: true,
    },
    insuranceType: {
      type: String,
      enum: ['basic', 'standard', 'premium', 'none'],
      default: 'none',
    },
    insurancePrice: {
      type: Number,
      default: 0,
    },
    additionalFeatures: [
      {
        name: String,
        price: Number,
      },
    ],
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'in-progress', 'completed', 'cancelled'],
      default: 'pending',
    },
    paymentStatus: {
      type: String,
      enum: ['unpaid', 'paid', 'refunded'],
      default: 'unpaid',
    },
    paymentMethod: String,
    specialRequests: String,
    driverNotes: String,
    mileageAtPickup: Number,
    mileageAtDropoff: Number,
    damageReport: String,
    refundAmount: Number,
  },
  {
    timestamps: true,
  }
);

// Generate booking number before saving
bookingSchema.pre('save', async function (next) {
  if (!this.bookingNumber) {
    const count = await mongoose.model('Booking').countDocuments();
    this.bookingNumber = `BK${Date.now()}${count}`;
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
