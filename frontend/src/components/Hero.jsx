'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { usePathname } from "next/navigation";

// Typing Animation Hook
const useTypingAnimation = (text, isActive, duration = 2000) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setDisplayedText('');
      setIsComplete(false);
      return;
    }

    setDisplayedText('');
    setIsComplete(false);

    const chars = text.split('');
    const delay = duration / chars.length;
    let currentIndex = 0;

    const interval = setInterval(() => {
      if (currentIndex < chars.length) {
        setDisplayedText(text.substring(0, currentIndex + 1));
        currentIndex++;
      } else {
        setIsComplete(true);
        clearInterval(interval);
      }
    }, delay);

    return () => clearInterval(interval);
  }, [text, isActive, duration]);

  return { displayedText, isComplete };
};

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);


  // Scroll detection logic (same as in Nav.jsx)
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 100;
      setShowNav(scrolled);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

   const menuItems = [
    { name: "Home", href: "/" },
    { name: "Uraan", href: "/uraan" },
    { name: "Applicants", href: "/uraan/applicants" },
  ];

  const slides = [
    {
      id: 1,
      image: '/assets/home/1.jpg',
      badge: 'NCSIET-PK',
      title: 'Empowering Science. Inspiring Innovation.',
      subtitle: 'Shaping the Future',
    },
    {
      id: 2,
      image: '/assets/home/2.jpg',
      badge: 'NATIONAL CENTER FOR SCIENCE & TECHNOLOGY',
      title: 'Building Pakistan\'s Innovation Economy',
      subtitle: 'Youth-Led Transformation',
    },
    {
      id: 3,
      image: '/assets/home/3.jpg',
      badge: 'EMERGING TECHNOLOGIES PAKISTAN',
      title: 'Bridging Science, Policy & Innovation',
      subtitle: 'For a Better Tomorrow',
    },
  ];

  // Typing animations for current slide
  const titleTyping = useTypingAnimation(slides[currentSlide].title, true, 2000);
  const subtitleTyping = useTypingAnimation(slides[currentSlide].subtitle, titleTyping.isComplete, 1500);

  // Track when both typing animations are complete
  useEffect(() => {
    setIsTypingComplete(subtitleTyping.isComplete);
  }, [subtitleTyping.isComplete]);

  // Auto-rotation effect - waits for typing to complete + 3 seconds
  useEffect(() => {
    if (!isPaused && isTypingComplete) {
      const timeout = setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        setIsTypingComplete(false);
      }, 3000); // Wait 3 seconds after typing completes

      return () => clearTimeout(timeout);
    }
  }, [isPaused, isTypingComplete, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div
  className="relative h-[98vh] sm:h-[98vh] md:h-[98vh] bg-white
             w-full sm:max-w-[calc(100vw-3rem)] md:max-w-[calc(100vw-4rem)]
             overflow-hidden rounded-none sm:rounded-3xl md:rounded-[3rem]
             my-0 sm:my-2 md:mb-8 mx-0 sm:mx-4 md:mx-8"
  onMouseEnter={() => setIsPaused(true)}
  onMouseLeave={() => setIsPaused(false)}
>


      {/* Top Nav Links inside Hero (only when Navbar hidden) */}
      {!showNav && (
        <>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute top-0 left-0 w-full z-20 px-4 sm:px-6 md:px-10 pt-3 sm:pt-4"
          >
            <div className="flex items-center justify-between">
              {/* Logo - Left side */}
              <div className="flex items-center">
                <a href="/" className="flex items-center gap-2 lg:gap-3">
                  <div className="flex bg-white items-center gap-0 shadow-lg rounded-lg overflow-hidden">
                    <div className="h-9 w-9 sm:h-10 sm:w-10 md:h-12 md:w-12 relative bg-white p-1 sm:p-1.5 flex-shrink-0">
                      <Image
                        src="/logo.png"
                        alt="NCSIET-PK Logo"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div className="h-9 sm:h-10 md:h-12 flex items-center bg-[#01411C] px-2 sm:px-2.5 md:px-3">
                      <span className="text-sm sm:text-base md:text-xl font-bold text-white whitespace-nowrap">
                        NCSIET-PK
                      </span>
                    </div>
                  </div>
                  <div className="hidden lg:flex flex-col">
                    <span className="text-[10px] text-white leading-tight">National Center for Science,</span>
                    <span className="text-[10px] text-white leading-tight">Innovation & Emerging Technologies</span>
                  </div>
                </a>
              </div>

              {/* Nav Links - Right side - Hidden on mobile */}
              <div className="hidden lg:flex items-center gap-3">
                {menuItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`px-5 py-2 rounded-full border-b-3 border-white text-white text-sm font-medium transition-all ${
                      pathname === item.href
                        ? "bg-[#01411C] border-[#01411C]"
                        : "hover:bg-[#01411C] "
                    }`}
                  >
                    {item.name}
                  </a>
                ))}
              </div>

              {/* Burger Menu - Visible on mobile - RIGHT SIDE */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={toggleMenu}
                className="lg:hidden p-2 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
                aria-label="Toggle menu"
              >
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </motion.button>
            </div>
          </motion.div>

          {/* Mobile Menu Dropdown */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="absolute top-16 left-4 right-4 sm:left-6 sm:right-6 md:left-10 md:right-10 z-30 lg:hidden overflow-hidden"
              >
                <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20">
                  <div className="px-6 py-4 space-y-3">
                    {menuItems.map((item, index) => {
                      const isActive = pathname === item.href;
                      return (
                        <motion.a
                          key={item.name}
                          href={item.href}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          onClick={() => setIsMenuOpen(false)}
                          className={`block py-3 px-6 rounded-full text-center text-base font-medium border transition-all duration-200 ${
                            isActive
                              ? "bg-green-600 text-white border-green-600"
                              : "bg-white text-gray-700 border-gray-300 hover:bg-green-600 hover:text-white hover:border-green-600"
                          }`}
                        >
                          {item.name}
                        </motion.a>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}

      {/* Background Image Carousel with Ken Burns Effect */}
      <AnimatePresence initial={false}>
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          {/* Animated Image with continuous Ken Burns (slow zoom) effect */}
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1 }}
            animate={{ scale: 1.05 }}
            transition={{
              duration: 6.5,
              ease: 'linear'
            }}
          >
            <Image
              src={slides[currentSlide].image}
              alt={slides[currentSlide].title}
              fill
              priority
              quality={90}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
          {/* Dark overlay with green tint - darker green from left fading to right */}
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 via-green-800/40 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Left Navigation Notch with Arrows - Hidden on mobile */}
      <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 z-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-r-3xl shadow-2xl overflow-hidden"
        >
          <button
            onClick={prevSlide}
            className="block p-4 transition-colors bg-[#eaf1ff]"
            aria-label="Previous slide"
          >
            <motion.div
              whileHover={{ x: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg
                className="w-6 h-6 text-gray-700 hover:text-green-600 "
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </motion.div>
          </button>
          <button
            onClick={nextSlide}
            className="block p-4 bg-[#eaf1ff] transition-colors"
            aria-label="Next slide"
          >
            <motion.div
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg
                className="w-6 h-6 text-gray-700 hover:text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </motion.div>
          </button>
        </motion.div>
      </div>

      {/* Hero Content */}
      <div className="absolute inset-0 z-10 flex items-center justify-center px-6 sm:px-8">
        <div className="text-center max-w-5xl w-full -mt-8 sm:mt-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="mb-4 sm:mb-6 md:mb-8 inline-block"
              >
                <span className="px-3 py-1 sm:px-4 sm:py-2 md:px-6 md:py-2 rounded-full border-2 border-white/50 text-white text-xs sm:text-sm font-medium tracking-wider backdrop-blur-sm bg-white/10">
                  {slides[currentSlide].badge}
                </span>
              </motion.div>

              {/* Main Heading with Typing Animation */}
              <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-3 sm:mb-3 md:mb-4 leading-tight px-2 min-h-[1.2em]">
                {titleTyping.displayedText}
                {!titleTyping.isComplete && (
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="inline-block ml-1"
                  >
                    |
                  </motion.span>
                )}
              </h1>

             {/* Subtitle with Typing Animation */}
            <p className="sm:text-xl md:text-3xl lg:text-4xl font-light text-white/90 mb-6 min-h-[1.2em]">
              {subtitleTyping.displayedText}
              {titleTyping.isComplete && !subtitleTyping.isComplete && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="inline-block ml-1"
                >
                  |
                </motion.span>
              )}
            </p>

            {/* CTA Buttons (Visible for all devices) */}
            {/* <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: subtitleTyping.isComplete ? 1 : 0, y: subtitleTyping.isComplete ? 0 : 20 }}
              transition={{ duration: 0.5 }}
              className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <motion.a
                href="/uraan"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-16 py-5 rounded-full bg-green-600 text-white font-bold text-xl hover:bg-green-700 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Uraan
              </motion.a>

              <motion.a
                href="/uraan/applicants"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-16 py-5 rounded-full bg-white text-green-600 font-bold text-xl hover:bg-gray-100 transition-all duration-300 shadow-md hover:shadow-lg border-2 border-green-600"
              >
                Applicants
              </motion.a>
            </motion.div> */}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Right Notch with Buttons - Hidden on mobile */}
      <div className="hidden md:block absolute bottom-0 right-0 z-20">
        <motion.div
          initial={{ opacity: 0, x: 50, y: 50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ delay: 0.6, type: 'spring', stiffness: 100 }}
          className="relative"
        >
          {/* Decorative Lines */}
          <div className="absolute -top-32 right-24 w-64 h-64 pointer-events-none">
            <svg className="w-full h-full opacity-30" viewBox="0 0 200 200">
              <defs>
                <linearGradient id="gridGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="white" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="emerald" stopOpacity="0.8" />
                </linearGradient>
              </defs>
              {Array.from({ length: 10 }).map((_, i) => (
                <g key={i}>
                  <line
                    x1={i * 20}
                    y1="0"
                    x2={i * 20}
                    y2="200"
                    stroke="url(#gridGradient)"
                    strokeWidth="1"
                  />
                  <line
                    x1="0"
                    y1={i * 20}
                    x2="200"
                    y2={i * 20}
                    stroke="url(#gridGradient)"
                    strokeWidth="1"
                  />
                </g>
              ))}
            </svg>
          </div>

        
        </motion.div>
      </div>

      {/* Slide Indicators with Progress */}
      <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2 sm:gap-3">
        {slides.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setCurrentSlide(index)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="relative"
            aria-label={`Go to slide ${index + 1}`}
          >
            <div
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-white w-6 sm:w-8'
                  : 'bg-white/50 hover:bg-white/75'
              }`}
            />
            {/* Progress indicator for active slide */}
            {index === currentSlide && !isPaused && (
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-white"
                initial={{ scale: 1 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{
                  duration: 5,
                  ease: 'linear',
                  repeat: Infinity
                }}
              />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default Hero;
