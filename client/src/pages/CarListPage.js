import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/CarListPage.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function CarListPage() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    fuelType: '',
    priceMax: '',
  });

  useEffect(() => {
    fetchCars();
  }, [filters]);

  const fetchCars = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.category) params.append('category', filters.category);
      if (filters.fuelType) params.append('fuelType', filters.fuelType);
      if (filters.priceMax) params.append('priceMax', filters.priceMax);

      const response = await axios.get(`${API_URL}/cars?${params}`);
      setCars(response.data);
    } catch (error) {
      console.error('Error fetching cars:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="car-list-page">
      <div className="page-header">
        <h1>Available Vehicles</h1>
        <p>Browse our extensive collection of rental cars</p>
      </div>

      <div className="container">
        <div className="list-content">
          {/* Filters Sidebar */}
          <aside className="filters-sidebar">
            <h3>Filter by</h3>
            
            <div className="filter-group">
              <label>Category</label>
              <select name="category" value={filters.category} onChange={handleFilterChange}>
                <option value="">All Categories</option>
                <option value="economy">Economy</option>
                <option value="suv">SUV</option>
                <option value="luxury">Luxury</option>
                <option value="electric">Electric</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Fuel Type</label>
              <select name="fuelType" value={filters.fuelType} onChange={handleFilterChange}>
                <option value="">All Types</option>
                <option value="petrol">Petrol</option>
                <option value="diesel">Diesel</option>
                <option value="hybrid">Hybrid</option>
                <option value="electric">Electric</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Max Price/Day</label>
              <input
                type="number"
                name="priceMax"
                value={filters.priceMax}
                onChange={handleFilterChange}
                placeholder="Enter max price"
              />
            </div>

            <button onClick={() => setFilters({ category: '', fuelType: '', priceMax: '' })} className="btn-reset">
              Reset Filters
            </button>
          </aside>

          {/* Cars Grid */}
          <main className="cars-section">
            {loading ? (
              <div className="loading">Loading cars...</div>
            ) : cars.length > 0 ? (
              <div className="cars-grid">
                {cars.map(car => (
                  <div key={car._id} className="car-card">
                    <div className="car-image">
                      {car.image ? <img src={car.image} alt={car.name} /> : <div className="image-placeholder">🚗</div>}
                    </div>
                    <div className="car-info">
                      <h3>{car.name}</h3>
                      <p className="car-model">{car.brand} {car.year}</p>
                      
                      <div className="car-specs">
                        <span className="spec">🚗 {car.seats} seats</span>
                        <span className="spec">⚙️ {car.transmission}</span>
                        <span className="spec">⛽ {car.fuelType}</span>
                      </div>

                      <div className="car-features">
                        {car.features?.slice(0, 2).map((feature, i) => (
                          <span key={i} className="feature-tag">{feature}</span>
                        ))}
                      </div>

                      <div className="car-footer">
                        <div className="price">
                          <span className="amount">${car.price.perDay}</span>
                          <span className="period">/day</span>
                        </div>
                        {car.rating > 0 && (
                          <div className="rating">
                            ⭐ {car.rating.toFixed(1)} ({car.reviewCount} reviews)
                          </div>
                        )}
                      </div>

                      <button className="btn btn-primary btn-block">Book Now</button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-results">
                <p>No vehicles found matching your criteria</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default CarListPage;
