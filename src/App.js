import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './App.css';
import StudyForm from './components/StudyForm';
import StudyResults from './components/StudyResults';
import History from './components/History';
import ProfileDropdown from './components/ProfileDropdown';
import Login from './components/Login';
import Register from './components/Register';

const API_BASE_URL = `${process.env.REACT_APP_API_URL || 'https://ai-study-assistant-backend.onrender.com'}/api`;

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [studyData, setStudyData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('studyHistory');
    return saved ? JSON.parse(saved) : [];
  });
  const [showHistory, setShowHistory] = useState(false);
  
  // Auth states
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (token && savedUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const handleLogin = (userData, token) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleRegister = (userData, token) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsAuthenticated(false);
    setStudyData(null);
    setError(null);
  };

  const fetchStudyData = async (topic, mode = 'normal') => {
    setLoading(true);
    setError(null);
    setStudyData(null);

    try {
      const token = localStorage.getItem('token');
      
      const response = await fetch(`${API_BASE_URL}/study?topic=${encodeURIComponent(topic)}&mode=${mode}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        
        // If unauthorized, log out user
        if (response.status === 401) {
          handleLogout();
          throw new Error('Session expired. Please login again.');
        }
        
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setStudyData(data);

      // Add to history
      const historyItem = {
        topic: topic,
        mode: mode,
        timestamp: new Date().toISOString(),
        id: Date.now()
      };
      const newHistory = [historyItem, ...history.filter(item => item.topic !== topic)].slice(0, 10);
      setHistory(newHistory);
      localStorage.setItem('studyHistory', JSON.stringify(newHistory));

    } catch (err) {
      setError(err.message);
      console.error('Error fetching study data:', err);
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('studyHistory');
  };

  // Show login/register if not authenticated
  if (!isAuthenticated) {
    return showRegister ? (
      <Register 
        onRegister={handleRegister}
        onSwitchToLogin={() => setShowRegister(false)}
      />
    ) : (
      <Login 
        onLogin={handleLogin}
        onSwitchToRegister={() => setShowRegister(true)}
      />
    );
  }

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <div className="container">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="header"
        >
          <h1 className="title">
            <svg className="title-icon" width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 6v6M9 9l3 3 3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Smart Study Assistant
          </h1>
          <div className="header-actions">
            <ProfileDropdown
              userName={user?.name}
              onViewHistory={() => setShowHistory(true)}
              onToggleDarkMode={() => setDarkMode(!darkMode)}
              onLogout={handleLogout}
              darkMode={darkMode}
            />
          </div>
        </motion.header>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <StudyForm onSubmit={fetchStudyData} loading={loading} />
        </motion.div>

        {showHistory && (
          <History 
            history={history} 
            onSelect={(topic, mode) => {
              fetchStudyData(topic, mode);
              setShowHistory(false);
            }} 
            onClear={clearHistory}
            onClose={() => setShowHistory(false)}
          />
        )}

        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="error-message"
          >
            <span className="error-icon">⚠️</span>
            {error}
          </motion.div>
        )}

        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="loading-container"
          >
            <div className="spinner"></div>
            <p>Generating study materials...</p>
          </motion.div>
        )}

        {studyData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <StudyResults data={studyData} />
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default App;
