import React, { useState } from 'react';
import { subscribeNewsletter } from '../services/api';
import './Newsletter.css';

function Newsletter() {
  const [email, setEmail] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      await subscribeNewsletter(email);
      setSuccessMessage('Thank you for subscribing to our newsletter!');
      setEmail('');
    } catch (error) {
      setErrorMessage('Failed to subscribe. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-container">
        <div className="newsletter-content">
          <h2 className="newsletter-title">Subscribe to Our Newsletter</h2>
          <p className="newsletter-description">
            Stay updated with our latest news, projects, and exclusive offers. 
            Join our community today!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="newsletter-form">
          <div className="newsletter-input-group">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="newsletter-input"
            />
            <button 
              type="submit" 
              className="btn btn-secondary subscribe-btn"
              disabled={loading}
            >
              {loading ? 'Subscribing...' : 'Subscribe'}
            </button>
          </div>

          {successMessage && (
            <div className="success-message newsletter-message">{successMessage}</div>
          )}
          
          {errorMessage && (
            <div className="error-message newsletter-message">{errorMessage}</div>
          )}
        </form>
      </div>
    </section>
  );
}

export default Newsletter;