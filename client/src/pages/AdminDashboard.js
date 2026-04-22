import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import '../styles/AdminDashboard.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const { token } = useAuth();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/admin/stats`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-container">
        <div className="admin-header">
          <h1>Admin Dashboard</h1>
        </div>

        <div className="admin-tabs">
          <button
            className={`tab-button ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button
            className={`tab-button ${activeTab === 'cars' ? 'active' : ''}`}
            onClick={() => setActiveTab('cars')}
          >
            Cars
          </button>
          <button
            className={`tab-button ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            Bookings
          </button>
          <button
            className={`tab-button ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            Users
          </button>
        </div>

        <div className="admin-content">
          {activeTab === 'dashboard' && (
            <div className="dashboard-stats">
              {stats ? (
                <div className="stats-grid">
                  <div className="stat-card">
                    <h3>Total Cars</h3>
                    <p className="stat-number">{stats.totalCars}</p>
                  </div>
                  <div className="stat-card">
                    <h3>Total Users</h3>
                    <p className="stat-number">{stats.totalUsers}</p>
                  </div>
                  <div className="stat-card">
                    <h3>Total Bookings</h3>
                    <p className="stat-number">{stats.totalBookings}</p>
                  </div>
                  <div className="stat-card">
                    <h3>Total Revenue</h3>
                    <p className="stat-number">${stats.totalRevenue}</p>
                  </div>
                </div>
              ) : (
                <div className="loading">Loading stats...</div>
              )}
            </div>
          )}

          {activeTab === 'cars' && (
            <div className="admin-section">
              <h2>Manage Cars</h2>
              <button className="btn btn-primary">Add New Car</button>
              <div className="placeholder">Car management interface will go here</div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="admin-section">
              <h2>Manage Bookings</h2>
              <div className="placeholder">Booking management interface will go here</div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="admin-section">
              <h2>Manage Users</h2>
              <div className="placeholder">User management interface will go here</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
