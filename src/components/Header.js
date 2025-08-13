import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="top-bar">
        <div className="container">
          <span className="availability">ALWAYS OPEN! Available 24/7</span>
          <span className="phone">CONTACT NOW! shubhamsaroj125@gmail.com</span>
        </div>
      </div>
      
      <nav className="navbar">
        <div className="container">
          <div className="nav-brand">
            <div className="logo">
              <img src="/profile.jpg" alt="SRS Logo" className="logo-icon" />
              <div>
                <h2>SHUBHAM SAROJ</h2>
                <p>Full Stack Developer</p>
              </div>
            </div>
          </div>
          <div className="nav-menu-container">
            <button className="mobile-menu-toggle" onClick={toggleMenu}>
              ☰
            </button>
            <ul className={`nav-menu ${isMenuOpen ? 'nav-menu-open' : ''}`}>
              <li><a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a></li>
              <li><a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a></li>
              <li><a href="#about" onClick={() => setIsMenuOpen(false)}>About</a></li>
              <li><a href="#portfolio" onClick={() => setIsMenuOpen(false)}>Portfolio</a></li>
              {/* <li><a href="#testimonials" onClick={() => setIsMenuOpen(false)}>Testimonials</a></li> */}
              <li><a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
