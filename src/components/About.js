import React from 'react';

const About = () => {
  return (
    <>
      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>ABOUT ME</h2>
              <h3>Passionate developer creating digital solutions since 2020</h3>
              
              <p>
                I'm a full stack developer with expertise in modern web technologies. 
                I specialize in creating scalable web applications solutions 
                that deliver exceptional user experiences.
              </p>
              
              <p>
                With a strong foundation in both frontend and backend development, 
                I bring ideas to life through clean, efficient code and thoughtful design.
              </p>
              
              <p>
                I'm passionate about staying up-to-date with the latest technologies 
                and best practices in software development.
              </p>
            </div>
            <div className="about-image">
              <div className="dev-icon">
                <img src="/about.jpg" alt="SRS Logo" className="logo-icon" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="expertise">
        <div className="container">
          <p className="expertise-tagline">Building digital experiences since 2020</p>
          
          <h2>I PROVIDE THE BEST WEB DEVELOPMENT, AND UI/UX DESIGN SERVICES</h2>
          
          <div className="expertise-content">
            <div className="expertise-text">
              <h3>SHUBHAM SAROJ IS A PASSIONATE, DETAIL-ORIENTED, AND EXPERIENCED FULL STACK DEVELOPER.</h3>
              
              <div className="expertise-details">
                <div className="expertise-item">
                  <h4>Extensive knowledge and expertise in modern web technologies</h4>
                  <p>
                    Proficient in React, Node.js, TypeScript, and cloud technologies. 
                    I create scalable applications using the latest frameworks and best practices. 
                    Experience with AWS, Docker, and modern DevOps workflows ensures robust 
                    and maintainable solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
