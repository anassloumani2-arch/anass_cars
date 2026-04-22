const mongoose = require('mongoose');

const carSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    model: {
      type: String,
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      enum: ['economy', 'suv', 'luxury', 'electric'],
      required: true,
    },
    brand: {
      type: String,
      required: true,
    },
    image: String,
    images: [String],
    price: {
      perDay: {
        type: Number,
        required: true,
      },
      perWeek: Number,
      perMonth: Number,
    },
    fuelType: {
      type: String,
      enum: ['petrol', 'diesel', 'hybrid', 'electric'],
      required: true,
    },
    transmission: {
      type: String,
      enum: ['manual', 'automatic'],
      required: true,
    },
    seats: {
      type: Number,
      required: true,
    },
    doors: Number,
    trunk: String,
    features: [String],
    mileage: String,
    availability: {
      type: Boolean,
      default: true,
    },
    description: String,
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
    bookings: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Booking',
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Car', carSchema);
