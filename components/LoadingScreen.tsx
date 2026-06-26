
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const LoadingScreen: React.FC = () => {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 1;
      });
    }, 15); // Adjust for speed

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center text-white"
    >
      <div className="w-64 md:w-96 space-y-4">
        <div className="flex justify-between items-end">
          <motion.h1 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold tracking-[0.3em] uppercase"
          >
            Deancv
          </motion.h1>
          <span className="text-xs font-mono opacity-50">{percent}%</span>
        </div>
        
        <div className="h-[1px] w-full bg-white/10 relative overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${percent}%` }}
            className="absolute top-0 left-0 h-full bg-white"
          />
        </div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-[10px] uppercase tracking-[0.2em] font-medium text-center pt-2 text-white/40"
        >
          Architecting Experience
        </motion.p>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
