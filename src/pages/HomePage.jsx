import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <section id="home-content" className="page-section">
      
      <div className="hero-section">
        {/* --- IMAGE ADDED HERE --- */}
        <div className="profile-image-container">
          {/* Replace 'path/to/your/profile.jpg' with the actual path to your image */}
          {/* You can place images in src/assets/ and import them, or directly reference a public path */}
          <img 
            src="/src/assets/4.jpeg" // <--- UPDATE THIS PATH
            alt="Your Name - Profile" 
            className="profile-image" 
          />
        </div>
        {/* --- END IMAGE --- */}

        <p className="greeting">Hi, my name is</p>
        
        <h1 className="name-title">Mathivathanan M</h1>
        
        <h2 className="tagline">I build things for the web.</h2>
        
        <p className="description-summary">
          I am a  Full Stack Developer specializing in creating efficient, accessible, 
          and user-friendly digital experiences. My core focus is on React and the MERN stack.
        </p>
        
        <div className="cta-buttons">
          <Link to="/projects" className="cta-primary">View My Work</Link>
          <Link to="/contact" className="cta-secondary">Hire Me</Link>
        </div>
      </div>

      <div className="quick-about-section">
        <h3>A Little More About Me</h3>
        <p>
          Since starting my journey, I have had the privilege of working on various projects, from small business websites to large-scale enterprise applications. I am passionate about clean code, continuous learning, and delivering impactful results.
        </p>
        <Link to="/about" className="link-text">Read the full story &rarr;</Link>
      </div>
      
    </section>
  );
};

export default HomePage;