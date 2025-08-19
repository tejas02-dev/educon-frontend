import React, { useState } from 'react';
import { FaBars, FaTimes, FaWhatsapp } from 'react-icons/fa';
import './Header.css';

const Header = ({ isScrolled }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    if (window.location.pathname !== "/") {
      // Redirect to home with hash
      window.location.href = `/#${sectionId}`;
    } else {
      // Already on home → just scroll
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    setIsMenuOpen(false);
  };


  const handleWhatsAppClick = () => {
    window.location.href = '/register';
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <a href='/'>Educontech-25</a>
          </div>
          
          <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
            <ul className="nav-list">
              <li><button onClick={() => scrollToSection('about')}>About</button></li>
              <li><button onClick={() => scrollToSection('agenda')}>Agenda</button></li>
              <li><button onClick={() => scrollToSection('themes')}>Themes</button></li>
              <li><button onClick={() => scrollToSection('why-attend')}>Why Attend</button></li>
              <li><button onClick={() => scrollToSection('location')}>Location</button></li>
            </ul>
          </nav>

          <div className="header-actions">
            <button className="btn btn-primary" onClick={handleWhatsAppClick}>
              Register Now
            </button>
            
            <button 
              className="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header; 