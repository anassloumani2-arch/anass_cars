import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import '../styles/HomePage.css';

function HomePage() {
  const [stats, setStats] = useState({
    cars: 2500,
    users: 15000,
    reviews: 8900,
  });

  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    // Fetch featured cars
    const mockCars = [
      {
        id: 1,
        name: 'BMW 3 Series',
        category: 'luxury',
        price: 99,
        image: '🚗',
      },
      {
        id: 2,
        name: 'Tesla Model 3',
        category: 'electric',
        price: 79,
        image: '⚡',
      },
      {
        id: 3,
        name: 'Toyota Camry',
        category: 'economy',
        price: 49,
        image: '🚙',
      },
      {
        id: 4,
        name: 'Range Rover',
        category: 'suv',
        price: 129,
        image: '🚕',
      },
    ];
    setFeatured(mockCars);
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Your Journey Starts Here</h1>
          <p>Affordable, reliable car rentals worldwide</p>
        </div>
      </section>

      {/* Search Section */}
      <section className="search-section">
        <div className="container">
          <h2>Find Your Perfect Car</h2>
          <SearchBar />
        </div>
      </section>

      {/* Featured Cars */}
      <section className="featured-section">
        <div className="container">
          <h2>Popular Vehicles</h2>
          <div className="cars-grid">
            {featured.map(car => (
              <div key={car.id} className="car-card">
                <div className="car-image">{car.image}</div>
                <h3>{car.name}</h3>
                <p className="category">{car.category}</p>
                <p className="price">${car.price} <span>/day</span></p>
                <button className="btn btn-primary">Book Now</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <h3>{stats.cars}+</h3>
              <p>Available Vehicles</p>
            </div>
            <div className="stat-card">
              <h3>{stats.users}+</h3>
              <p>Happy Customers</p>
            </div>
            <div className="stat-card">
              <h3>{stats.reviews}+</h3>
              <p>5-Star Reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2>Browse by Category</h2>
          <div className="categories-grid">
            <div className="category-card">
              <div className="category-icon">💰</div>
              <h3>Economy</h3>
              <p>Budget-friendly options</p>
            </div>
            <div className="category-card">
              <div className="category-icon">🏎️</div>
              <h3>Luxury</h3>
              <p>Premium experiences</p>
            </div>
            <div className="category-card">
              <div className="category-icon">🚙</div>
              <h3>SUV</h3>
              <p>Spacious & powerful</p>
            </div>
            <div className="category-card">
              <div className="category-icon">⚡</div>
              <h3>Electric</h3>
              <p>Eco-friendly travel</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="benefits-section">
        <div className="container">
          <h2>Why Choose DriveEasy?</h2>
          <div className="benefits-grid">
            <div className="benefit">
              <div className="benefit-icon">✓</div>
              <h3>Best Prices</h3>
              <p>Competitive rates with no hidden fees</p>
            </div>
            <div className="benefit">
              <div className="benefit-icon">✓</div>
              <h3>Wide Selection</h3>
              <p>Over 2500 vehicles to choose from</p>
            </div>
            <div className="benefit">
              <div className="benefit-icon">✓</div>
              <h3>Easy Booking</h3>
              <p>Simple online reservation process</p>
            </div>
            <div className="benefit">
              <div className="benefit-icon">✓</div>
              <h3>24/7 Support</h3>
              <p>Customer support whenever you need it</p>
            </div>
            <div className="benefit">
              <div className="benefit-icon">✓</div>
              <h3>Secure Payment</h3>
              <p>Safe and encrypted transactions</p>
            </div>
            <div className="benefit">
              <div className="benefit-icon">✓</div>
              <h3>Free Cancellation</h3>
              <p>Cancel up to 24 hours before pickup</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Book Your Next Adventure?</h2>
          <p>Join thousands of satisfied customers</p>
          <button className="btn btn-large btn-primary">Start Booking</button>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
