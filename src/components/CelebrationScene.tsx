import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Confetti from 'react-confetti';
import FireworksCanvas from './FireworksCanvas';
import FloatingHearts from './FloatingHearts';

export default function CelebrationScene() {
  const [showFinalButton, setShowFinalButton] = useState(false);
  const [showForever, setShowForever] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [totalDays, setTotalDays] = useState(0);
  const [time, setTime] = useState({ years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 });

  // The day I fell in love: January 30, 2019
  const LOVE_START_DATE = new Date(2019, 0, 30); // Month is 0-indexed

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setShowFinalButton(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();

      // Calculate total days
      const diffMs = now.getTime() - LOVE_START_DATE.getTime();
      const totalD = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      setTotalDays(totalD);

      // Calculate years, months, days breakdown
      let years = now.getFullYear() - LOVE_START_DATE.getFullYear();
      let months = now.getMonth() - LOVE_START_DATE.getMonth();
      let days = now.getDate() - LOVE_START_DATE.getDate();

      if (days < 0) {
        months--;
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
      }
      if (months < 0) {
        years--;
        months += 12;
      }

      const hours = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();

      setTime({ years, months, days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000); // Update every second
    return () => clearInterval(interval);
  }, []);

  const handleFinalClick = () => {
    setShowForever(true);
  };

  return (
    <div className="fixed inset-0 overflow-hidden bg-gradient-to-br from-purple-900 via-pink-800 to-red-900">
      <FireworksCanvas />
      <Confetti
        width={windowSize.width}
        height={windowSize.height}
        numberOfPieces={200}
        recycle={true}
        colors={['#ff0080', '#ff6b9d', '#ffc0cb', '#ff1493', '#ff69b4']}
      />
      <FloatingHearts />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
        {!showForever ? (
          <>
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-center space-y-8"
            >
              <motion.h1
                className="text-6xl md:text-8xl font-bold text-white drop-shadow-2xl"
                animate={{
                  scale: [1, 1.05, 1],
                  textShadow: [
                    '0 0 20px rgba(255,255,255,0.5)',
                    '0 0 40px rgba(255,0,128,0.8)',
                    '0 0 20px rgba(255,255,255,0.5)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                YAAAYYY!!! 🎉
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-4xl md:text-6xl font-bold text-pink-200 drop-shadow-lg"
              >
                I LOVE YOU ❤️💍
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="text-2xl md:text-4xl text-white/90 max-w-3xl"
              >
                You just made me the happiest person alive 💖
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5 }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mt-12 border border-white/20"
              >
                <div className="space-y-4 text-white">
                  <div className="text-3xl font-bold">
                    💕 Days I've Loved You: {totalDays.toLocaleString()}+ ❤️
                  </div>
                  <div className="text-xl text-pink-200">
                    ⏳ Time Since I Fell For You (30th Jan 2019)
                  </div>
                  <div className="text-2xl font-mono">
                    {time.years} years, {time.months} months, {time.days} days
                  </div>
                  <div className="text-xl font-mono text-pink-300">
                    {String(time.hours).padStart(2, '0')}:{String(time.minutes).padStart(2, '0')}:{String(time.seconds).padStart(2, '0')}
                  </div>
                </div>
              </motion.div>

              {showFinalButton && (
                <motion.button
                  initial={{ scale: 0, rotate: 180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleFinalClick}
                  className="mt-12 px-16 py-8 bg-gradient-to-r from-pink-500 via-red-500 to-purple-500 text-white text-3xl md:text-4xl font-bold rounded-full shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 animate-bounce-slow"
                >
                  Now Let's Make It Official 💍
                </motion.button>
              )}
            </motion.div>
          </>
        ) : (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <motion.h1
              className="text-7xl md:text-9xl font-bold text-white drop-shadow-2xl"
              animate={{
                scale: [1, 1.05, 1],
                rotate: [0, 2, -2, 0],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Forever Starts Today ❤️
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-12 text-3xl text-pink-200"
            >
              🌹 Together forever, my love 🌹
            </motion.div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 right-8 text-white/50 text-sm"
        >
          Made with infinite love by Rohit ❤️
        </motion.div>
      </div>
    </div>
  );
}
