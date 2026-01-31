// src/components/CollegeInfoPanel.jsx
import React from 'react';
import './CollegeInfoPanel.css';

const CollegeInfoPanel = ({ collegeInfo }) => {
  const stats = [
    { label: 'Established', value: collegeInfo.established },
    { label: 'Students', value: collegeInfo.students },
    { label: 'Courses', value: collegeInfo.courses },
  ];

  const programs = [
    { name: 'Computer Science', type: 'Engineering', degrees: 'B.E, M.E' },
    { name: 'Business Administration', type: 'Management', degrees: 'MBA' },
    { name: 'Electrical Engineering', type: 'Engineering', degrees: 'B.E' },
    { name: 'Biotechnology', type: 'Technology', degrees: 'B.Tech' },
    { name: 'Artificial Intelligence and Data Science', type: 'Technology', degrees: 'B.Tech' },
    { name: 'Artificial Intelligence and Data Science', type: 'Technology', degrees: 'B.Tech' },
    { name: 'Artificial Intelligence and Data Science', type: 'Technology', degrees: 'B.Tech' },
    { name: 'Artificial Intelligence and Data Science', type: 'Technology', degrees: 'B.Tech' },
    { name: 'Artificial Intelligence and Data Science', type: 'Technology', degrees: 'B.Tech' },
    { name: 'Artificial Intelligence and Data Science', type: 'Technology', degrees: 'B.Tech' },

  ];

  return (
    <div className="info-panel">
      <div className="panel-header">
        <h2>{collegeInfo.name}</h2>
        <p className="location">{collegeInfo.location}</p>
        <p className="description">{collegeInfo.ranking}</p>
      </div>
      
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
      
      <div className="section">
        <h3>Contact Information</h3>
        <div className="contact-info">
          <p><strong>Email:</strong> kvcet@kveg.in</p>
          <p><strong>Phone:</strong> +91 9876543210</p>
          <p><strong>Hours:</strong> Mon-Sat, 9AM-5PM</p>
        </div>
      </div>
      
      <div className="section">
        <h3>Popular Programs</h3>
        <div className="programs-grid">
          {programs.map((program, index) => (
            <div key={index} className="program-card">
              <h4>{program.name}</h4>
              <p className="program-type">{program.type}</p>
              <p className="program-degrees">{program.degrees}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CollegeInfoPanel;