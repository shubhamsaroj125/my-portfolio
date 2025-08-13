import React from 'react';

const Services = () => {
  return (
    <section id="services" className="services">
      <div className="container">
        <h2>MY SERVICES</h2>
        
        <div className="services-grid">
          <div className="service-card">
            <div className="service-image frontend-bg">
              <span className="service-icon">🎨</span>
            </div>
            <h3>FRONTEND</h3>
            <ul>
              <li>React.js & Next.js development</li>
              <li>Responsive web design</li>
              <li>Modern UI/UX implementation</li>
            </ul>
          </div>
          
          <div className="service-card">
            <div className="service-image backend-bg">
              <span className="service-icon">⚙️</span>
            </div>
            <h3>BACKEND</h3>
            <ul>
              <li>Java Spring Boot APIs</li>
              <li>Database design & optimization</li>
              <li>AWS Cloud deployment & scaling</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
