import React from 'react';
import { FaMapMarkerAlt, FaDirections, FaPhone, FaGlobe } from 'react-icons/fa';
import './Location.css';

const Location = () => {
  const handleDirections = () => {
    const address = encodeURIComponent('Ajinkya D.Y. Patil University, Near Lohegaon Charholi, Pune, Maharashtra');
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${address}`, '_blank');
  };

  const handlePhone = () => {
    window.open('tel:+919665014700');
  };

  const handleWebsite = () => {
    window.open('https://www.addonsi.com', '_blank');
  };

  return (
    <section id="location" className="section location-section">
      <div className="container">
        <h2 className="section-title">Location & Venue</h2>
        <p className="section-subtitle">
          Join us at the prestigious Ajinkya D.Y. Patil University campus
        </p>

        <div className="location-grid">
          <div className="location-info">
            <div className="venue-card">
              <div className="venue-header">
                <FaMapMarkerAlt className="venue-icon" />
                <h3>Dental College Auditorium</h3>
              </div>
              <p className="venue-subtitle">Ajinkya D.Y. Patil University</p>
              
              <div className="venue-details">
                <div className="detail-item">
                  <strong>Address:</strong>
                  <p>Near Lohegaon Charholi, Pune, Maharashtra</p>
                </div>
                
                <div className="detail-item">
                  <strong>Conference Hall:</strong>
                  <p>Dental College Auditorium (Main Venue)</p>
                </div>
                
                <div className="detail-item">
                  <strong>Capacity:</strong>
                  <p>200+ attendees</p>
                </div>
                
                <div className="detail-item">
                  <strong>Facilities:</strong>
                  <p>Modern AV equipment, comfortable seating, networking areas</p>
                </div>
              </div>

              <div className="venue-actions">
                <button className="btn btn-primary" onClick={handleDirections}>
                  <FaDirections /> Get Directions
                </button>
                <button className="btn btn-secondary" onClick={handlePhone}>
                  <FaPhone /> Contact Us
                </button>
                {/* <button className="btn btn-secondary" onClick={handleWebsite}>
                  <FaGlobe /> Visit Website
                </button> */}
              </div>
            </div>

            <div className="transport-info">
              <h3>Getting There</h3>
              <div className="transport-options">
                <div className="transport-item">
                  <h4>🚗 By Car</h4>
                  <p>Well-connected via major roads. Ample parking available on campus.</p>
                </div>
                <div className="transport-item">
                  <h4>🚌 By Bus</h4>
                  <p>Multiple bus routes connect to the university area.</p>
                </div>
                <div className="transport-item">
                  <h4>🚕 By Taxi</h4>
                  <p>Easy access via ride-sharing services or local taxis.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="location-map">
            <div className="map-container">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4553.838888812512!2d73.9091203464892!3d18.622800596431357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c71e08905091%3A0x51ca0d931361c1bc!2sAjeenkya%20DY%20Patil%20University!5e1!3m2!1sen!2sin!4v1754246021095!5m2!1sen!2sin" width="100%" height="500" style={{ border: 0 }} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Ajinkya D.Y. Patil University Location" ></iframe>
            </div>
            
            <div className="map-overlay">
              <div className="overlay-content">
                <FaMapMarkerAlt className="overlay-icon" />
                <div>
                  <h4>Conference Venue</h4>
                  <p>Dental College Auditorium<br/>Ajinkya D.Y. Patil University</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location; 