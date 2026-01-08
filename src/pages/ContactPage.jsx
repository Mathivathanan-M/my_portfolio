import React from 'react';

const ContactPage = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would connect this to Formspree, EmailJS, or a backend API.
    alert('Form Submission (Placeholder) - Replace with real backend logic!');
  };

  // Your Contact Information from the resume
  const contactInfo = {
    location: "Coimbatore",
    phone: "9342465953",
    email: "mathivathananmathil7@gmail.com",
    linkedin: "https://www.linkedin.com/in/m-mathivathanan-98-4bb0300",
    github: "https://github.com/Mathivathanan-M",
  };

  return (
    <section id="contact-section" className="page-section simple-contact-design">
      <h2>Get In Touch</h2>
      <p className="contact-intro-simple">
        I am available for freelance work and new opportunities. Feel free to reach out via the form below or contact me directly.
      </p>

      {/* Two-column container: Form on left, Details on right */}
      <div className="contact-flex-container">
        
        {/* --- 1. Contact Form (Left Side) --- */}
        <form onSubmit={handleSubmit} className="simple-contact-form">
          <div className="form-group-simple">
            <label htmlFor="name">Name:</label>
            <input type="text" id="name" name="name" required placeholder="Your Full Name" />
          </div>
          <div className="form-group-simple">
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" name="email" required placeholder="your.email@example.com" />
          </div>
          <div className="form-group-simple">
            <label htmlFor="subject">Subject:</label>
            <input type="text" id="subject" name="subject" placeholder="Project Inquiry / Job Opportunity" />
          </div>
          <div className="form-group-simple">
            <label htmlFor="message">Message:</label>
            <textarea id="message" name="message" rows="5" required placeholder="How can I help you?"></textarea>
          </div>
          <button type="submit" className="simple-submit-button">Send Message</button>
        </form>

        {/* --- 2. Contact Info (Right Side) --- */}
        <div className="simple-contact-details">
          <h3>Direct Contact</h3>
          
          <div className="contact-detail-simple">
            <span className="icon">📍</span>
            <p>{contactInfo.location}</p>
          </div>
          <div className="contact-detail-simple">
            <span className="icon">📞</span>
            <p><a href={`tel:${contactInfo.phone}`}>{contactInfo.phone}</a></p>
          </div>
          <div className="contact-detail-simple">
            <span className="icon">📧</span>
            <p><a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></p>
          </div>
          
          <h3 style={{ marginTop: '30px' }}>Social Links</h3>
          <div className="social-links-simple">
            <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="social-link-simple">
              <span className="icon">🔗</span> LinkedIn
            </a>
            <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="social-link-simple">
              <span className="icon">🐙</span> GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;