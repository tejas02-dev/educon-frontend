import React, { useState, useEffect } from 'react';
import { FaChevronDown, FaChevronUp, FaGraduationCap, FaLaptopCode, FaChartLine, FaUsers, FaMicrophone, FaLightbulb } from 'react-icons/fa';
import './Themes.css';

const Themes = () => {
  const [expandedCard, setExpandedCard] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  // Check screen size on mount and resize
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Set all cards as expanded by default on desktop
  useEffect(() => {
    if (!isMobile) {
      setExpandedCard('all');
    } else {
      setExpandedCard(null);
    }
  }, [isMobile]);

  const themes = [
    {
      id: 'core1',
      icon: <FaGraduationCap />,
      title: "The Problem",
      subtitle: "Coaching Classes...Struggle, Success and the future!",
      shortDescription: "Panel - 1",
      fullDescription: "Coaching Class... Struggle, Success and the future!",
      topics: [
        "Education Today and Tomorrow",
        "Content Evolution",
        "NEP & the Educator's Role"
      ],
      speakers: [
        { name: "Mr. Nitin Kadam", role: "Disha Classes, Wai", image: "/images/speaker-1.jpg" },
        { name: "Mr. Bhosale", role: "Biology Classes, Beed", image: "/images/speaker-2.jpg" },
        { name: "Mr. Giridhar Bhoite", role: "Giridhar Science Academy, Phaltan", image: "/images/speaker-3.jpg" },
        { name: "Mr. Reddy", role: "Cengage Publication, India", image: "/images/speaker-4.jpg" }
      ],
      highlights: [
        "Identifying growth areas from today to tomorrow",
        "Coaching Classes as Community Builders: Making a Real Impact Beyond Results",
        "Their business and societal impact in a changing scenario",
        "Scaling Your Coaching Class 3X: Strategies for Growth with Minimal Investment",
        "The Rise of Edupreneurs: Opportunities in Education, Content & Technology"
      ]
    },
    {
      id: 'core2',
      icon: <FaLaptopCode />,
      title: "THE CORE",
      subtitle: "Foundation Pillars of education...Today and Tomorrow",
      shortDescription: "Panel - 2",
      fullDescription: "Technology in Education & Edu-Con-Tech Integration",
      topics: [
        "AI, smartphones, and digital tools in learning",
        "Edu-Con-Tech Integration",
        "ADDONS-i & scalable coaching businesses"
      ],
      speakers: [
        { name: "Dr. Ravi Ahuja", role: "Principal", image: "/images/speaker-5.jpg" },
        { name: "Dr. Kiran Desale", role: "Writer, Competitive exam Coach", image: "/images/speaker-6.jpg" },
        { name: "Mr. Jignesh Furia", role: "Nirali Publication, India", image: "/images/speaker-7.jpg" },
        { name: "Dr. Sammer Ahire", role: "Principal", image: "/images/speaker-8.jpg" }
      ],
      highlights: [
        "Leveraging AI, smartphones, and digital tools",
        "From Pen & Paper to Pixels",
        "Teacher or Tech? Striking the Right Balance in Modern Classrooms",
        "The imperative for integrating education, content, and technology",
        "ADDONS-i & Beyond: Building a Scalable, Tech-Enabled Coaching Business"
      ]
    },
    {
      id: 'core3',
      icon: <FaChartLine />,
      title: "THE SOLUTION: EDUCONTECH INTEGRATION",
      subtitle: "Statusco, Need, Impact, & Business Opportunities",
      shortDescription: "Panel - 3",
      fullDescription: "Statusco, Need, Impact, & Business Opportunities",
      topics: [
        "Opportunities in Edu-Con-Tech",
        "The societal role of coaching classes",
        "3X business scaling strategies & Edupreneurship"
      ],
      speakers: [
        { name: "Mr. Vivek Sawant", role: "Entrepreneur", image: "/images/speaker-9.jpg" },
        { name: "Mr. Bhagwan Gawai", role: "Businessman UAE & India", image: "/images/speaker-10.jpg" },
        { name: "Mr. Shrivastav", role: "Cengage Publication, India", image: "/images/speaker-11.jpg" },
        { name: "Dr. Ravi Ahuja", role: "Skill & Educationist", image: "/images/speaker-12.jpg" }
      ],
      highlights: [
        "Identifying growth areas from today to tomorrow",
        "Coaching Classes as Community Builders: Making a Real Impact Beyond Results",
        "Their business and societal impact in a changing scenario",
        "Scaling Your Coaching Class 3X: Strategies for Growth with Minimal Investment",
        "The Rise of Edupreneurs: Opportunities in Education, Content & Technology"
      ]
    }
  ];

  const toggleCard = (cardId) => {
    // Only allow toggling on mobile screens
    if (isMobile) {
      setExpandedCard(expandedCard === cardId ? null : cardId);
    }
  };

  const isCardExpanded = (cardId) => {
    if (!isMobile) {
      return true; // Always expanded on desktop
    }
    return expandedCard === cardId;
  };

  return (
    <section id="themes" className="section themes-section">
      <div className="container">
        <h2 className="section-title">Key Themes & Discussions</h2>
        <p className="section-subtitle">
          Three core panels that will shape the future of education and business integration
        </p>

        <div className="themes-grid">
          {themes.map((theme) => (
            <div key={theme.id} className={`theme-card ${isCardExpanded(theme.id) ? 'expanded' : ''}`}>
              <div className="theme-header" onClick={() => toggleCard(theme.id)}>
                <div className="theme-header-content">
                  <div className="theme-badge">
                    <span>{theme.shortDescription}</span>
                  </div>
                  <div className="theme-main-title">
                    <h3>{theme.title}</h3>
                    <p className="theme-subtitle">{theme.subtitle}</p>
                  </div>
                </div>
                <div className="theme-toggle">
                  {isCardExpanded(theme.id) ? <FaChevronUp /> : <FaChevronDown />}
                </div>
              </div>
              
              <div className="theme-details">
                <div className="theme-content-grid">
                  <div className="theme-speakers">
                    <h4><FaUsers /> Panel Speakers</h4>
                    <div className="speakers-grid">
                      {theme.speakers.map((speaker, index) => (
                        <div key={index} className="speaker-item">
                          <div className="speaker-image">
                            <div className="image-placeholder">
                              <span>{speaker.name.split(' ').map(n => n[0]).join('')}</span>
                            </div>
                          </div>
                          <div className="speaker-info">
                            <h5>{speaker.name}</h5>
                            <p>{speaker.role}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="theme-highlights">
                    <h4><FaLightbulb /> Key Highlights</h4>
                    <div className="highlights-list">
                      {theme.highlights.map((highlight, index) => (
                        <div key={index} className="highlight-item">
                          <span className="highlight-bullet">•</span>
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Themes; 