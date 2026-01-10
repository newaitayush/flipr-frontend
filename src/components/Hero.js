import React, { useState } from 'react';
import { submitContactForm } from '../services/api';
import './Hero.css';

function Hero() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    city: ''
  });
  
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      const result = await submitContactForm(formData);
      console.log('Contact form success:', result);
      
      // Success message set karo
      setSuccessMessage('Thank you! Your message has been sent successfully.');
      
      // Form clear karo
      setFormData({
        fullName: '',
        email: '',
        mobile: '',
        city: ''
      });
      
      // 5 seconds baad success message hide karo
      setTimeout(() => {
        setSuccessMessage('');
      }, 5000);
      
    } catch (error) {
      console.log('Contact form error:', error.response?.data);
      
      // Error message show karo
      const errorMsg = error.response?.data?.message || 'Oops! Something went wrong. Please try again.';
      setErrorMessage(errorMsg);
      
      // 5 seconds baad error message hide karo
      setTimeout(() => {
        setErrorMessage('');
      }, 5000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to Our Platform
          </h1>
          <p className="hero-description">
            We deliver exceptional digital solutions that transform businesses and create 
            meaningful experiences. Our team of experts is dedicated to bringing your vision 
            to life with cutting-edge technology and innovative design.
          </p>
          <div className="hero-features">
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>Expert Team</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>Quality Service</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>24/7 Support</span>
            </div>
          </div>
        </div>

        <div className="hero-form-container">
          <div className="contact-card">
            <h2 className="contact-title">Get In Touch</h2>
            <p className="contact-subtitle">We'd love to hear from you</p>
            
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <input
                  type="tel"
                  name="mobile"
                  placeholder="Mobile Number"
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                  pattern="[0-9]{10}"
                  title="Please enter 10 digit mobile number"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <button 
                type="submit" 
                className="btn btn-primary submit-btn"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Submit'}
              </button>

              {successMessage && (
                <div className="success-message contact-message">
                  ✅ {successMessage}
                </div>
              )}
              
              {errorMessage && (
                <div className="error-message contact-message">
                  ❌ {errorMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;