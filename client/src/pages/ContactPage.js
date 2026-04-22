import React, { useState } from 'react';
import '../styles/ContactPage.css';

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      <div className="container">
        <div className="page-header">
          <h1>Contact Us</h1>
          <p>We're here to help. Get in touch with us anytime.</p>
        </div>

        <div className="contact-content">
          <div className="contact-form-section">
            <h2>Send us a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message here..."
                  rows="6"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary btn-large">
                Send Message
              </button>
            </form>
          </div>

          <div className="contact-info-section">
            <h2>Contact Information</h2>
            
            <div className="info-card">
              <h3>📍 Address</h3>
              <p>123 Main Street<br />New York, NY 10001<br />United States</p>
            </div>

            <div className="info-card">
              <h3>📞 Phone</h3>
              <p>+1 (800) 555-0123<br />Available 24/7</p>
            </div>

            <div className="info-card">
              <h3>✉️ Email</h3>
              <p>support@driveasy.com<br />info@driveasy.com</p>
            </div>

            <div className="info-card">
              <h3>⏰ Business Hours</h3>
              <p>Monday - Friday: 8 AM - 8 PM<br />Saturday: 9 AM - 6 PM<br />Sunday: 10 AM - 4 PM</p>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="map-section">
          <h2>Find Us on the Map</h2>
          <div className="map-placeholder">
            <p>🗺️ Map integration would go here</p>
            <p style={{ fontSize: '0.9em', color: '#666' }}>
              Integrate Google Maps using react-leaflet or @react-google-maps/api
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
