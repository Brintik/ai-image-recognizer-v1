import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Diagnostic check to confirm the file is loading
console.log("🚀 React index.js has successfully executed in the browser!");

const rootElement = document.getElementById('root');

if (!rootElement) {
  console.error("❌ CRITICAL ERROR: Could not find an element with id='root' in your index.html file!");
} else {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  console.log("✅ App component has been successfully mounted to the DOM root.");
}