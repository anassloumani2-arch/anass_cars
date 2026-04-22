import React from 'react';
import '../styles/AboutPage.css';

function AboutPage() {
  return (
    <div className="about-page">
      <div className="container">
        <div className="page-header">
          <h1>About DriveEasy</h1>
          <p>Your trusted partner in car rentals since 2020</p>
        </div>

        <section className="about-section">
          <div className="about-content">
            <h2>Who We Are</h2>
            <p>
              DriveEasy is a leading car rental platform providing affordable and reliable transportation solutions worldwide. 
              With a fleet of over 2,500 vehicles and serving 15,000+ happy customers, we're committed to making car rentals 
              simple, transparent, and accessible to everyone.
            </p>
          </div>
        </section>

        <section className="about-section">
          <div className="about-content">
            <h2>Our Mission</h2>
            <p>
              To provide the most convenient and affordable car rental experience by leveraging technology, 
              offering a wide selection of vehicles, and delivering exceptional customer service.
            </p>
          </div>
        </section>

        <section className="about-section">
          <div className="about-content">
            <h2>Why Choose Us</h2>
            <ul className="about-list">
              <li>🏆 Best Prices - Competitive rates with transparent pricing</li>
              <li>🚗 Wide Selection - 2500+ vehicles across all categories</li>
              <li>⚡ Easy Booking - Seamless reservation process online</li>
              <li>👥 Expert Support - 24/7 customer service team</li>
              <li>🔒 Secure Payment - Encrypted and safe transactions</li>
              <li>♻️ Eco-Friendly - Electric and hybrid vehicle options</li>
            </ul>
          </div>
        </section>

        <section className="about-section">
          <div className="about-content">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <h3>Integrity</h3>
                <p>Transparent pricing and honest communication</p>
              </div>
              <div className="value-card">
                <h3>Innovation</h3>
                <p>Leveraging technology for better experiences</p>
              </div>
              <div className="value-card">
                <h3>Excellence</h3>
                <p>Delivering outstanding service every time</p>
              </div>
              <div className="value-card">
                <h3>Sustainability</h3>
                <p>Promoting eco-friendly travel options</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AboutPage;
