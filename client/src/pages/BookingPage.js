import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/BookingPage.css';

function BookingPage() {
  const { carId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    pickupLocation: '',
    dropoffLocation: '',
    pickupDate: '',
    dropoffDate: '',
    insuranceType: 'none',
    specialRequests: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Submit booking logic here
    navigate('/bookings');
  };

  return (
    <div className="booking-page">
      <div className="container">
        <div className="booking-form-container">
          <h1>Complete Your Booking</h1>
          
          <form onSubmit={handleSubmit} className="booking-form">
            <fieldset>
              <legend>Rental Details</legend>
              
              <div className="form-group">
                <label htmlFor="pickupLocation">Pickup Location *</label>
                <input
                  type="text"
                  id="pickupLocation"
                  name="pickupLocation"
                  value={formData.pickupLocation}
                  onChange={handleChange}
                  placeholder="Enter pickup location"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="dropoffLocation">Dropoff Location *</label>
                <input
                  type="text"
                  id="dropoffLocation"
                  name="dropoffLocation"
                  value={formData.dropoffLocation}
                  onChange={handleChange}
                  placeholder="Enter dropoff location"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="pickupDate">Pickup Date *</label>
                  <input
                    type="date"
                    id="pickupDate"
                    name="pickupDate"
                    value={formData.pickupDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="dropoffDate">Dropoff Date *</label>
                  <input
                    type="date"
                    id="dropoffDate"
                    name="dropoffDate"
                    value={formData.dropoffDate}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </fieldset>

            <fieldset>
              <legend>Insurance & Options</legend>
              
              <div className="form-group">
                <label htmlFor="insuranceType">Insurance Type</label>
                <select
                  id="insuranceType"
                  name="insuranceType"
                  value={formData.insuranceType}
                  onChange={handleChange}
                >
                  <option value="none">None</option>
                  <option value="basic">Basic - $10/day</option>
                  <option value="standard">Standard - $20/day</option>
                  <option value="premium">Premium - $35/day</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="specialRequests">Special Requests (Optional)</label>
                <textarea
                  id="specialRequests"
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  placeholder="Any special requests?"
                  rows="4"
                />
              </div>
            </fieldset>

            <div className="booking-summary">
              <h3>Summary</h3>
              <div className="summary-item">
                <span>Rental Days:</span>
                <span>-</span>
              </div>
              <div className="summary-item">
                <span>Daily Rate:</span>
                <span>-</span>
              </div>
              <div className="summary-item">
                <span>Insurance:</span>
                <span>-</span>
              </div>
              <div className="summary-total">
                <span>Total:</span>
                <span>-</span>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-large">
              Proceed to Payment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default BookingPage;
