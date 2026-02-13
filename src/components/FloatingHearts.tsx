import { motion } from 'framer-motion';

export default function FloatingHearts() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-5xl"
          initial={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 50,
            opacity: 0,
            scale: 0,
          }}
          animate={{
            y: -100,
            opacity: [0, 1, 1, 0],
            scale: [0.5, 1.5, 1.5, 0.5],
            rotate: [0, 360],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut",
          }}
          style={{
            left: `${Math.random() * 100}%`,
          }}
        >
          {['💕', '💖', '💗', '💓', '💝', '💘', '❤️', '🌹'][Math.floor(Math.random() * 8)]}
        </motion.div>
      ))}
    </div>
  );
}
