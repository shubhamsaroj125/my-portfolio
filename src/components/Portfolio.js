import React from 'react';

const Portfolio = () => {
  const portfolioItems = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with payment integration and admin dashboard.",
      technologies: "React • Node.js • MongoDB",
      icon: "🛒",
      links: {
        demo: "#",
        github: "#"
      }
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Cross-platform mobile app for team collaboration and project management.",
      technologies: "React Native • Firebase",
      icon: "📱",
      links: {
        demo: "#",
        store: "#"
      }
    },
    {
      id: 3,
      title: "Creative Portfolio",
      description: "Modern, responsive portfolio website with smooth animations and interactions.",
      technologies: "React • CSS3 • Responsive",
      icon: "🎨",
      links: {
        demo: "#",
        github: "#"
      }
    },
    {
      id: 4,
      title: "Analytics Dashboard",
      description: "Real-time data visualization dashboard with interactive charts and reports.",
      technologies: "React • D3.js • API Integration",
      icon: "📊",
      links: {
        demo: "#",
        github: "#"
      }
    }
  ];

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <h2>MY PORTFOLIO</h2>
        <p className="portfolio-subtitle">Check out some of my recent projects</p>
        
        <div className="portfolio-grid">
          {portfolioItems.map(item => (
            <div key={item.id} className="portfolio-item">
              <div className="portfolio-image">
                <div className="project-icon">{item.icon}</div>
                <div className="portfolio-overlay">
                  <h4>{item.title}</h4>
                  <p>{item.technologies}</p>
                  <div className="portfolio-links">
                    <a href={item.links.demo} className="portfolio-link">
                      {item.links.store ? 'App Store' : 'View Project'}
                    </a>
                    <a href={item.links.github || item.links.store} className="portfolio-link">
                      {item.links.github ? 'GitHub' : 'More Info'}
                    </a>
                  </div>
                </div>
              </div>
              <div className="portfolio-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
