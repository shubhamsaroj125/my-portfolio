import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      quote: "John delivered an exceptional e-commerce platform that exceeded our expectations. His attention to detail and technical expertise made our project a huge success.",
      author: {
        name: "Sarah Johnson",
        position: "CEO, TechStart Inc.",
        avatar: "👩‍💼"
      }
    },
    {
      id: 2,
      quote: "Working with John was fantastic. He created a beautiful mobile app that our users love. Professional, reliable, and delivers on time every time.",
      author: {
        name: "Michael Chen",
        position: "CTO, InnovateLab",
        avatar: "👨‍💻"
      }
    },
    {
      id: 3,
      quote: "Outstanding work on our company website. Modern design, perfect functionality, and excellent communication throughout the project. Highly recommended!",
      author: {
        name: "Emily Rodriguez",
        position: "Marketing Director, CreativeAgency",
        avatar: "👩‍🎨"
      }
    }
  ];

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <h2>WHAT CLIENTS SAY</h2>
        <p className="testimonials-subtitle">Don't just take my word for it</p>
        
        <div className="testimonials-grid">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-content">
                <div className="quote-icon">"</div>
                <p>{testimonial.quote}</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.author.avatar}</div>
                <div className="author-info">
                  <h4>{testimonial.author.name}</h4>
                  <span>{testimonial.author.position}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
