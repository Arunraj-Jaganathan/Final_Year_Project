// components/QuickActions.js - Quick Action Buttons
import React from 'react';
import './QuickActions.css';

const QuickActions = ({ onActionSelect }) => {
  const quickActions = [
    { id: 'admissions', label: 'Admissions', icon: '📝' },
    { id: 'courses', label: 'Courses', icon: '📚' },
    { id: 'fees', label: 'Fees & Aid', icon: '💰' },
    { id: 'campus', label: 'Campus Life', icon: '🏛️' },
    { id: 'contact', label: 'Contact Info', icon: '📞' },
    { id: 'events', label: 'Events', icon: '📅' },
  ];
  
  return (
    <div className="quick-actions">
      <h3>Quick Inquiries</h3>
      <p>Click on any topic to quickly ask about it</p>
      <div className="actions-grid">
        {quickActions.map((action) => (
          <button
            key={action.id}
            className="action-button"
            onClick={() => onActionSelect(action.id)}
          >
            <span className="action-icon">{action.icon}</span>
            <span className="action-label">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;