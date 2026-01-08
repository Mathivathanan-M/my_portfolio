import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="main-footer">
      <p>&copy; {currentYear} [Your Name]. All rights reserved.</p>
      <div className="social-links">
        {/* Add links to LinkedIn, GitHub, etc. */}
        <a href="#linkedin" aria-label="LinkedIn">LinkedIn</a>
        <a href="#github" aria-label="GitHub">GitHub</a>
      </div>
    </footer>
  );
};

export default Footer;