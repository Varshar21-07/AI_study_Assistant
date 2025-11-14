import React from 'react';
import { motion } from 'framer-motion';
import './DarkModeToggle.css';

const DarkModeToggle = ({ darkMode, setDarkMode }) => {
  return (
    <motion.button
      className={`dark-mode-toggle ${darkMode ? 'dark' : 'light'}`}
      onClick={() => setDarkMode(!darkMode)}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Toggle dark mode"
    >
      <motion.div
        className="toggle-icon"
        animate={{ rotate: darkMode ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {darkMode ? '🌙' : '☀️'}
      </motion.div>
    </motion.button>
  );
};

export default DarkModeToggle;

