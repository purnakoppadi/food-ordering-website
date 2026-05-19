// =============================================
// 📁 main.jsx — Application Entry Point
// =============================================
// This is the VERY FIRST JavaScript file that runs.
// It takes our App component and "mounts" it into
// the HTML page (specifically, the <div id="root">
// element in index.html).
//
// Think of it like plugging in the power cord —
// without this, nothing shows up on screen!
//
// StrictMode is a React helper that warns you about
// potential problems in your code during development.
// =============================================

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
