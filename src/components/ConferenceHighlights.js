import React from 'react';
import { 
  FaUsers, 
  FaUserTie, 
  FaUserGraduate, 
  FaChalkboardTeacher, 
  FaHandshake, 
  FaAward, 
  FaRobot, 
  FaBusinessTime,
  FaUniversity 
} from "react-icons/fa";
import { LuUsers2, LuTrophy, LuGraduationCap } from "react-icons/lu"; // lucide-react examples

import './ConferenceHighlights.css';

const ConferenceHighlights = () => {
    const stats = [
    {
        icon: <FaUserTie />, // suits "Renowned Personalities & Businessmen"
        number: "10+",
        label: "Renowned Personalities and Businessmen as Speakers"
    },
    {
        icon: <FaUserGraduate />, // educationists, experts
        number: "20+",
        label: "Educationists, Experts, Publishers, Successful Coaching Class Owners as Speakers"
    },
    {
        icon: <LuUsers2 />, // large group / coaching class owners
        number: "200+",
        label: "Coaching Class Owners"
    },
    {
        icon: <FaChalkboardTeacher />, // teachers and experts
        number: "50+",
        label: "PMCB Teachers and Experts"
    },
    {
        icon: <FaUniversity />, // principals & chairmen collaboration
        number: "20+",
        label: "Junior College Principals and Chairmen"
    },
    {
        icon: <FaRobot />, // AI experts & techies
        number: "10+",
        label: "AI Experts, Techies and Digital Marketers"
    },
    {
        icon: <FaHandshake />, // business collaborations / MOUs
        number: "300+",
        label: "Collaborations and Business MOU's"
    },
    {
        icon: <FaAward />, // awards
        number: "30+",
        label: "Educational and Business Awards"
    }
    ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">Conference Highlights</h2>
          </div>

          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">
                  {stat.icon}
                </div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConferenceHighlights; 