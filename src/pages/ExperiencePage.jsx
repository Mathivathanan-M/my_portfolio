import React from 'react';

const experienceData = [
  {
    title: 'Full Stack Developer Internship',
    company: 'Nxtlogic Software Solution',
    location: 'Coimbatore',
    duration: 'Certified Experience',
    icon: '🛠️',
    description: [
      "Designed and developed responsive web pages using HTML, CSS, and JavaScript.",
      "Gained hands-on experience in UI layout design, color theory, and typography.",
      "Collaborated with mentors to enhance user interface and navigation flow.",
      "Improved understanding of web standards, accessibility, and responsive design principles.",
      "Learned to use tools like Figma and Canva for prototype design and visual enhancements.",
    ],
    certification: "Internship-related Full Stack Developer certificate",
  },
];

const ExperiencePage = () => {
  return (
    // Changed class name to reflect the card layout
    <section id="experience-section" className="page-section experience-card-layout">
      <h2>Professional Experience</h2>
      <p className="experience-intro">
        Practical exposure in Full Stack Development, focusing on creating responsive and user-friendly web solutions.
      </p>

      <div className="experience-cards-container">
        {experienceData.map((item, index) => (
          <div key={index} className="experience-card">
            
            <div className="card-header-exp">
              <span className="card-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <span className="duration-badge">{item.duration}</span>
            </div>
            
            <p className="company-info-exp">
              <span className="company-name">{item.company}</span> | 
              <span className="location">{item.location}</span>
            </p>
            
            <ul className="responsibilities-list">
              {item.description.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>

            <p className="certification-note">
              *Reference: {item.certification}
            </p>
          </div>
        ))}

        {/* Placeholder Card for future entries */}
        <div className="experience-card future-card-style">
            <div className="card-header-exp">
              <span className="card-icon">⏳</span>
              <h3>Looking for Next Opportunity</h3>
              <span className="duration-badge">Present</span>
            </div>
            <p className="company-info-exp">
               Eager to apply MERN stack skills and DSA knowledge in a challenging, dynamic role.
            </p>
        </div>
        
      </div>
    </section>
  );
};

export default ExperiencePage;