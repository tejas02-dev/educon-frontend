import React from 'react';
import { FaWhatsapp, FaPhone, FaEnvelope, FaGlobe, FaArrowRight } from 'react-icons/fa';
import './Registration.css';

const Registration = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/919665014700?text=Hi! I want to register for Educontech-25 conference.', '_blank');
  };

  const handlePhoneClick = () => {
    window.open('tel:+919665014700');
  };

  const handleEmailClick = () => {
    window.open('mailto:addonsidigital@gmail.com?subject=Registration for Educontech-25');
  };

  const handleOnlineRegister = () => {
    window.open('/register', '_blank');
  };

  const contactMethods = [
    {
      icon: <FaWhatsapp />,
      title: "WhatsApp",
      value: "9665014700 / 9665014600",
      action: handleWhatsAppClick,
      color: "#25D366"
    },
    {
      icon: <FaPhone />,
      title: "Call",
      value: "9665014700 / 9665014600",
      action: handlePhoneClick,
      color: "#007bff"
    },
    {
      icon: <FaEnvelope />,
      title: "Email",
      value: "addonsidigital@gmail.com",
      action: handleEmailClick,
      color: "#dc3545"
    },
    {
      icon: <FaGlobe />,
      title: "Online Registration",
      value: "www.addonsi.com/register",
      action: handleOnlineRegister,
      color: "#28a745"
    }
  ];

  return (
    <section className="section registration-section">
      <div className="container">
        <div className="registration-content">
          <div className="registration-card">
            <h2 className="registration-title">Register Now</h2>
            <p className="registration-subtitle">
              Secure your spot at the most comprehensive education and technology conference in Maharashtra
            </p>

            <div className="registration-options">
              <div className="registration-option">
                <div className="option-icon">📅</div>
                <h3 className="option-title">Conference Details</h3>
                <p className="option-description">Complete event information and venue details</p>
                <ul className="option-features">
                  <li>Date: 12 Sept 2025 (Friday)</li>
                  <li>Time: 09:30 AM to 05:30 PM</li>
                  <li>Venue: Dental College Auditorium</li>
                  <li>Location: Ajinkya D.Y. Patil University, Pune</li>
                  <li>Expected: 150+ Education & Tech Leaders</li>
                </ul>
              </div>

              <div className="registration-option featured">
                <div className="option-icon">🎯</div>
                <h3 className="option-title">What's Included</h3>
                <p className="option-description">Everything you'll get with your registration</p>
                <ul className="option-features">
                  <li>Full-day conference access</li>
                  <li>Networking opportunities</li>
                  <li>Panel discussions</li>
                  <li>Business deal sessions</li>
                  <li>Award ceremony</li>
                  <li>Campus tour</li>
                  <li>Lunch and refreshments</li>
                </ul>
              </div>
            </div>

            <div className="registration-actions">
              {contactMethods.map((method, index) => (
                <button
                  key={index}
                  className="btn btn-primary registration-btn"
                  onClick={method.action}
                >
                  {method.icon} {method.title}
                </button>
              ))}
            </div>

            <div className="registration-note">
              <h4>⚠️ Limited Seats Available!</h4>
              <p>Register early to secure your spot at this exclusive event. Don't miss out on the opportunity to connect with industry leaders and innovators.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Registration; 