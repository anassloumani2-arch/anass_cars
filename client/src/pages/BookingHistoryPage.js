import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import '../styles/BookingHistoryPage.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function BookingHistoryPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${API_URL}/bookings`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusClass = `badge badge-${status}`;
    return <span className={statusClass}>{status.toUpperCase()}</span>;
  };

  return (
    <div className="booking-history-page">
      <div className="page-header">
        <h1>My Bookings</h1>
        <p>View and manage your car rentals</p>
      </div>

      <div className="container">
        {loading ? (
          <div className="loading">Loading bookings...</div>
        ) : bookings.length > 0 ? (
          <div className="bookings-list">
            {bookings.map(booking => (
              <div key={booking._id} className="booking-card">
                <div className="booking-header">
                  <h3>Booking #{booking.bookingNumber}</h3>
                  {getStatusBadge(booking.status)}
                </div>
                
                <div className="booking-body">
                  <div className="booking-detail">
                    <span className="label">Vehicle:</span>
                    <span className="value">{booking.car?.name}</span>
                  </div>
                  
                  <div className="booking-detail">
                    <span className="label">Pickup:</span>
                    <span className="value">{booking.pickupLocation}</span>
                  </div>
                  
                  <div className="booking-detail">
                    <span className="label">Dropoff:</span>
                    <span className="value">{booking.dropoffLocation}</span>
                  </div>
                  
                  <div className="booking-detail">
                    <span className="label">Dates:</span>
                    <span className="value">
                      {new Date(booking.pickupDate).toLocaleDateString()} - 
                      {new Date(booking.dropoffDate).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <div className="booking-detail">
                    <span className="label">Total Price:</span>
                    <span className="value price">${booking.totalPrice}</span>
                  </div>
                </div>
                
                <div className="booking-actions">
                  <button className="btn btn-secondary">View Details</button>
                  {booking.status === 'pending' && (
                    <button className="btn btn-danger">Cancel Booking</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-bookings">
            <p>You haven't made any bookings yet</p>
            <a href="/cars" className="btn btn-primary">Browse Cars</a>
          </div>
        )}
      </div>
    </div>
  );
}

export default BookingHistoryPage;
