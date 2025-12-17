/**
 * @file This is the main entry point for the CampusSphere React application.
 * It handles the rendering of the root component and sets up necessary providers.
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';

// Find the root DOM element to mount the React application.
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Create a React root for the application.
const root = ReactDOM.createRoot(rootElement);

// Render the application.
// React.StrictMode is used for highlighting potential problems in an application.
// HashRouter is used for routing, suitable for static hosting environments.
// ThemeProvider wraps the app to provide theme context (light/dark mode).
root.render(
  <React.StrictMode>
    <HashRouter>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </HashRouter>
  </React.StrictMode>
);