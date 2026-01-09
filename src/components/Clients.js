import React, { useState, useEffect } from 'react';
import { getClients } from '../services/api';
import './Clients.css';

function Clients() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const data = await getClients();
      // Ensure data is an array
      setClients(Array.isArray(data) ? data : []);
      setLoading(false);
    } catch (err) {
      setError('Failed to load clients. Please try again later.');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="clients-section section">
        <div className="loading">Loading testimonials...</div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="clients-section section">
        <div className="error-message">{error}</div>
      </section>
    );
  }

  return (
    <section className="clients-section section">
      <h2 className="section-title">Happy Clients</h2>
      <p className="section-subtitle">
        Here's what our satisfied clients have to say about us
      </p>

      <div className="clients-grid">
        {clients.map((client) => (
          <div key={client._id || client.id} className="client-card">
            <div className="client-image-container">
              <img 
                src={client.image || 'https://via.placeholder.com/150?text=Client'} 
                alt={client.name}
                className="client-image"
              />
            </div>
            <div className="quote-icon">"</div>
            <p className="client-description">{client.description}</p>
            <div className="client-info">
              <h4 className="client-name">{client.name}</h4>
              <p className="client-designation">{client.designation}</p>
            </div>
          </div>
        ))}
      </div>

      {clients.length === 0 && (
        <div className="no-data">
          <p>No client testimonials available at the moment.</p>
        </div>
      )}
    </section>
  );
}

export default Clients;