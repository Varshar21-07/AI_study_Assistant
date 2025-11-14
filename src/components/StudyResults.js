import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './StudyResults.css';

const StudyResults = ({ data }) => {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswerSelect = (questionIndex, answerIndex) => {
    if (showResults) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [questionIndex]: answerIndex
    });
  };

  const handleCheckAnswers = () => {
    setShowResults(true);
  };

  const isCorrect = (questionIndex, answerIndex) => {
    if (!showResults) return null;
    if (questionIndex === 'math' && data.mathQuestion) {
      return answerIndex === data.mathQuestion.correctAnswer;
    }
    if (questionIndex === 'challenge' && (data.challengeQuestion || data.mathQuestion)) {
      return answerIndex === (data.challengeQuestion || data.mathQuestion).correctAnswer;
    }
    if (data.quiz && data.quiz[questionIndex]) {
      return answerIndex === data.quiz[questionIndex].correctAnswer;
    }
    return false;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="study-results"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="results-header"
      >
        <h2 className="results-title">
          <span>📖</span>
          Study Materials: {data.topic}
        </h2>
        {data.source && (
          <a href={data.source} target="_blank" rel="noopener noreferrer" className="source-link">
            View Source ↗
          </a>
        )}
      </motion.div>

      {/* Summary Section */}
      <motion.section
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="results-section summary-section"
      >
        <h3 className="section-title">
          <span>📝</span>
          Summary
        </h3>
        <ul className="summary-list">
          {data.summary.map((point, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="summary-item"
            >
              {point}
            </motion.li>
          ))}
        </ul>
      </motion.section>

      {/* Solution Steps Section (Math Mode) */}
      {data.mode === 'math' && data.solution && data.solution.steps && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="results-section solution-section"
        >
          <h3 className="section-title">
            <span>🔢</span>
            Step-by-Step Solution
          </h3>
          <div className="solution-steps">
            {data.solution.steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="solution-step"
              >
                <div className="step-content">{step}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}

      {/* Quiz Section */}
      {data.quiz && data.quiz.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="results-section quiz-section"
        >
          <h3 className="section-title">
            <span>❓</span>
            Quiz Questions
          </h3>
          <div className="quiz-container">
            {data.quiz.map((question, questionIndex) => (
              <motion.div
                key={questionIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + questionIndex * 0.1 }}
                className="quiz-question"
              >
                <p className="question-text">
                  {questionIndex + 1}. {question.question}
                </p>
                <div className="options-container">
                  {question.options.map((option, optionIndex) => (
                    <motion.button
                      key={optionIndex}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6 + questionIndex * 0.1 + optionIndex * 0.05 }}
                      onClick={() => handleAnswerSelect(questionIndex, optionIndex)}
                      className={`option-button ${
                        selectedAnswers[questionIndex] === optionIndex ? 'selected' : ''
                      } ${
                        showResults && isCorrect(questionIndex, optionIndex) ? 'correct' : ''
                      } ${
                        showResults &&
                        selectedAnswers[questionIndex] === optionIndex &&
                        !isCorrect(questionIndex, optionIndex)
                          ? 'incorrect'
                          : ''
                      }`}
                      disabled={showResults}
                    >
                      <span className="option-label">{String.fromCharCode(65 + optionIndex)}.</span>
                      {option}
                      {showResults && optionIndex === question.correctAnswer && (
                        <span className="correct-mark">✓</span>
                      )}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
          {!showResults && Object.keys(selectedAnswers).length > 0 && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={handleCheckAnswers}
              className="check-button"
            >
              Check Answers
            </motion.button>
          )}
          {showResults && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="quiz-results"
            >
              <p>
                Score: {Object.keys(selectedAnswers).filter(
                  (key) => selectedAnswers[key] === data.quiz[parseInt(key)].correctAnswer
                ).length}{' '}
                / {data.quiz.length}
              </p>
            </motion.div>
          )}
        </motion.section>
      )}

      {/* Study Tip Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="results-section tip-section"
      >
        <h3 className="section-title">
          <span>💡</span>
          Study Tip
        </h3>
        <p className="tip-text">{data.studyTip}</p>
      </motion.section>
    </motion.div>
  );
};

export default StudyResults;

