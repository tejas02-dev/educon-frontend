import React from 'react';
import { FaUsers, FaChalkboardTeacher, FaHandshake, FaTrophy } from 'react-icons/fa';
import './About.css';

const About = () => {
  const stats = [
    {
      icon: <FaUsers />,
      number: "150+",
      label: "Attendees"
    },
    {
      icon: <FaChalkboardTeacher />,
      number: "Tech & Education",
      label: "Panels"
    },
    {
      icon: <FaHandshake />,
      number: "One-on-One",
      label: "Business Deals"
    },
    {
      icon: <FaTrophy />,
      number: "Award",
      label: "Ceremony"
    }
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">About the Conference</h2>
            <p className="about-description">
              Bridging education, content, and technology with real-world business applications. 
              Join us for a transformative day where industry leaders, educators, and technology 
              innovators come together to explore the future of education and business integration.
            </p>
          </div>

          {/* <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">
                  {stat.icon}
                </div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div> */}

          <div className="about-highlights">
            <div className="highlight-card">
              <h3>Education & Technology Integration</h3>
              <p>Explore how modern technology is reshaping educational methodologies and creating new opportunities for growth.</p>
            </div>
            <div className="highlight-card">
              <h3>Business Networking</h3>
              <p>Connect with industry leaders, educators, and entrepreneurs for potential collaborations and partnerships.</p>
            </div>
            <div className="highlight-card">
              <h3>Innovation Showcase</h3>
              <p>Discover cutting-edge solutions and strategies that are driving the future of education and business.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About; 