import React from 'react';
import './Navigation.css';

const Navigation = ({ activeTab, setActiveTab, userInfo, onLogin }) => {
  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-brand">
          <div className="brand-initials">CE</div>
          <h1>KVCET College Enquiry</h1>
        </div>
        
        <div className="nav-tabs">
          <button 
            className={`nav-tab ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            Chat
          </button>
          <button 
            className={`nav-tab ${activeTab === 'info' ? 'active' : ''}`}
            onClick={() => setActiveTab('info')}
          >
            College Info
          </button>
          <button 
            className={`nav-tab ${activeTab === 'about' ? 'active' : ''}`}
            onClick={() => setActiveTab('about')}
          >
            About
          </button>
        </div>
        
        <div className="nav-user">
          {userInfo.isLoggedIn ? (
            <div className="user-profile">
              <div className="user-avatar">
                {userInfo.name ? userInfo.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <div className="user-info">
                <span className="user-name">{userInfo.name || 'User'}</span>
                <span className="user-email">{userInfo.email || 'student@college.edu'}</span>
              </div>
              <button className="logout-btn" onClick={onLogin}>
                Logout
              </button>
            </div>
          ) : (
            <button className="login-btn" onClick={onLogin}>
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;