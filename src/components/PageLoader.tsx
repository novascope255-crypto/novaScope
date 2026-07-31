import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, Sparkles } from 'lucide-react';

interface PageLoaderProps {
  onComplete?: () => void;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsVisible(false);
            if (onComplete) onComplete();
          }, 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 60);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white"
        >
          {/* Subtle Background Glow */}
          <div className="absolute w-96 h-96 rounded-full bg-blue-600/15 blur-3xl pointer-events-none animate-pulse" />

          <div className="relative flex flex-col items-center space-y-6 z-10 px-6 text-center max-w-md">
            {/* Logo Badge */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="relative p-5 rounded-2xl bg-slate-900 border border-blue-500/30 shadow-2xl shadow-blue-500/20"
            >
              <div className="absolute -top-2 -right-2 text-sky-400">
                <Sparkles className="w-5 h-5 animate-bounce" />
              </div>
              <GraduationCap className="w-12 h-12 text-blue-400" />
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="space-y-1"
            >
              <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-white via-sky-200 to-blue-400 bg-clip-text text-transparent">
                Home Tuition in Kathmandu
              </h1>
              <p className="text-xs text-slate-400 font-medium">
                Math • Physics • Chemistry by Abhishek Sir
              </p>
            </motion.div>

            {/* Progress Bar Container */}
            <div className="w-full bg-slate-800/80 rounded-full h-2 p-0.5 overflow-hidden border border-slate-700/50">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 to-sky-400 rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.1 }}
              />
            </div>

            <div className="flex items-center justify-between w-full text-xs text-slate-400 px-1 font-mono">
              <span>Loading experience...</span>
              <span className="text-sky-400 font-bold">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
