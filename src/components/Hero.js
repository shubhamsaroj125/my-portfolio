import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="location">
              <span className="location-icon">📍</span>
              <div>
                <strong>Pune, Maharashtra, India</strong>
                <br />
                <span>Available for Remote & On-site Projects</span>
              </div>
            </div>
            
            <h1>FULL STACK WEB DEVELOPMENT SERVICES, SINCE 2020</h1>
            
            <a href="#contact" className="cta-button">GET IN TOUCH</a>
          </div>
          <div className="hero-image">
            <div className="code-icon">
              <img src="/hero.jpg" alt="SRS Logo" className="logo-icon" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
