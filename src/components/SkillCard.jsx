// src/components/SkillCard.jsx (Example structure)

import React from 'react';

// Function to determine CSS class based on skill level
const getLevelClass = (level) => {
  switch (level.toLowerCase()) {
    case 'expert':
      return 'level-expert';
    case 'advanced':
      return 'level-advanced';
    case 'proficient':
      return 'level-proficient';
    case 'intermediate':
      return 'level-intermediate';
    default:
      return 'level-basic';
  }
};

const SkillCard = ({ name, level }) => {
  const levelClass = getLevelClass(level);
  
  return (
    <div className={`skill-card ${levelClass}`}>
      <div className="skill-name">{name}</div>
      <div className="skill-level-indicator">
        <span className="level-text">{level}</span>
        {/* Optional: Add a visual bar or badge based on level */}
        <div className={`level-bar ${levelClass}`}></div> 
      </div>
    </div>
  );
};

export default SkillCard;