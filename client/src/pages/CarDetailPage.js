import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import '../styles/CarDetailPage.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function CarDetailPage() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCarDetails();
    fetchReviews();
  }, [id]);

  const fetchCarDetails = async () => {
    try {
      const response = await axios.get(`${API_URL}/cars/${id}`);
      setCar(response.data);
    } catch (error) {
      console.error('Error fetching car:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await axios.get(`${API_URL}/reviews/car/${id}`);
      setReviews(response.data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  if (loading) return <div className="loading">Loading car details...</div>;
  if (!car) return <div className="error">Car not found</div>;

  return (
    <div className="car-detail-page">
      <div className="container">
        <div className="detail-content">
          <div className="car-gallery">
            <div className="main-image">
              {car.image ? <img src={car.image} alt={car.name} /> : <div className="image-placeholder">🚗</div>}
            </div>
            {car.images && (
              <div className="thumbnail-images">
                {car.images.map((img, i) => (
                  <img key={i} src={img} alt={`${car.name}-${i}`} />
                ))}
              </div>
            )}
          </div>

          <div className="car-details-info">
            <h1>{car.name}</h1>
            <p className="model">{car.brand} {car.model} - {car.year}</p>

            <div className="rating-section">
              <span className="rating">⭐ {car.rating.toFixed(1)}</span>
              <span className="review-count">({car.reviewCount} reviews)</span>
            </div>

            <div className="specs-section">
              <div className="spec">
                <span className="icon">🪑</span>
                <span>{car.seats} Seats</span>
              </div>
              <div className="spec">
                <span className="icon">⚙️</span>
                <span>{car.transmission}</span>
              </div>
              <div className="spec">
                <span className="icon">⛽</span>
                <span>{car.fuelType}</span>
              </div>
              <div className="spec">
                <span className="icon">🚪</span>
                <span>{car.doors} Doors</span>
              </div>
            </div>

            <div className="features-section">
              <h3>Features & Amenities</h3>
              <div className="features-list">
                {car.features?.map((feature, i) => (
                  <div key={i} className="feature-item">✓ {feature}</div>
                ))}
              </div>
            </div>

            <div className="price-section">
              <div className="price-card">
                <p className="price-label">Starting at</p>
                <h2 className="price">${car.price.perDay}/day</h2>
                {car.price.perWeek && <p>${car.price.perWeek}/week</p>}
              </div>
              <button className="btn btn-primary btn-large">Book Now</button>
            </div>

            <div className="description">
              <h3>Description</h3>
              <p>{car.description}</p>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="reviews-section">
          <h2>Customer Reviews</h2>
          {reviews.length > 0 ? (
            <div className="reviews-list">
              {reviews.map(review => (
                <div key={review._id} className="review-card">
                  <div className="review-header">
                    <h4>{review.user?.firstName} {review.user?.lastName}</h4>
                    <span className="rating">{'⭐'.repeat(review.rating)}</span>
                  </div>
                  <p className="review-title">{review.title}</p>
                  <p className="review-comment">{review.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <p>No reviews yet</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default CarDetailPage;
