import React from 'react';

const Footer = () => {
  const navigationLinks = [
    { text: "Home", href: "#home" },
    { text: "Services", href: "#services" },
    { text: "About", href: "#about" },
    { text: "Portfolio", href: "#portfolio" },
    { text: "Contact", href: "#contact" }
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <img src="/profile.jpg" alt="SRS Logo" className="logo-icon" />
            <div>
              <h3>SHUBHAM SAROJ</h3>
              <p>Full Stack Developer</p>
            </div>
          </div>
          
          <div className="footer-links">
            {navigationLinks.map((link, index) => (
              <a key={index} href={link.href}>{link.text}</a>
            ))}
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Shubham Saroj. All rights reserved. Built with React.js</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
