import React, { useState } from 'react';
import { FaClock, FaSun, FaCloud, FaTrophy, FaHandshake } from 'react-icons/fa';
import './Agenda.css';

const Agenda = () => {
  const [activeTab, setActiveTab] = useState('morning');

  const agendaData = {
    morning: {
      icon: <FaSun />,
      title: "Morning Session",
      sessions: [
        { time: "09:30-10:00", title: "Registration, Breakfast, Networking" },
        { time: "10:00-11:00", title: "Inauguration (VC ADYPU + Guest)" },
        { time: "11:00-12:00", title: "Panel-1: Coaching Classes Only" },
        { time: "12:00-12:30", title: "Creepon Presentation: ADDONS-i" }
      ]
    },
    midday: {
      icon: <FaCloud />,
      title: "Midday Session",
      sessions: [
        { time: "12:30-13:30", title: "Panel-2: School, Junior Colleges, and Educationists" },
        { time: "13:30-14:15", title: "Lunch Break" }
      ]
    },
    afternoon: {
      icon: <FaClock />,
      title: "Afternoon Session",
      sessions: [
        { time: "14:15-14:25", title: "Class Owners Talks" },
        { time: "14:25-14:45", title: "Creepon Presentation: Business Ganimi" },
        { time: "14:45-15:45", title: "Panel-3: Business and Tech Leaders" }
      ]
    },
    closing: {
      icon: <FaTrophy />,
      title: "Closing and Networking",
      sessions: [
        { time: "15:45-17:00", title: "Award Ceremony" },
        { time: "17:00-17:15", title: "Tea and Snacks" },
        { time: "17:15-18:00", title: "Business Deals: One-on-One (MOU, Offers, OnBoarding)" },
        { time: "18:00-18:30", title: "Campus Tour and Networking" }
      ]
    }
  };

  return (
    <section id="agenda" className="section agenda-section">
      <div className="container">
        <h2 className="section-title">Conference Agenda</h2>
        <p className="section-subtitle">
          A comprehensive day of learning, networking, and business opportunities
        </p>

        <div className="agenda-container">
          <div className="agenda-tabs">
            {Object.entries(agendaData).map(([key, data]) => (
              <button
                key={key}
                className={`agenda-tab ${activeTab === key ? 'active' : ''}`}
                onClick={() => setActiveTab(key)}
              >
                <span className="tab-icon">{data.icon}</span>
                <span className="tab-title">{data.title}</span>
              </button>
            ))}
          </div>

          <div className="agenda-content">
            <div className="session-header">
              <h3>{agendaData[activeTab].title}</h3>
            </div>
            
            <div className="sessions-list">
              {agendaData[activeTab].sessions.map((session, index) => (
                <div key={index} className="session-item">
                  <div className="session-time">{session.time}</div>
                  <div className="session-title">{session.title}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="agenda-highlights">
          <div className="highlight-item">
            <FaHandshake className="highlight-icon" />
            <span>One-on-One Business Deals</span>
          </div>
          <div className="highlight-item">
            <FaTrophy className="highlight-icon" />
            <span>Award Ceremony</span>
          </div>
          <div className="highlight-item">
            <FaClock className="highlight-icon" />
            <span>Networking Opportunities</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Agenda; 