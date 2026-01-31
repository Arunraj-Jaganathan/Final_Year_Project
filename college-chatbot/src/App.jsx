import React, { useState, useEffect } from 'react';
import './App.css';
import ChatInterface from './components/ChatInterface';
import CollegeInfoPanel from './components/CollegeInfoPanel';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

function App() {
  const [chatHistory, setChatHistory] = useState([]);
  const [collegeInfo, setCollegeInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('chat');
  
  // Updated userInfo state with name and email
  const [userInfo, setUserInfo] = useState({ 
    isLoggedIn: false,
    name: '',
    email: ''
  });

  // Initial setup
  useEffect(() => {
    // Initial welcome message
    const initialMessages = [
      {
        id: 1,
        text: "Welcome to College Enquiry Assistant. I can help you with admissions, courses, fees, campus information, and more.",
        sender: 'bot',
        time: 'Just now'
      }
    ];
    setChatHistory(initialMessages);

    // Sample college data
    setCollegeInfo({
      name: "Karpaga Vinayaga College of Engineering and Technology",
      location: "Chengalpattu",
      established: 2001,
      students: "15,000+",
      courses: 20,
      ranking: "Top 10 in Technology"
    });
  }, []);

  // Updated handleLogin function
  const handleLogin = () => {
    if (!userInfo.isLoggedIn) {
      // Simulate login - set user data
      setUserInfo({
        isLoggedIn: true,
        name: 'John Student',
        email: 'john.student@kvce.edu'
      });
    } else {
      // Logout - clear user data
      setUserInfo({
        isLoggedIn: false,
        name: '',
        email: ''
      });
    }
  };

  const handleSendMessage = (message) => {
    // Add user message
    const userMessage = {
      id: chatHistory.length + 1,
      text: message,
      sender: 'user',
      time: 'Just now'
    };
    
    setChatHistory(prev => [...prev, userMessage]);
    setLoading(true);
    
    // Simulate response
    setTimeout(() => {
      const responses = [
        "Our admission process begins in April. You'll need academic transcripts, entrance exam scores, and a personal statement.",
        "We offer undergraduate and postgraduate programs in engineering, sciences, business, and humanities.",
        "Campus facilities include modern labs, library with 100k+ volumes, sports complex, and student housing.",
        "Annual tuition ranges from $8,000 to $12,000 depending on the program. Scholarships are available.",
        "Yes, we have on-campus housing options starting at $2,000 per semester including meals."
      ];
      
      const botMessage = {
        id: chatHistory.length + 2,
        text: responses[Math.floor(Math.random() * responses.length)],
        sender: 'bot',
        time: 'Just now'
      };
      
      setChatHistory(prev => [...prev, botMessage]);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="app">
      {/* Pass handleLogin function instead of inline function */}
      <Navigation 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userInfo={userInfo}
        onLogin={handleLogin}  // Changed to handleLogin function
      />
      
      <main className="main-content">
        {activeTab === 'chat' && (
          <ChatInterface 
            messages={chatHistory}
            onSendMessage={handleSendMessage}
            loading={loading}
          />
        )}
        
        {activeTab === 'info' && collegeInfo && (
          <CollegeInfoPanel collegeInfo={collegeInfo} />
        )}
        
        {activeTab === 'about' && (
          <div className="about-panel">
            <h2>About This Assistant</h2>
            <p>A virtual assistant for college information and admissions guidance.</p>
            <div className="features">
              <h3>Capabilities:</h3>
              <ul>
                <li>Admission procedures and deadlines</li>
                <li>Course and program details</li>
                <li>Campus facilities information</li>
                <li>Fee structure and scholarships</li>
                <li>24/7 availability</li>
              </ul>
            </div>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;