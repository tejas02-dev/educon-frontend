import React, { useState, useEffect } from 'react';
import './Speaker.css';
import { FaWhatsapp } from 'react-icons/fa';

const Speakers = () => {
    const handleRegisterClick = () => {
        window.open('https://wa.me/919665014700?text=Hi! I want to register for Educontech-25 conference.', '_blank');
      };
    const inaugurationSpeakers = [
        {
          name: "Dr. Rakesh Jain",
          title: "Vice Chairman",
          organization: "Ajinkya D.Y. Patil University",
          expertise: "Education Leadership & Innovation",
          image: "images/mr-rakesh-jain.jpg"
        },
        {
          name: "Dr. Sudhakar Shinde",
          title: "Registrar",
          organization: "Ajinkya D.Y. Patil University",
          expertise: "Academic Excellence & Research",
          image: "images/dr-sudhakar-shinde.jpg"
        },
        {
          name: "Achyut Godbole",
          title: "Techie, Renowned Writer",
          organization: "",
          expertise: "Technology & Digital Transformation",
          image: "images/achyut-godbole.jpg"
        },
        {
          name: "Mr. Girish Gandhi",
          title: "Co-founder",
          organization: "Creepon Edutech Pvt. Ltd.",
          expertise: "Policy & Educational Reform",
          image: ""
        },
        {
          name: "Deepak Sir",
          title: "CEO",
          organization: "Creepon Edutech Pvt. Ltd.",
          expertise: "AI & Future Technologies",
          image: ""
        }
      ];

      return(
        <section className="section speakers-section">
            <div className="container">
                <div className="speaker-grid">
                    <div className="speaker-card card-1">
                        <h3>Inauguration Speakers</h3>
                        <button className="btn btn-green hero-btn primary-btn" onClick={handleRegisterClick}>
                            <FaWhatsapp /> Register Now
                        </button>
                    </div>
                    {inaugurationSpeakers.map((speaker, index) => (
                    <div className="speaker-card" key={index}>
                      <div className="speaker-image">
                        {speaker.image?(<img src={speaker.image} alt={speaker.name} />):(
                            <div className="image-placeholder">
                              <span>{speaker.name.split(' ').map(n => n[0]).join('')}</span>
                            </div>
                          )}
                      </div>
                      <div className="speaker-info">
                        <h3>{speaker.name}</h3>
                        <p>{speaker.title}</p>
                        <p>{speaker.organization}</p>
                      </div>
                    </div>
                  ))}
                </div>
            </div>
        </section>
      )
}
export default Speakers; 
