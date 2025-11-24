'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ScrollIndicator = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (scrollTop / docHeight) * 100;

      setScrollProgress(scrolled);

      // Show indicator after scrolling 100px
      setIsVisible(scrollTop > 100);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth'
    });
  };

  // Calculate circle dasharray for progress
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (scrollProgress / 100) * circumference;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-8 right-8 z-50"
        >
          <div className="relative">
            {/* Progress Circle SVG */}
            <svg
              className="w-14 h-14 transform -rotate-90"
              viewBox="0 0 48 48"
            >
              {/* Background Circle */}
              <circle
                cx="24"
                cy="24"
                r={radius}
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="3"
              />

              {/* Progress Circle */}
              <circle
                cx="24"
                cy="24"
                r={radius}
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="3"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                className="transition-all duration-300 ease-out"
              />

              {/* Gradient Definition */}
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2563eb" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>

            {/* Center Button */}
            <motion.button
              onClick={scrollProgress > 90 ? scrollToTop : scrollToBottom}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute inset-0 flex items-center justify-center"
              aria-label={scrollProgress > 90 ? "Scroll to top" : "Scroll down"}
            >
              <div className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gradient-to-br hover:from-blue-600 hover:to-cyan-500 transition-all duration-300 group">
                {scrollProgress > 90 ? (
                  // Up Arrow
                  <motion.svg
                    initial={{ y: 0 }}
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-5 h-5 text-gray-700 group-hover:text-white transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M5 10l7-7m0 0l7 7m-7-7v18"
                    />
                  </motion.svg>
                ) : (
                  // Down Arrow
                  <motion.svg
                    initial={{ y: 0 }}
                    animate={{ y: [0, 3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-5 h-5 text-gray-700 group-hover:text-white transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M19 14l-7 7m0 0l-7-7m7 7V3"
                    />
                  </motion.svg>
                )}
              </div>
            </motion.button>

            {/* Percentage Text (Optional - shows on hover) */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileHover={{ opacity: 1, x: -15 }}
              className="absolute right-full top-1/2 -translate-y-1/2 mr-2 px-3 py-1 bg-gray-900 text-white text-xs font-semibold rounded-full whitespace-nowrap pointer-events-none"
            >
              {Math.round(scrollProgress)}% scrolled
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ScrollIndicator;
