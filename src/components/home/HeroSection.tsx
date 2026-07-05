'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeroSectionProps {
  name: string;
  greeting: string;
  sometimesI: string;
  rotatingTexts: string[];
}

export default function HeroSection({ name, greeting, sometimesI, rotatingTexts }: HeroSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % rotatingTexts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [rotatingTexts.length]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-8 rounded-xl px-6 py-6 sm:px-8 sm:py-8"
      style={{ backgroundColor: 'var(--hero-bg)' }}
    >
      {/* Greeting line: $ Hi there, I'm Shulin Li */}
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-2xl sm:text-3xl font-bold text-primary mb-3 flex items-center gap-2 flex-wrap"
      >
        <motion.span
          className="text-yellow-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          $
        </motion.span>
        <motion.span
          initial={{ width: 0 }}
          animate={{ width: 'auto' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="overflow-hidden whitespace-nowrap"
        >
          {greeting}
        </motion.span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, delay: 0.6 }}
          className="text-cyan-500 font-mono"
        >
          {name}
        </motion.span>
      </motion.h1>

      {/* Rotating text line: $ Sometimes I share essays */}
      <div className="flex items-center gap-2 text-sm sm:text-base">
        <span className="text-yellow-500">$</span>
        <span className="text-neutral-600 dark:text-neutral-400">{sometimesI}</span>
        <div className="h-[24px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.span
              key={currentIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="text-cyan-500 font-bold font-mono block"
            >
              {rotatingTexts[currentIndex]}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* Divider */}
      <div className="mt-4 border-t border-dashed border-neutral-200 dark:border-neutral-700" />
    </motion.section>
  );
}
