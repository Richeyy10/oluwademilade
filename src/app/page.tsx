'use client';

import { useState, useRef, useEffect } from 'react';
import LandingPage from '@/components/LandingPage';
import LoveLetter from '@/components/LoveLetter';
import QuizGame from '@/components/QuizGame';
import CountdownTimer from '@/components/CountdownTimer';
import Gallery from '@/components/Gallery';

export default function Home() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const startMusic = () => {
    if (audioRef.current && !isPlaying) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onEnter={() => { startMusic(); setCurrentPage('letter'); }} />;
      case 'letter':
        return <LoveLetter onNext={() => setCurrentPage('gallery')} />;
      case 'gallery':
      //   return <QuizGame onNext={() => setCurrentPage('countdown')} />;
      // case 'countdown':
      //   return <CountdownTimer onNext={() => setCurrentPage('gallery')} />;
      // case 'gallery':
        return <Gallery onRestart={() => setCurrentPage('landing')} />;
      default:
        return <LandingPage onEnter={() => { startMusic(); setCurrentPage('letter'); }} />;
    }
  };

  return (
    <main className="w-full min-h-screen overflow-hidden relative">
      {/* Audio player - hidden but always present */}
      <audio
        ref={audioRef}
        src="/raindance.mp3"
        loop
        onEnded={() => {
          if (audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current.play();
          }
        }}
      />

      {/* Music control button */}
      <button
        onClick={toggleMusic}
        className="fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg hover:shadow-xl transition-all hover:scale-110 flex items-center justify-center font-bold text-xl"
        title={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? '🔊' : '🔇'}
      </button>

      {renderPage()}
    </main>
  );
}
