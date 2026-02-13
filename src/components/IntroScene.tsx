import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface IntroSceneProps {
  onComplete: () => void;
}

export default function IntroScene({ onComplete }: IntroSceneProps) {
  const [showFirstText, setShowFirstText] = useState(false);
  const [showSecondText, setShowSecondText] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowFirstText(true), 500);
    const timer2 = setTimeout(() => setShowSecondText(true), 2500);
    const timer3 = setTimeout(() => onComplete(), 5000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-400 via-red-400 to-purple-500 animate-gradient">
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
              opacity: 0.3 + Math.random() * 0.4,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-full bg-pink-500 blur-3xl opacity-60 animate-pulse" />

          <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-pink-300 shadow-2xl animate-float-slow">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center">
              <span className="text-6xl">💕</span>
            </div>
          </div>

          <div className="absolute inset-0 rounded-full border-2 border-pink-400 animate-spin-slow" style={{ animationDuration: '10s' }} />
          <div className="absolute inset-0 rounded-full border-2 border-purple-400 animate-spin-slow" style={{ animationDuration: '8s', animationDirection: 'reverse' }} />
        </motion.div>

        <div className="text-center space-y-4">
          {showFirstText && (
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg"
            >
              <TypewriterText text="Hey My Love ❤️" />
            </motion.h1>
          )}

          {showSecondText && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl md:text-3xl text-pink-100 drop-shadow-md"
            >
              <TypewriterText text="I Have Something To Ask You..." delay={0} />
            </motion.p>
          )}
        </div>
      </div>
    </div>
  );
}

function TypewriterText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 50 + delay);

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, delay]);

  return <span>{displayText}</span>;
}
