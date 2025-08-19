import React, { useState, useEffect } from 'react';
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaWhatsapp, FaHandshake, FaChevronLeft, FaChevronRight, FaMicrophone } from 'react-icons/fa';
import './Hero.css';
import { BackgroundBeams } from "../components/ui/backgroundbeams";
const Hero = () => {
  const [currentSpeakerIndex, setCurrentSpeakerIndex] = useState(0);

  const handleRegisterClick = () => {
    window.open('https://wa.me/919665014700?text=Hi! I want to register for Educontech-25 conference.', '_blank');
  };

  const handleOnlineRegister = () => {
    window.open('/register', '_blank');
  };


  // Auto-advance speaker slides
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSpeakerIndex((prev) => (prev + 1) % inaugurationSpeakers.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (window.location.hash) {
      const sectionId = window.location.hash.replace("#", "");
      const element = document.getElementById(sectionId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 200); // delay so DOM is ready
      }
    }
  }, []);

  const inaugurationSpeakers = [
    {
      name: "Dr. Rakesh Jain",
      title: "Vice Chairman",
      organization: "Ajinkya D.Y. Patil University",
      image: "/images/speaker-1.jpg"
    },
    {
      name: "Dr. Sudhakar Shinde",
      title: "Registrar",
      organization: "Ajinkya D.Y. Patil University",
      image: "/images/speaker-2.jpg"
    },
    {
      name: "Achyut Godbole",
      title: "Techie, Renowned Writer",
      image: "/images/speaker-3.jpg"
    },
    {
      name: "Mr. Girish Gandhi",
      title: "Co-Founder",
      organization: "Creepon Edutech Pvt. Ltd.",
      image: "/images/speaker-3.jpg"
    },
    {
      name: "Deepak Sir",
      title: "CEO",
      organization: "Creepon Edutech Pvt. Ltd.",
      image: "/images/speaker-3.jpg"
    }
  ];

  const nextSpeaker = () => {
    setCurrentSpeakerIndex((prev) => (prev + 1) % inaugurationSpeakers.length);
  };

  const prevSpeaker = () => {
    setCurrentSpeakerIndex((prev) => (prev - 1 + inaugurationSpeakers.length) % inaugurationSpeakers.length);
  };

  return (
    <>
      <section className="hero">
        <div className="hero-background">
          <div className="hero-overlay"></div>
          <div className="hero-pattern"></div>
          <BackgroundBeams />
        </div>
        
        <div className="hero-container">
          <div className="hero-content">
            {/* Left Side - Main Content */}
            <div className="hero-left">
              {/* Collaboration Logos */}
              <div className="collaboration-section">
                <div className="collaboration-text">
                  <FaHandshake className="collaboration-icon" />
                  <span>In Collaboration with</span>
                </div>
                <div className="logo-container">
                  <div className="logo-item">
                    <img src="/images/ADYPU-logo.webp" alt="Ajinkya D.Y. Patil University" className="partner-logo" />
                    <span className="logo-label">Ajinkya D.Y. Patil University</span>
                  </div>
                  <div className="logo-divider">
                    <span>&</span>
                  </div>
                  <div className="logo-item">
                    <img src="/images/addonsi-logo.png" alt="ADDONS-i" className="partner-logo" />
                    <span className="logo-label">ADDONS-i</span>
                  </div>
                </div>
              </div>

              <div className="hero-text">
                <div className="event-badge">
                  <span>Maharashtra State Level Conference</span>
                </div>
                
                <h1 className="hero-title">
                  <span className="gradient-text">Educontech-25</span>
                </h1>
                
                <h2 className="hero-subtitle">
                  Education–Content–Technology–AI Integration & Business
                </h2>
                
                <div className="hero-highlight">
                  <span>Transforming Education Through Technology & Innovation</span>
                </div>
                
                <div className="hero-details">
                  <div className="detail-item">
                    <FaCalendarAlt className="detail-icon" />
                    <span>12 Sept 2025 (Friday)</span>
                  </div>
                  <div className="detail-item">
                    <FaClock className="detail-icon" />
                    <span>09:30 AM to 05:30 PM</span>
                  </div>
                  <div className="detail-item">
                    <FaMapMarkerAlt className="detail-icon" />
                    <span>Dental College Auditorium, Ajinkya D.Y. Patil University, Near Lohegaon Charholi, Pune</span>
                  </div>
                </div>

                <div className="hero-actions">
                  <button className="btn btn-green hero-btn primary-btn" onClick={handleRegisterClick}>
                    <FaWhatsapp /> Register Now
                  </button>
                  <button className="btn btn-secondary hero-btn secondary-btn" onClick={handleOnlineRegister}>
                    Register Online
                  </button>
                </div>
              </div>
            
            </div>
          </div>
        </div>
      </section>

    </>
  );
};

export default Hero; 