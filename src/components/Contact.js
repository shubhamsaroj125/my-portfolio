import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your message has been sent. I'll get back to you soon.`);
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  const contactDetails = [
    {
      icon: "📍",
      title: "Location",
      value: "Pune, Maharashtra, India"
    },
    {
      icon: "📧",
      title: "Email",
      value: "shubhamsaroj125@gmail.com"
    },
    {
      icon: "📱",
      title: "Phone",
      value: "+91 8830736139"
    }
  ];

  const socialLinks = [
    { icon: "💼", text: "LinkedIn", url: "https://www.linkedin.com/in/shubham-saroj-24167918b/" },
    { icon: "📂", text: "GitHub", url: "https://github.com/c-shubham-saroj" },
    { icon: "🐦", text: "Twitter", url: "https://x.com/shubham07311258?s=11" }
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-content">
          <div className="contact-info">
            <h2>GET IN TOUCH</h2>
            <p className="contact-subtitle">Ready to start your next project?</p>
            
            <div className="contact-details">
              {contactDetails.map((detail, index) => (
                <div key={index} className="contact-item">
                  <span className="contact-icon">{detail.icon}</span>
                  <div>
                    <h4>{detail.title}</h4>
                    <p>{detail.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a key={index} href={social.url} className="social-link" target="_blank" rel="noopener noreferrer">
                  {social.icon} {social.text}
                </a>
              ))}
            </div>
          </div>

          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input 
                  type="text" 
                  name="name"
                  placeholder="Your Name" 
                  value={formData.name}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              
              <div className="form-group">
                <input 
                  type="email" 
                  name="email"
                  placeholder="Your Email" 
                  value={formData.email}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              
              <div className="form-group">
                <input 
                  type="text" 
                  name="subject"
                  placeholder="Subject" 
                  value={formData.subject}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              
              <div className="form-group">
                <textarea 
                  name="message"
                  placeholder="Your Message" 
                  rows="5" 
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
