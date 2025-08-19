import React from 'react';
import { FaNetworkWired, FaGraduationCap, FaComments, FaHandshake, FaMapMarkedAlt, FaTrophy } from 'react-icons/fa';
import './WhyAttend.css';

const WhyAttend = () => {

  const handleOnlineRegister = () => {
        window.location.href = 'http://localhost:3000/register';
  };

  const benefits = [
    {
      icon: <FaNetworkWired />,
      title: "Network with Industry Leaders",
      description: "Connect with educators, entrepreneurs, and tech leaders from across Maharashtra"
    },
    {
      icon: <FaGraduationCap />,
      title: "Learn Growth Strategies",
      description: "Gain insights from experts on scaling education businesses and implementing new technologies"
    },
    {
      icon: <FaComments />,
      title: "High-Impact Panel Discussions",
      description: "Participate in thought-provoking discussions on the future of education and technology"
    },
    {
      icon: <FaHandshake />,
      title: "One-on-One Business Deals",
      description: "Close deals, sign MOUs, and explore partnership opportunities with industry leaders"
    },
    {
      icon: <FaMapMarkedAlt />,
      title: "Campus Tour Experience",
      description: "Explore the state-of-the-art facilities at Ajinkya D.Y. Patil University"
    },
    {
      icon: <FaTrophy />,
      title: "Award Recognition",
      description: "Witness and participate in the prestigious award ceremony recognizing excellence in education"
    }
  ];

  return (
    <section id="why-attend" className="section why-attend-section">
      <div className="container">
        <h2 className="section-title">Why Attend?</h2>
        <p className="section-subtitle">
          Discover the unique opportunities and benefits that await you at Educontech-25
        </p>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefit-card">
              <div className="benefit-icon">
                {benefit.icon}
              </div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="why-attend-cta">
          <div className="cta-content">
            <h3>Ready to Transform Your Education Business?</h3>
            <p>Join us for a day of innovation, networking, and growth opportunities</p>
            <div className="cta-buttons">
              <button onClick={handleOnlineRegister} className="btn cta-primary-btn">
                Register Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyAttend; 