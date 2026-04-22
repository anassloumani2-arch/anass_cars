import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/SearchBar.css';

function SearchBar({ onSearch }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    pickupLocation: '',
    dropoffLocation: '',
    pickupDate: '',
    dropoffDate: '',
    carType: 'all',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(formData);
    } else {
      navigate('/cars', { state: { searchParams: formData } });
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-group">
        <label>Pick-up Location</label>
        <input
          type="text"
          name="pickupLocation"
          placeholder="Where to pick up?"
          value={formData.pickupLocation}
          onChange={handleChange}
          required
        />
      </div>

      <div className="search-group">
        <label>Drop-off Location</label>
        <input
          type="text"
          name="dropoffLocation"
          placeholder="Where to drop off?"
          value={formData.dropoffLocation}
          onChange={handleChange}
          required
        />
      </div>

      <div className="search-group">
        <label>Pick-up Date</label>
        <input
          type="date"
          name="pickupDate"
          value={formData.pickupDate}
          onChange={handleChange}
          required
        />
      </div>

      <div className="search-group">
        <label>Drop-off Date</label>
        <input
          type="date"
          name="dropoffDate"
          value={formData.dropoffDate}
          onChange={handleChange}
          required
        />
      </div>

      <div className="search-group">
        <label>Car Type</label>
        <select name="carType" value={formData.carType} onChange={handleChange}>
          <option value="all">All Types</option>
          <option value="economy">Economy</option>
          <option value="suv">SUV</option>
          <option value="luxury">Luxury</option>
          <option value="electric">Electric</option>
        </select>
      </div>

      <button type="submit" className="btn-search">Search Vehicles</button>
    </form>
  );
}

export default SearchBar;
