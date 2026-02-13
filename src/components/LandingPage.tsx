'use client';

import { motion } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

interface LandingPageProps {
  onEnter: () => void;
}

export default function LandingPage({ onEnter }: LandingPageProps) {
  const [hearts, setHearts] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [opened, setOpened] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (opened && audioRef.current) {
      audioRef.current.play().catch(() => {
        // Audio autoplay might be blocked - that's okay
      });
    }
  }, [opened]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev,
        {
          id: Date.now(),
          x: Math.random() * 100,
          y: -10,
        },
      ]);
    }, 300);

    return () => clearInterval(interval);
  }, []);

  // Clean up old hearts
  useEffect(() => {
    const timer = setTimeout(() => {
      setHearts((prev) => prev.slice(-20));
    }, 3000);

    return () => clearTimeout(timer);
  }, [hearts.length]);

  return (
    <main className="min-h-screen overflow-x-hidden flex items-center justify-center bg-green-200">
      <audio
        ref={audioRef}
        loop
      >
        <source src="/raindance.mp3" type="audio/mpeg" />
      </audio>
      <div className="relative w-full min-h-screen bg-gradient-to-br from-pink-50 via-white to-red-50 flex flex-col items-center justify-center overflow-hidden">
        {/* Falling hearts background animation */}
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            className="absolute text-4xl pointer-events-none"
            style={{ left: `${heart.x}%` }}
            initial={{ y: -50, opacity: 1, rotate: 0 }}
            animate={{ y: 800, opacity: 0, rotate: 360 }}
            transition={{ duration: 4, ease: 'linear' }}
            onAnimationComplete={() => {
              setHearts((prev) => prev.filter((h) => h.id !== heart.id));
            }}
          >
            ❤️
          </motion.div>
        ))}

        {/* Main content */}
        <div className="relative z-10 text-center px-6">
          {/* Title with animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-pink-500 mb-4">
              A special Valentine's card for you 💌
            </h1>
            {/* Middle section: Envelope only */}
            <div className="flex items-center justify-center">
              {/* Envelope */}
              <div className="relative w-80 h-64">
                {/* Envelope back */}
                <div className={opened ? "absolute hidden inset-0 bg-pink-200 rounded-sm shadow-2xl" : "absolute inset-0 bg-pink-200 rounded-sm shadow-2xl"} />

                {/* Letter inside */}
                <div
                  className={`absolute inset-2 bg-white rounded-sm transition-all duration-500 flex items-center justify-center ${opened ? "translate-y-96 opacity-0" : "translate-y-0 opacity-100"
                    }`}
                >
                  <span className="text-3xl">💌</span>
                </div>

                {/* Back flap triangle */}
                <div
                  className={`absolute top-0 left-1/2 transform -translate-x-1/2 transition-all duration-500 ${opened ? "hidden" : "rotate-0"}`}
                  style={{
                    width: "0",
                    height: "0",
                    borderLeft: "160px solid transparent",
                    borderRight: "160px solid transparent",
                    borderTop: `128px solid ${opened ? "#fca5a5" : "#fca5a5"}`,
                  }}
                />

                {/* Front flap left */}
                <div
                  className={`absolute bottom-0 left-0 transition-all duration-500 origin-bottom-left`}
                  style={{
                    width: "0",
                    height: "0",
                    borderTop: `128px solid transparent`,
                    transform: opened ? "rotateX(180deg) rotateZ(-45deg)" : "rotateZ(0)",
                    transformStyle: "preserve-3d",
                  }}
                />

                {/* Front flap right */}
                <div
                  className={`absolute bottom-0 right-0 transition-all duration-500 origin-bottom-right`}
                  style={{
                    width: "0",
                    height: "0",
                    borderTop: `128px solid transparent`,
                    transform: opened ? "rotateX(180deg) rotateZ(45deg)" : "rotateZ(0)",
                    transformStyle: "preserve-3d",
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Subtitle with pulse animation */}
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mb-12"
          >
          </motion.div>

          {/* Main button */}
          {!opened && (
            <motion.button
              onClick={() => {
                onEnter();
                setOpened(true);
              }}
              className="relative px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-red-500 to-pink-500 rounded-full shadow-xl hover:shadow-2xl transition-shadow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              Open for you ❤️
              <motion.span
                className="absolute inset-0 rounded-full bg-white/20"
                animate={{ scale: [1, 1.5], opacity: [1, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.button>
          )}

          {/* Decorative elements */}
          {/* <motion.div
            className="mt-12 flex justify-center gap-6 text-5xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
              ❤️
            </motion.div>
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}>
              💕
            </motion.div>
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}>
              💖
            </motion.div>
          </motion.div> */}
        </div>
      </div>
    </main>
  );
}
