import React from 'react';
import Navbar from './Navbar'; // Import the Navbar component
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="main-header">
      <div className="logo">
        {/* Link back to the home page */}
        <Link to="/">My Portfolio</Link>
      </div>
      {/* Render the navigation links */}
      <Navbar />
    </header>
  );
};

export default Header;