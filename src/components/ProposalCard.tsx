import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

interface ProposalCardProps {
  onYes: () => void;
}

const funnyMessages = [
  "Are you sure? 🥺",
  "Think again 💕",
  "Wrong button 😌",
  "You love me, stop lying 😏",
  "Come on now... 💖",
  "Really? 🥺",
  "Try the other one 💝",
  "Don't be silly 😊",
];

export default function ProposalCard({ onYes }: ProposalCardProps) {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [funnyMessage, setFunnyMessage] = useState('');
  const [showMessage, setShowMessage] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleNoButtonHover = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const buttonCenterX = rect.left + rect.width / 2;
    const buttonCenterY = rect.top + rect.height / 2;

    const distance = Math.sqrt(
      Math.pow(mousePos.x - buttonCenterX, 2) + Math.pow(mousePos.y - buttonCenterY, 2)
    );

    if (distance < 120) {
      const newX = (Math.random() - 0.5) * 300;
      const newY = (Math.random() - 0.5) * 300;
      setNoButtonPos({ x: newX, y: newY });

      const randomMessage = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
      setFunnyMessage(randomMessage);
      setShowMessage(true);
      setTimeout(() => setShowMessage(false), 2000);
    }
  };

  const handleYesClick = () => {
    const hearts = document.createElement('div');
    hearts.className = 'fixed inset-0 pointer-events-none z-50';
    document.body.appendChild(hearts);

    for (let i = 0; i < 30; i++) {
      const heart = document.createElement('div');
      heart.innerHTML = '💖';
      heart.className = 'absolute text-4xl animate-heart-explosion';
      heart.style.left = '50%';
      heart.style.top = '50%';
      heart.style.setProperty('--tx', `${(Math.random() - 0.5) * 1000}px`);
      heart.style.setProperty('--ty', `${(Math.random() - 0.5) * 1000}px`);
      hearts.appendChild(heart);
    }

    setTimeout(() => {
      document.body.removeChild(hearts);
      onYes();
    }, 800);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-rose-400 via-pink-500 to-red-500 animate-gradient">
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-white/20 animate-float"
            size={20 + Math.random() * 40}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ scale: 0, rotateY: 180 }}
        animate={{ scale: 1, rotateY: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 bg-white/10 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border border-white/20 max-w-2xl mx-4"
      >
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-center space-y-6"
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            Will You Be My Valentine? 💖
          </motion.h1>

          <p className="text-2xl md:text-3xl text-pink-100">
            Forever and always? 🥺
          </p>

          <div className="flex flex-col sm:flex-row gap-6 mt-12 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleYesClick}
              className="px-12 py-6 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-3xl font-bold rounded-full shadow-lg hover:shadow-pink-500/50 transition-all duration-300 relative overflow-hidden group"
            >
              <span className="relative z-10">YES 💖</span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-rose-400 opacity-0 group-hover:opacity-100 transition-opacity animate-pulse" />
            </motion.button>

            <motion.button
              animate={{ x: noButtonPos.x, y: noButtonPos.y }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              onMouseEnter={handleNoButtonHover}
              onTouchStart={handleNoButtonHover}
              className="px-12 py-6 bg-gray-500/50 text-white text-3xl font-bold rounded-full shadow-lg cursor-pointer"
            >
              NO 💔
            </motion.button>
          </div>
        </motion.div>

        {showMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full text-xl font-semibold text-pink-600 shadow-lg"
          >
            {funnyMessage}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
