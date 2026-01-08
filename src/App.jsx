import React from 'react';
import './App.css'; // Don't forget to import your main styles

// Import routing components
import { Routes, Route } from 'react-router-dom';

// Import Layout Components (from src/components/) 
import Header from './components/Header.jsx'; 
// Assuming you have a Footer component
import Footer from './components/Footer.jsx'; 

// Import Page Components (from src/pages/) 
// NOTE: Assuming you have created all these placeholder files in src/pages/
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import SkillsPage from './pages/SkillsPage.jsx';
import ExperiencePage from './pages/ExperiencePage.jsx'; // Make sure this file exists

function App() {
  return (
    <div className="app-container">
      {/* Header component for Navigation */}
      <Header /> 

      <main>
        {/* Define the routes for the application */}
        <Routes>
          {/* Main Landing Page */}
          <Route path="/" element={<HomePage />} />
          
          {/* About Me Section */}
          <Route path="/about" element={<AboutPage />} />
          
          {/* Skills Section */}
          <Route path="/skills" element={<SkillsPage />} /> 
          
          {/* 🚀 FIX APPLIED HERE: Used <ExperiencePage /> instead of <experience /> */}
          <Route path="/experience" element={<ExperiencePage />} /> 

          {/* Projects Section */}
          <Route path="/projects" element={<ProjectsPage />} />
          
          {/* Contact Section */}
          <Route path="/contact" element={<ContactPage />} />
          
          {/* Fallback route for any undefined path (404 Error) */}
          <Route path="*" element={<h1>404: Page Not Found</h1>} />
        </Routes>
      </main>

      {/* Footer component */}
      <Footer />
    </div>
  );
}

export default App;