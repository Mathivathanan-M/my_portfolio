import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './App.css'; // Import the main CSS file

// Import BrowserRouter from react-router-dom to enable client-side routing
import { BrowserRouter } from 'react-router-dom';
 // Make sure this is also correct
// Find the root DOM element where the React app will be mounted
const rootElement = document.getElementById('root');

// Use createRoot to render the application
ReactDOM.createRoot(rootElement).render(
  // React.StrictMode helps to identify potential problems in the application
  <React.StrictMode>
    {/* Wrap the main App component with BrowserRouter to enable routing */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);