import React from 'react';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaWhatsapp, FaEnvelope, FaPhone } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/919665014700?text=Hi! I want to register for Educontech-25 conference.', '_blank');
  };

  const handleEmail = () => {
    window.open('mailto:addonsidigital@gmail.com?subject=Inquiry about Educontech-25');
  };

  const handlePhone = () => {
    window.open('tel:+919665014700');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Educontech-25</h3>
            <p>Maharashtra State Level Conference on Education–Content–Technology–AI Integration & Business</p>
            <div className="social-links">
              <a href="#" className="social-link">
                <FaFacebook />
              </a>
              <a href="#" className="social-link">
                <FaTwitter />
              </a>
              <a href="#" className="social-link">
                <FaLinkedin />
              </a>
              <a href="#" className="social-link">
                <FaInstagram />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><button onClick={() => scrollToSection('about')}>About Conference</button></li>
              <li><button onClick={() => scrollToSection('agenda')}>Agenda</button></li>
              <li><button onClick={() => scrollToSection('themes')}>Themes</button></li>
              <li><button onClick={() => scrollToSection('why-attend')}>Why Attend</button></li>
              <li><button onClick={() => scrollToSection('location')}>Location</button></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <div className="contact-item">
                <FaPhone className="contact-icon" />
                <span>9665014700 / 9665014600</span>
              </div>
              <div className="contact-item">
                <FaEnvelope className="contact-icon" />
                <span>addonsidigital@gmail.com</span>
              </div>
              <div className="contact-item">
                <FaWhatsapp className="contact-icon" />
                <span>WhatsApp Registration</span>
              </div>
            </div>
          </div>

          <div className="footer-section">
            <h4>Event Details</h4>
            <div className="event-details">
              <p><strong>Date:</strong> 12 Sept 2025</p>
              <p><strong>Time:</strong> 09:30 AM - 05:30 PM</p>
              <p><strong>Venue:</strong> Dental College Auditorium</p>
              <p><strong>Location:</strong> Ajinkya D.Y. Patil University, Pune</p>
            </div>
            <button className="btn btn-yellow footer-cta" onClick={handleWhatsApp}>
              <FaWhatsapp /> Register Now
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2025 ADDONS-i Digital. All rights reserved.</p>
            <div className="footer-bottom-links">
              <button onClick={() => scrollToSection('about')}>Privacy Policy</button>
              <button onClick={() => scrollToSection('about')}>Terms of Service</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 