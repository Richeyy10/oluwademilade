'use client';

import { motion } from 'framer-motion';
import { useState, useRef } from 'react';
import Image from 'next/image';
import html2canvas from 'html2canvas';

interface GalleryProps {
  onRestart: () => void;
}

interface MemoryItem {
  image: string;
  title: string;
  caption: string;
}

const memories: MemoryItem[] = [
  {
    image: '/images/image1.jpeg',
    title: '😁',
    caption: 'Your beautiful smile, one of my favorites of all time.',
  },
  {
    image: '/images/image2.jpg',
    title: '😍',
    caption: 'Sunday pictures, my favorite thing about sundays.',
  },
  {
    image: '/images/image3.jpg',
    title: '🌞',
    caption: 'Sunkissed, wish i was the sun though.',
  },
  {
    image: '/images/image4.jpg',
    title: '😜',
    caption: 'Goofy Demilade, a beautiful sight to behold.',
  },
  {
    image: '/images/image5.jpg',
    title: '😚',
    caption: 'A pretty face i would go to war for.',
  },
  {
    image: '/images/image6.jpeg',
    title: '❤️',
    caption: 'My favorite person, my favorite memories.',
  },
];

export default function Gallery({ onRestart }: GalleryProps) {
  const [selectedMemory, setSelectedMemory] = useState<number | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const captureRef = useRef<HTMLDivElement>(null);

  const handleScreenshot = async () => {
    if (!captureRef.current) return;

    setIsCapturing(true);
    try {
      const canvas = await html2canvas(captureRef.current, {
        backgroundColor: '#fdf2f8',
        scale: 2,
        logging: false,
      });

      const image = canvas.toDataURL('image/png');

      // Create a blob from the canvas
      canvas.toBlob(async (blob) => {
        if (!blob) return;

        // Use Web Share API if available
        if (navigator.share && navigator.canShare({ files: [new File([blob], 'valentine.png', { type: 'image/png' })] })) {
          try {
            await navigator.share({
              files: [new File([blob], 'valentine.png', { type: 'image/png' })],
              title: '💖 Our Love Journey',
              text: 'Check out my Valentine\'s surprise! 💕',
            });
          } catch (err) {
            // User cancelled share
          }
        } else {
          // Fallback: download the image
          const link = document.createElement('a');
          link.href = image;
          link.download = 'valentine-surprise.png';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      });
    } finally {
      setIsCapturing(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 py-16 px-4">
      {/* Header */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-pink-500 mb-4">
          💕 My Favorite Gallery 💕
        </h1>
      </motion.div>

      {/* Gallery Grid */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {memories.map((memory, index) => (
            <motion.div
              key={index}
              onClick={() => setSelectedMemory(selectedMemory === index ? null : index)}
              className="cursor-pointer"
              whileHover={{ scale: 1.02, y: -10 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Image Card */}
              <div className="rounded-lg shadow-xl overflow-hidden bg-white">
                <div className="relative h-80 w-full overflow-hidden bg-gray-200">
                  <Image
                    src={memory.image}
                    alt={memory.title}
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-300"
                  />
                  {selectedMemory === index && (
                    <motion.div
                      className="absolute inset-0 bg-black/30 flex items-center justify-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <motion.div
                        className="text-white text-center"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 0.6, repeat: Infinity }}
                      >
                        <span className="text-5xl">💖</span>
                      </motion.div>
                    </motion.div>
                  )}
                </div>

                {/* Caption Below */}
                <motion.div
                  className="p-6 text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{memory.title}</h3>
                  <motion.p
                    className="text-gray-600 font-medium"
                    initial={{ opacity: 0, height: 0 }}
                    animate={
                      selectedMemory === index
                        ? { opacity: 1, height: 'auto' }
                        : { opacity: 0, height: 0 }
                    }
                    transition={{ duration: 0.3 }}
                  >
                    {memory.caption}
                  </motion.p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Final Message - This will be captured for sharing */}
        <div ref={captureRef} className="bg-gradient-to-br from-pink-100 to-red-100 rounded-lg shadow-2xl p-8 md:p-12 text-center max-w-2xl mx-auto mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-6">
              You are my sunshine.
            </h2>
            <p className="text-gray-700 text-lg font-['Brush_Script_MT',cursive] leading-relaxed mb-4">
              Every single moment with you is a gift. Thank you for being exactly who you are. Thank you for choosing to share your life with me.
            </p>
            <p className="text-2xl font-serif text-pink-600 mb-2">
              Happy Valentine's Day 💖
            </p>
            <p className="text-sm font-['Brush_Script_MT',cursive] text-gray-600">
              ✨ Made with love ✨
            </p>
          </motion.div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto mb-12">
          <motion.button
            onClick={onRestart}
            className="px-8 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl disabled:opacity-70"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={isCapturing}
          >
            Start Over ↻
          </motion.button>
          <motion.button
            onClick={handleScreenshot}
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl disabled:opacity-70 flex items-center justify-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={isCapturing}
          >
            {isCapturing ? '📸 Capturing...' : '📸 Share to Social Media'}
          </motion.button>
        </div>

        {/* Decorative elements */}
        <div className="mt-12 flex justify-center gap-6 text-6xl opacity-20">
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            ❤️
          </motion.div>
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}>
            💕
          </motion.div>
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}>
            💖
          </motion.div>
        </div>
      </div>
    </div>
  );
}
