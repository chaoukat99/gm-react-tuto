import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./css/onboard.css";

const questions = [
  { type: "choice", text: "What’s your role?", options: ["Developer", "Designer", "Manager"] },
  { type: "choice", text: "What’s your experience level?", options: ["Beginner", "Intermediate", "Expert"] },
  { type: "text", text: "What’s your name?" },
  { type: "text", text: "What do you want to achieve here?" },
  { type: "choice", text: "Preferred work style?", options: ["Remote", "On-site", "Hybrid"] }
];

export default function OnboardingQuestions() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(""));
  const [showModal, setShowModal] = useState(false);

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      console.log("Collected answers:", answers);
      setShowModal(true);
    }
  };

  const handleChange = (value) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = value;
    setAnswers(newAnswers);
  };

  const currentQuestion = questions[currentIndex];

  return (
    <div className="onboarding-container">
      <div className="onboarding-card">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="onboarding-title">{currentQuestion.text}</h2>

            {currentQuestion.type === "text" && (
              <input
                type="text"
                value={answers[currentIndex]}
                onChange={(e) => handleChange(e.target.value)}
                className="onboarding-input"
                placeholder="Type your answer..."
              />
            )}

            {currentQuestion.type === "choice" && (
              <div className="onboarding-options">
                {currentQuestion.options.map((option, i) => (
                  <button
                    key={i}
                    onClick={() => handleChange(option)}
                    className={`onboarding-option ${answers[currentIndex] === option ? "active" : ""}`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}

            <div className="onboarding-actions">
              <button
                onClick={handleNext}
                className="onboarding-button"
                disabled={!answers[currentIndex]}
              >
                {currentIndex < questions.length - 1 ? "Next" : "Finish"}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="onboarding-progress">
          {currentIndex + 1} / {questions.length}
        </div>
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="modal-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="modal-title">Welcome to Product AI Recommendation</h1>
              <p className="modal-text">Your personalized journey starts now!</p>
              <button className="modal-button" onClick={() => setShowModal(false)}>Get Started</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}