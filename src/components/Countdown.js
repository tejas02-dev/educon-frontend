import React, { useState, useEffect } from 'react';
import './Hero.css';
export const Countdown = () => {
const eventDate = new Date('2025-09-12T09:30:00').getTime();
const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = eventDate - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [eventDate]);
  return (
    <>
    <section className="countdown-section">
        <div className="container">
          <div className="countdown-content">
            <h2 className="countdown-title">Event Starts In</h2>
            <div className="countdown-timer">
              <div className="countdown-item">
                <div className="countdown-number">{timeLeft.days}</div>
                <div className="countdown-label">DAYS</div>
              </div>
              <div className="countdown-separator">:</div>
              <div className="countdown-item">
                <div className="countdown-number">{timeLeft.hours.toString().padStart(2, '0')}</div>
                <div className="countdown-label">HOURS</div>
              </div>
              <div className="countdown-separator">:</div>
              <div className="countdown-item">
                <div className="countdown-number">{timeLeft.minutes.toString().padStart(2, '0')}</div>
                <div className="countdown-label">MINUTES</div>
              </div>
              <div className="countdown-separator">:</div>
              <div className="countdown-item">
                <div className="countdown-number">{timeLeft.seconds.toString().padStart(2, '0')}</div>
                <div className="countdown-label">SECONDS</div>
              </div>
            </div>
            <p className="countdown-subtitle">Don't miss out on this transformative event!</p>
          </div>
        </div>
      </section>
      </>
  )
}

export default Countdown;