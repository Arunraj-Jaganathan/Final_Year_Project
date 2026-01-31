// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Remove loading screen
document.addEventListener('DOMContentLoaded', () => {
  const loading = document.querySelector('.app-loading');
  if (loading) loading.style.display = 'none';
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);