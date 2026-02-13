'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Confetti from 'react-confetti';

interface CountdownTimerProps {
  onNext: () => void;
}

export default function CountdownTimer({ onNext }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(5);
  const [finished, setFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !finished) {
      setFinished(true);
      setShowConfetti(true);
    }
  }, [timeLeft, finished]);

  const getWindowDimensions = () => {
    if (typeof window !== 'undefined') {
      return {
        width: window.innerWidth,
        height: window.innerHeight,
      };
    }
    return { width: 0, height: 0 };
  };

  const [windowDimensions, setWindowDimensions] = useState(getWindowDimensions());

  useEffect(() => {
    const handleResize = () => {
      setWindowDimensions(getWindowDimensions());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (finished) {
    return (
      <div className="w-full min-h-screen bg-gradient-to-br from-yellow-50 via-red-50 to-pink-50 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {showConfetti && (
          <Confetti
            width={windowDimensions.width}
            height={windowDimensions.height}
            numberOfPieces={200}
            recycle={false}
          />
        )}

        <motion.div
          className="text-center relative z-10"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="text-8xl mb-6"
            animate={{ rotate: 360, scale: [1, 1.1, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            🎁
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold text-red-600 mb-4">
            Surprise!
          </h2>

          <p className="text-xl md:text-2xl text-gray-700 mb-6 max-w-2xl leading-relaxed">
            You've completed the journey! Now comes the final message...
          </p>

          <motion.div
            className="bg-white rounded-lg shadow-2xl p-8 md:p-12 mb-8 max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-2xl font-serif text-gray-800">
              Will you be my Valentine?
            </p>
            <p className="text-gray-600 mt-4">
              💖 I hope this little journey made you smile as much as you make me smile every single day.
            </p>
          </motion.div>

          <motion.button
            onClick={onNext}
            className="px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-red-500 to-pink-500 rounded-full shadow-xl hover:shadow-2xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Your Gallery →
          </motion.button>
        </motion.div>

        {/* Floating hearts background */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-6xl opacity-10 pointer-events-none"
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              rotate: 360,
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              delay: i * 0.5,
            }}
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + i * 10}%`,
            }}
          >
            ❤️
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 flex flex-col items-center justify-center p-4">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
          Your Final Surprise is Loading...
        </h2>

        {/* Large countdown display */}
        <motion.div
          className="text-9xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-pink-500 to-red-500 mb-8"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        >
          {timeLeft}
        </motion.div>

        {/* Animated rings */}
        <div className="relative w-64 h-64 mb-8 mx-auto">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute inset-0 border-4 border-red-500 rounded-full"
              animate={{ scale: [0, 1.5], opacity: [1, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.4,
              }}
            />
          ))}
          <motion.div
            className="absolute inset-0 flex items-center justify-center text-8xl"
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          >
            💖
          </motion.div>
        </div>

        <p className="text-gray-600 text-lg">
          Hold on tight, something special is coming...
        </p>
      </motion.div>
    </div>
  );
}
