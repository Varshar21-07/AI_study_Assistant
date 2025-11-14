import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './History.css';

const History = ({ history, onSelect, onClear, onClose }) => {
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="history-overlay"
        onClick={onClose}
      >
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="history-sidebar"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="history-sidebar-header">
            <div className="history-title-section">
              <h3 className="history-title">
                <span className="history-icon">📚</span>
                Study History
              </h3>
              <p className="history-subtitle">{history.length} recent topics</p>
            </div>
            <button onClick={onClose} className="history-close-btn" title="Close">
              ✕
            </button>
          </div>

          <div className="history-content">
            {history.length === 0 ? (
              <div className="history-empty-state">
                <span className="empty-icon">📖</span>
                <p className="empty-title">No history yet</p>
                <p className="empty-text">Your study topics will appear here</p>
              </div>
            ) : (
              <>
                <div className="history-actions">
                  <button onClick={onClear} className="history-clear-btn">
                    <span>🗑️</span>
                    Clear All
                  </button>
                </div>
                <div className="history-list">
                  {history.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="history-item-wrapper"
                    >
                      <button
                        onClick={() => onSelect(item.topic, item.mode)}
                        className="history-item"
                      >
                        <div className="history-item-header">
                          <span className="history-item-icon">
                            {item.mode === 'math' ? '🔢' : '📝'}
                          </span>
                          <span className="history-item-time">{formatDate(item.timestamp)}</span>
                        </div>
                        <h4 className="history-item-topic">{item.topic}</h4>
                        {item.mode === 'math' && (
                          <span className="history-item-badge">Math Mode</span>
                        )}
                      </button>
                    </motion.div>
                  ))}
                </div>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default History;

