'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface LoveLetterProps {
  onNext: () => void;
}

const Typewriter = ({ text, speed = 30 }: { text: string; speed?: number }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.substring(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <>{displayedText}</>;
};

export default function LoveLetter({ onNext }: LoveLetterProps) {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [revealedHearts, setRevealedHearts] = useState<number[]>([]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const element = e.currentTarget;
    const scrollPercentage = (element.scrollLeft / (element.scrollWidth - element.clientWidth)) * 100;
    setScrollPosition(scrollPercentage);
  };

  const toggleHeart = (index: number) => {
    setRevealedHearts((prev) =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const hearts = [
    { position: 'I fell for your smile', message: '✨ Your smile lights up my entire world' },
    { position: 'I cherish our conversations', message: '💬 Every moment talking to you is precious' },
    { position: 'I love your kindness', message: '🌟 Your compassion inspires me daily' },
    { position: 'I admire your strength', message: '💪 You make me want to be better' },
    { position: 'I value your presence', message: '🎁 Being with you feels like home' },
  ];

  return (
    <div className="w-full min-h-screen pl-10 bg-gradient-to-br from-red-50 via-pink-50 to-rose-50 flex flex-col items-center justify-center py-12 px-4">
      <motion.div
        className="max-w-2xl w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Letter Header */}
        <div className="relative sm:w-160 w-80 sm:h-140 h-240 bg-pink-300">
          <div className="absolute inset-0 bg-yellow-50 rounded-lg shadow-2xl transform -rotate-1 border border-yellow-200">
            <motion.div
              className="text-center mb-8 p-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <p className="text-2xl md:text-3xl font-serif text-gray-800 mb-4">
                A Letter to You
              </p>
            </motion.div>

            {/* Letter Content with Typewriter Effect */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-8 py-12 text-center">
              <div className="space-y-6 text-gray-700 leading-relaxed font-['Brush_Script_MT',cursive] text-lg">
                <p className='font-serif'>
                  <Typewriter text="Dear Oluwademilade," speed={20} />
                </p>

                <p className=''>
                  <Typewriter
                    text="I'm so grateful to have you in my life. It's been almost a year of getting to know you and it's been a very incredible moment in my life. You're such a beautiful person to know, share moments and love. I really love and cherish every moments, calls, laughters, deep talks and memories we have shared."
                    speed={15}
                  />
                </p>

                <p>
                  <Typewriter
                    text="You have been a light in my dark world since you came and I bless God everyday for making us cross paths, maybe I do believe in soulmates because of you."
                    speed={8}
                  />
                </p>

                <p>
                  <Typewriter text="Happy Valentine's Day 💖" speed={20} />
                </p>
              </div>
            </div>
          </div>
        </div>


        {/* Interactive Hearts Section
        <div className="bg-white rounded-lg shadow-2xl p-8">
          <h3 className="text-2xl font-bold text-center text-red-600 mb-8">
            5 Reasons Why You're Amazing
          </h3>

          <div className="space-y-4">
            {hearts.map((heart, index) => (
              <motion.button
                key={index}
                onClick={() => toggleHeart(index)}
                className="w-full p-4 bg-gradient-to-r from-pink-100 to-red-100 rounded-lg hover:shadow-lg transition-shadow"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-left font-medium text-gray-700">
                    {heart.position}
                  </span>
                  <motion.span
                    className="text-2xl"
                    animate={{ scale: revealedHearts.includes(index) ? 1.2 : 1 }}
                  >
                    {revealedHearts.includes(index) ? '❤️' : '🤍'}
                  </motion.span>
                </div>
                {revealedHearts.includes(index) && (
                  <motion.p
                    className="mt-2 text-sm text-red-600 font-semibold"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    {heart.message}
                  </motion.p>
                )}
              </motion.button>
            ))}
          </div>
        </div> */}

        {/* Next Button */}
        <motion.button
          onClick={onNext}
          className="w-full mt-8 px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-red-500 to-pink-500 rounded-lg shadow-xl hover:shadow-2xl transition-shadow"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Continue →
        </motion.button>
      </motion.div>
    </div>
  );
}
