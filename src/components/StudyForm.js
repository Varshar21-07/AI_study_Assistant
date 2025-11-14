import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './StudyForm.css';

const StudyForm = ({ onSubmit, loading }) => {
  const [topic, setTopic] = useState('');
  const [mode, setMode] = useState('normal');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (topic.trim()) {
      onSubmit(topic.trim(), mode);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit}
      className="study-form"
    >
      <div className="form-group">
        <label htmlFor="topic" className="form-label">
          Enter Study Topic
        </label>
        <input
          type="text"
          id="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g., JavaScript, Quantum Physics, Calculus..."
          className="form-input"
          disabled={loading}
          required
        />
      </div>

      <div className="form-group">
        <label className="mode-toggle-label">
          <input
            type="checkbox"
            checked={mode === 'math'}
            onChange={(e) => setMode(e.target.checked ? 'math' : 'normal')}
            className="mode-toggle"
            disabled={loading}
          />
          <span className="mode-toggle-text">Math Mode (Quantitative Questions)</span>
        </label>
      </div>

      <motion.button
        type="submit"
        disabled={loading || !topic.trim()}
        className="submit-button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {loading ? (
          <>
            <span className="button-spinner"></span>
            Generating...
          </>
        ) : (
          <>
            Start Learning
          </>
        )}
      </motion.button>
    </motion.form>
  );
};

export default StudyForm;

