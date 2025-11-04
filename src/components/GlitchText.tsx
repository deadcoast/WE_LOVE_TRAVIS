import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface GlitchTextProps {
  children: string;
  className?: string;
  delay?: number;
}

export const GlitchText: React.FC<GlitchTextProps> = ({ 
  children, 
  className = '', 
  delay = 2000 
}) => {
  const [isGlitching, setIsGlitching] = useState(false);
  const [glitchKey, setGlitchKey] = useState(0);

  useEffect(() => {
    // Initial delay before first glitch
    const initialTimeout = setTimeout(() => {
      setIsGlitching(true);
      setGlitchKey(1);
      setTimeout(() => setIsGlitching(false), 300);
    }, delay);

    // Recurring glitch effect
    const interval = setInterval(() => {
      setIsGlitching(true);
      setGlitchKey(prev => prev + 1);
      
      setTimeout(() => {
        setIsGlitching(false);
      }, 300);
    }, 3000 + delay);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, [delay]);

  const glitchVariants = {
    normal: {
      clipPath: 'inset(0% 0% 0% 0%)',
      x: 0,
      y: 0,
    },
    glitch: {
      clipPath: [
        'inset(0% 0% 0% 0%)',
        'inset(20% 0% 80% 0%)',
        'inset(0% 0% 0% 0%)',
        'inset(40% 0% 60% 0%)',
        'inset(0% 0% 0% 0%)',
        'inset(10% 0% 90% 0%)',
        'inset(0% 0% 0% 0%)',
      ],
      x: [0, -2, 2, -1, 1, 0],
      y: [0, 1, -1, 0],
    }
  };

  return (
    <div className={`relative inline-block ${className}`}>
      {/* Main text */}
      <motion.div
        key={glitchKey}
        variants={glitchVariants}
        animate={isGlitching ? 'glitch' : 'normal'}
        transition={{ 
          duration: 0.1, 
          repeat: isGlitching ? 5 : 0,
          repeatType: 'reverse'
        }}
        className="relative z-10"
        style={{
          color: '#FF8DBD', // tickleMePink
          textShadow: '0 0 10px rgba(255, 141, 189, 0.5)',
        }}
      >
        {children}
      </motion.div>

      {/* Glitch layers */}
      {isGlitching && (
        <>
          <motion.div
            className="absolute top-0 left-0 z-0"
            style={{
              color: '#DD8BAE', // amaranthPink
              clipPath: 'inset(2% 0% 98% 0%)',
            }}
            animate={{
              x: [0, -2, 2, -1],
              y: [0, 1, -1, 0],
            }}
            transition={{ duration: 0.1, repeat: 5, repeatType: 'reverse' }}
          >
            {children}
          </motion.div>
          
          <motion.div
            className="absolute top-0 left-0 z-0"
            style={{
              color: '#BB889F', // puce
              clipPath: 'inset(-2% 0% 102% 0%)',
            }}
            animate={{
              x: [0, 2, -2, 1],
              y: [0, -1, 1, 0],
            }}
            transition={{ duration: 0.1, repeat: 5, repeatType: 'reverse' }}
          >
            {children}
          </motion.div>
        </>
      )}

      {/* Fade in effect - only on first render */}
      <motion.div
        className="absolute top-0 left-0 z-20 pointer-events-none"
        style={{
          color: '#18171B', // eerieBlack
          backgroundColor: '#18171B',
        }}
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 4, delay: delay / 1000 }}
      >
        {children}
      </motion.div>
    </div>
  );
};