'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface QuizGameProps {
  onNext: () => void;
}

const quizQuestions = [
  {
    question: "What's the best thing about me?",
    options: [
      { text: 'Your sense of humor', emoji: '😂' },
      { text: 'Your kindness', emoji: '💕' },
      { text: 'Everything', emoji: '✨' },
      { text: 'Your smile', emoji: '😊' },
    ],
    hint: 'All are correct, but which makes you smile the most?',
  },
  {
    question: 'How do you make me feel?',
    options: [
      { text: 'Happy', emoji: '😄' },
      { text: 'Loved', emoji: '💖' },
      { text: 'Safe', emoji: '🛡️' },
      { text: 'All of the above', emoji: '🌟' },
    ],
    hint: 'The best answer is always all of the above!',
  },
  {
    question: 'Our best moments together are...',
    options: [
      { text: 'Laughing together', emoji: '😆' },
      { text: 'Deep conversations', emoji: '💭' },
      { text: 'Comfortable silence', emoji: '🤫' },
      { text: 'All of them', emoji: '💫' },
    ],
    hint: 'Every moment with you is special!',
  },
];

export default function QuizGame({ onNext }: QuizGameProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const goToNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setShowHint(false);
    } else {
      setCompleted(true);
    }
  };

  const goToPrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setShowHint(false);
    }
  };

  const question = quizQuestions[currentQuestion];
  const selectedAnswer = selectedAnswers[currentQuestion];

  if (completed) {
    return (
      <div className="w-full min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-red-50 flex flex-col items-center justify-center p-4">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-7xl mb-6 animate-bounce">🎉</div>
          <h2 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">
            Perfect Score!
          </h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl">
            Just like every question on this quiz, the answer to "What makes you amazing?" is everything about you.
          </p>
          <motion.button
            onClick={onNext}
            className="px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-red-500 to-pink-500 rounded-full shadow-xl hover:shadow-2xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            See Your Final Surprise →
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-red-50 flex flex-col items-center justify-center py-12 px-4">
      <motion.div
        className="max-w-2xl w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-600">
              Question {currentQuestion + 1} of {quizQuestions.length}
            </span>
            <span className="text-sm font-semibold text-gray-600">
              {Math.round(((currentQuestion + 1) / quizQuestions.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              className="bg-gradient-to-r from-red-500 to-pink-500 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            className="bg-white rounded-lg shadow-2xl p-8 md:p-12"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">
              {question.question}
            </h2>

            {/* Answer Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {question.options.map((option, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className={`p-4 rounded-lg font-semibold transition-all text-lg ${
                    selectedAnswer === index
                      ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-2xl mr-2">{option.emoji}</span>
                  {option.text}
                </motion.button>
              ))}
            </div>

            {/* Hint Button */}
            <div className="mb-8 text-center">
              <motion.button
                onClick={() => setShowHint(!showHint)}
                className="text-sm text-gray-600 hover:text-gray-800 font-semibold"
                whileHover={{ scale: 1.05 }}
              >
                {showHint ? '🙈 Hide hint' : '💡 Show hint'}
              </motion.button>
              <AnimatePresence>
                {showHint && (
                  <motion.p
                    className="mt-3 text-gray-700 italic"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    {question.hint}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-4">
              <motion.button
                onClick={goToPrevious}
                disabled={currentQuestion === 0}
                className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300"
                whileHover={{ scale: 1.02 }}
              >
                ← Back
              </motion.button>
              <motion.button
                onClick={goToNext}
                disabled={selectedAnswer === undefined}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg"
                whileHover={{ scale: 1.02 }}
              >
                {currentQuestion === quizQuestions.length - 1 ? 'Finish' : 'Next'} →
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
