// src/components/Footer.jsx
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>College Enquiry Assistant</h3>
          <p>Providing information and guidance for prospective students.</p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#admissions">Admissions</a></li>
            <li><a href="#courses">Courses</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Contact</h4>
          <p>kvcet@kveg.in</p>
          <p>+91 9876543210</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© 2026 College Enquiry Assistant. For educational purposes.</p>
      </div>
    </footer>
  );
};

export default Footer;