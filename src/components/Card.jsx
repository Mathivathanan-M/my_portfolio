import React from 'react';

// Card component to display project details
const Card = ({ title, description, technologies, link, image }) => { 
  return (
    <div className="card">
      
      {/* Project Image Display */}
      {image && (
        <div className="project-image-container">
            <img 
                src={image} 
                alt={`${title} Screenshot`} 
                className="project-image" 
            />
        </div>
      )}
      
      <h3 className="card-title">{title}</h3>
      <p className="card-description">{description}</p>
      
      {/* Technologies/Tags Section */}
      {technologies && technologies.length > 0 && (
        <div className="project-tags">
          {technologies.map((tech, index) => (
            <span key={index}>{tech}</span>
          ))}
        </div>
      )}
      
      {/* Project Link */}
      {link && link !== '#' && (
        <a 
          href={link} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="card-link"
        >
          View Project &rarr;
        </a>
      )}
      {link === '#' && (
          <p className="card-link" style={{marginTop: '20px', color: 'var(--text-secondary)'}}>
              *Link coming soon
          </p>
      )}
    </div>
  );
};

export default Card;