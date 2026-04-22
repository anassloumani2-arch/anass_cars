import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Navbar.css';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => navigate('/')}>
          <span className="logo-text">🚗 DriveEasy</span>
        </div>

        <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          ☰
        </button>

        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <a href="/" className="nav-link">Home</a>
          </li>
          <li className="nav-item">
            <a href="/cars" className="nav-link">Browse Cars</a>
          </li>
          <li className="nav-item">
            <a href="/about" className="nav-link">About</a>
          </li>
          <li className="nav-item">
            <a href="/contact" className="nav-link">Contact</a>
          </li>

          {user ? (
            <>
              <li className="nav-item">
                <a href="/bookings" className="nav-link">My Bookings</a>
              </li>
              {user.role === 'admin' && (
                <li className="nav-item">
                  <a href="/admin" className="nav-link admin-link">Admin Dashboard</a>
                </li>
              )}
              <li className="nav-item dropdown">
                <span className="nav-link">{user.firstName}</span>
                <div className="dropdown-menu">
                  <a href="/profile" className="dropdown-item">Profile</a>
                  <button onClick={handleLogout} className="dropdown-item logout-btn">
                    Logout
                  </button>
                </div>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <a href="/login" className="nav-link">Login</a>
              </li>
              <li className="nav-item">
                <a href="/register" className="nav-link btn-primary">Sign Up</a>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
