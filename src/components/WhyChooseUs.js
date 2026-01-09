import React from 'react';
import './WhyChooseUs.css';

function WhyChooseUs() {
  const features = [
    {
      id: 1,
      icon: '📈',
      title: 'Potential ROI',
      description: 'Maximize your return on investment with our data-driven strategies and proven methodologies that deliver measurable results for your business growth.'
    },
    {
      id: 2,
      icon: '🎨',
      title: 'Design',
      description: 'Experience stunning, user-centric designs that captivate your audience and create memorable digital experiences across all platforms and devices.'
    },
    {
      id: 3,
      icon: '📱',
      title: 'Marketing',
      description: 'Amplify your brand presence with our comprehensive marketing solutions that drive engagement, conversions, and long-term customer loyalty.'
    }
  ];

  return (
    <section className="why-choose-section section">
      <h2 className="section-title">Why Choose Us</h2>
      <p className="section-subtitle">
        We provide exceptional services that set us apart from the competition
      </p>
      
      <div className="features-grid">
        {features.map((feature) => (
          <div key={feature.id} className="feature-card">
            <div className="feature-icon-large">{feature.icon}</div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-description">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;