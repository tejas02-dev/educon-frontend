import React from 'react';
import { FaRocket, FaChartLine, FaLightbulb } from 'react-icons/fa';
import './CreeponPresentations.css';

const CreeponPresentations = () => {
  const presentations = [
    {
      title: "ADDONS-i",
      subtitle: "A Tech Layer for Scalable Coaching",
      description: "Discover how ADDONS-i provides the technological foundation for coaching businesses to scale efficiently and effectively. Learn about the tools and platforms that are revolutionizing the education sector.",
      features: [
        "Scalable coaching business solutions",
        "Technology integration for education",
        "Modern platform for educators"
      ],
      icon: <FaRocket />
    },
    {
      title: "Business Ganimi",
      subtitle: "Strategy and Business Growth Toolkit",
      description: "Explore Business Ganimi, a comprehensive toolkit designed to help education businesses grow and thrive. Learn strategic approaches to scaling your educational enterprise.",
      features: [
        "Strategic business growth tools",
        "Comprehensive growth toolkit",
        "Education business strategies"
      ],
      icon: <FaChartLine />
    }
  ];

  return (
    <section className="section creepon-section">
      <div className="container">
        <h2 className="section-title">Creepon Presentations</h2>
        <p className="section-subtitle">
          Innovative solutions and tools that are transforming education and business
        </p>

        <div className="presentations-grid">
          {presentations.map((presentation, index) => (
            <div key={index} className="presentation-card">
              <div className="presentation-header">
                <div className="presentation-icon">
                  {presentation.icon}
                </div>
                <div className="presentation-title">
                  <h3>{presentation.title}</h3>
                  <p className="presentation-subtitle">{presentation.subtitle}</p>
                </div>
              </div>
              
              <div className="presentation-content">
                <p className="presentation-description">{presentation.description}</p>
                
                <div className="presentation-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {presentation.features.map((feature, featureIndex) => (
                      <li key={featureIndex}>
                        <FaLightbulb className="feature-icon" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="presentation-cta">
          <p>Learn more about these innovative solutions at the conference</p>
          <button className="btn btn-primary">
            Register to Attend
          </button>
        </div>
      </div>
    </section>
  );
};

export default CreeponPresentations; 