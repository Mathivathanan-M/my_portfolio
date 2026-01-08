import React from 'react';
// Import the component used to display individual skills
import SkillCard from '../components/SkillCard.jsx'; 

// Comprehensive data structure for skills categories - UPDATED based on your Resume
const skillsData = [
  {
    category: 'Programming Languages & DSA',
    skills: [
      // From Resume: Programming Languages: JavaScript, Python, C, Data structure and algorithm
      { name: 'JavaScript', level: 'Proficient' },
      { name: 'Python', level: 'Intermediate' },
      { name: 'C', level: 'Intermediate' },
      { name: 'Data Structures & Algorithms', level: 'Proficient' },
    ],
  },
  {
    category: 'Web Development (MERN Stack)',
    skills: [
      // From Resume: Web Development: MERN Stack (MongoDB. Express.js, React.js, Node.js), HTML, CSS
      { name: 'React.js', level: 'Advanced' },
      { name: 'Node.js', level: 'Advanced' },
      { name: 'Express.js', level: 'Advanced' },
      { name: 'MongoDB', level: 'Proficient' },
      { name: 'HTML', level: 'Expert' },
      { name: 'CSS', level: 'Expert' },
    ],
  },
  {
    category: 'Databases & Tools',
    skills: [
      // From Resume: Databases: MongoDB, MySQL
      { name: 'MongoDB', level: 'Proficient' },
      { name: 'MySQL', level: 'Intermediate' },
      // Tools mentioned in Experience/Certifications
      { name: 'Figma', level: 'Intermediate' },
      { name: 'Canva', level: 'Proficient' },
      { name: 'Git & GitHub', level: 'Proficient' },
    ],
  },
  {
    category: 'Soft Skills & Others',
    skills: [
        // From Resume: Soft Skills: Problem Solving. Team Collaboration, Time Management, Leadership, Creativity, Self-Motivation
        { name: 'Problem Solving', level: 'High' },
        { name: 'Team Collaboration', level: 'High' },
        { name: 'Time Management', level: 'High' },
        { name: 'Leadership', level: 'Medium' },
        // From Resume: Languages: Tamil, English
        { name: 'Tamil', level: 'Native' },
        { name: 'English', level: 'Proficient' },
    ]
  }
];

const SkillsPage = () => {
  return (
    <section id="skills-page" className="page-section">
      <h2>My Technical Expertise & Skills</h2>
      <p>Focused proficiency in the MERN stack, complemented by foundational programming and essential soft skills.</p>
      
      {/* 

[Image of MERN stack components diagram]
 */}
      
      <div className="skills-container">
        {/* Map over skill categories */}
        {skillsData.map((group, index) => (
          <div key={index} className="skill-category">
            <h3>{group.category}</h3>
            <div className="skills-grid">
              {/* Map over individual skills within the category */}
              {group.skills.map((skill, skillIndex) => (
                <SkillCard 
                  key={skillIndex}
                  name={skill.name}
                  level={skill.level}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsPage;