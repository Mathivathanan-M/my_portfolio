import React from 'react';

const AboutPage = () => {
  // Your details extracted from the resume
  const name = "Me";
  const objective = "Aspiring Computer Science Engineer with strong knowledge in Full Stack Web Development (MERN Stack) and Data Structures & Algorithms. Skilled in designing and developing scalable, responsive, and user-focused web applications using modern technologies. Passionate about combining technical expertise with creative UI/UX design principles to build innovative digital solutions. Eager to contribute to a dynamic organization that values creativity, continuous learning, and impactful technology.";
  
  const education = [
    { 
      institution: "Christ The King Engineering College", 
      details: "B.E. Computer Science Engineering (GPA: 7.69)", 
      years: "2022 - 2026", 
    },
    { 
      institution: "RC Higher Secondary School, Kodaikanal", 
      details: "Higher Secondary (12th Grade - 88%)", 
      years: "2020", 
    },
    { 
      institution: "Government Higher Secondary School, Kodaikanal", 
      details: "SSLC (10th Grade - 76%)", 
      years: "2018", 
    },
  ];

  return (
    <section id="about-section" className="page-section about-card-layout">
      <h2>About {name}</h2>
      
      {/* --- Main Card Container for Objective and Summary --- */}
      <div className="about-main-card">
        
        <div className="card-header">
            <span className="header-icon">💡</span>
            <h3 className="section-title">My Professional Drive (Objective)</h3>
        </div>
        
        <p className="objective-text">
          {objective}
        </p>

        {/* Short summary for Experience/Skills Focus */}
        <div className="focus-summary">
            <p>
                **Primary Focus:** Full Stack Web Development (**MERN Stack**).
            </p>
            <p>
                **Core Strengths:** Building **scalable, responsive** applications and strong foundational knowledge in **Data Structures & Algorithms**.
            </p>
        </div>
      </div>

      {/* --- Secondary Cards: Education --- */}
      <div className="education-cards-wrapper">
        <h3 className="section-title">Academic Journey</h3>
        
        {education.map((item, index) => (
          <div key={index} className="education-card">
            <div className="card-year">{item.years}</div>
            <h4 className="card-title">{item.institution}</h4>
            <p className="card-detail">{item.details}</p>
          </div>
        ))}
      </div>
      
    </section>
  );
};

export default AboutPage;