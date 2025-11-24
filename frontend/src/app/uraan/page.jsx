'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Server, Heart, Brain, Sprout, Factory, Laptop, GraduationCap, Building2,
  Scale, Shield, Globe, Handshake, Database, Code, Wrench, FileText,
  Copyright, FileCheck, GitBranch, FileCode, Lock, AlertTriangle,
  ChevronLeft, ChevronRight, CheckCircle, Lightbulb, Settings, MessageCircle,
  Mic, Trophy, ChevronDown, ChevronUp, Sparkles, Users,
  FactoryIcon, Venus
} from 'lucide-react';

export default function UraanPage() {
  const pathname = usePathname();
  const [currentResource, setCurrentResource] = useState(0);
  const [currentPartner, setCurrentPartner] = useState(0);
  const [expandedFaq, setExpandedFaq] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [heroScroll, setHeroScroll] = useState(0);
  const [showNav, setShowNav] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Smooth scroll progress tracking
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const progress = (scrollTop / (documentHeight - windowHeight)) * 100;
      setScrollProgress(progress);

      // Hero scroll tracking for scroll-triggered effects
      const heroScrollValue = Math.min(scrollTop / windowHeight, 1);
      setHeroScroll(heroScrollValue);

      // Navbar visibility tracking
      const scrolled = window.scrollY > 100;
      setShowNav(scrolled);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll behavior
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "Uraan", href: "/uraan" },
    { name: "Applicants", href: "/uraan/applicants" },
  ];

  const resources = [
    { icon: Database, title: 'OpenWeather API' },
    { icon: Code, title: 'Kaggle' },
    { icon: Wrench, title: 'WHO, FAO, World Bank, UNDP' },
    { icon: FileText, title: 'HuggingFace (NLP)' },
    { icon: Factory, title: 'UCI ML Repository' },
  ];

  const ipCards = [
    { icon: Copyright, title: 'IP Ownership', description: 'Teams retain ownership of all intellectual property created during the competition' },
    { icon: FileCheck, title: 'License Terms', description: 'Government receives license for evaluation and public service implementation' },
    { icon: GitBranch, title: 'Data Usage', description: 'Strict guidelines on dataset usage and confidentiality requirements' },
    { icon: Lock, title: 'Compliance', description: 'Clear rules to ensure fair competition and legal compliance' },
    { icon: FileCode, title: 'Incubation Terms', description: 'Special agreements for winning teams entering the incubation program' },
    { icon: Lock, title: 'Confidentiality', description: 'NDA requirements for sensitive government data access' },
    { icon: AlertTriangle, title: 'Non-Compliance', description: 'Immediate disqualification for policy violations' },
  ];

  const faqs = [
    {
      question: 'What is URAAN AI Techathon 1.0?',
      answer: 'Uraan AI Techathon 1.0 is Pakistan’s first national AI competition launched by the Ministry of Planning, Development & Special Initiatives under the E-Pakistan Uraan Program. It aims to harness AI to solve Pakistan’s most pressing challenges across 12 thematic areas.'
    },
    {
      question: 'Who can participate?',
      answer: (<>Students, startups, professionals, interns, and innovators from across Pakistan can participate.<br />Each team must have at least one student (currently enrolled) or one intern.</>)
    },
    {
      question: 'What are the thematic areas of the competition?',
      answer: 'There are 12 thematic areas including healthcare, agriculture, fintech, governance, climate, and others. Each thematic area contains a main problem statement and sub-problems.'
    },
    {
      question: 'What are the phases of the Techathon?',
      answer: (<>The Techathon consists of three phases:
        <br /><br />
        Phase 1 (Online): Teams work on selected problem statements or submit their own project ideas.<br />
        Phase 2 (Onsite in Islamabad): Shortlisted teams compete in a one-day Techathon event.<br />
        Phase 3 (Incubation): Winners receive 6 months of incubation and mentorship to commercialize their solutions.</>)
    },
    {
      question: 'What problem statements can I work on?',
      answer: 'There are 12 diverse problem statements across sectors including AI Infrastructure, Healthcare, Education, Agriculture, Manufacturing, Software, Fintech, Public Sector, Law & Judiciary, Defense & Strategic Organizations, Energy & Climate Change, and International Collaborations.'
    },
    {
      question: 'What resources will be provided?',
      answer: 'Participants will have access to digital datasets, open-source APIs, development tools, and comprehensive documentation to support their project development.'
    },
  ];

  const partners = [
    { name: 'P@SHA', role: 'IT Industry Lead Partner', logo: '/assets/partners/pasha-logo.png' },
    { name: 'HEC', role: 'Higher Education Commission', logo: '/assets/partners/hec-logo.png' },
    { name: 'NCAI', role: 'National Center for AI', logo: '/assets/partners/ncai-logo.png' },
    { name: 'Innovation Support Fund', role: 'Innovation Partner', logo: '/assets/partners/inno-support-fund-logo.png' },
    { name: 'URAAN', role: 'Techathon Organizer', logo: '/assets/partners/logo-white.png' },
  ];

  const problemStatements = [
    { image: '/assets/programs/foundation.jpg', title: 'AI Infrastructure', description: 'Developing unified AI infrastructure for public sector datasets and localized support for Urdu/regional languages.' },
    { image: '/assets/programs/health.jpg', title: 'Healthcare', description: 'AI tools for rural diagnosis, prescription digitization, and health risk prediction.' },
    { image: '/assets/programs/education.png', title: 'Education', description: 'AI solutions for defect detection, quality control, and equipment maintenance.' },
    { image: '/assets/programs/agriculture.png', title: 'Agriculture', description: 'Early warning systems for pests, crop diseases, and climate-induced stress.' },
    { image: '/assets/programs/manufacturing.png', title: 'Manufacturing Industry', description: 'AI solutions for defect detection, quality control, and equipment maintenance.' },
    { image: '/assets/programs/software.png', title: 'Software Industry', description: 'AI solutions for defect detection, quality control, and equipment maintenance.' },
    { image: '/assets/programs/fintech.png', title: 'Fintech', description: 'AI solutions for financial inclusion, credit scoring, and fraud detection.' },
    { image: '/assets/programs/governance-thumbnail.jpg', title: 'Governance', description: 'AI-powered oversight for public spending, procurement, and citizen service delivery.' },
    { image: '/assets/programs/law.png', title: 'Law & Judiciary', description: 'Case tagging, prioritization, and legal research assistance.' },
    { image: '/assets/programs/defence.png', title: 'Defense & Strategic Organizations', description: 'SThreat detection, surveillance analytics, and cyber-defense systems.' },
    { image: '/assets/programs/energy.png', title: 'Energy & Climate Change', description: 'AI forecasting for energy demand and climate event response.' },
    { image: '/assets/programs/collaborations.jpg', title: 'International Collaborations', description: 'Standardized datasets and tools aligned with global AI ethics.' },
  ];

  const roadmapSteps = [
    { icon: CheckCircle, title: 'Team Registration', description: 'Teams and individuals can register through the online portal.' },
    // { icon: Lightbulb, title: 'Idea Submission', description: 'Submit your innovative AI solution ideas' },
    { icon: Settings, title: 'Technical Evaluation', description: 'Submitted entries will be evaluated by technical committee till 4th week of October.' },
    { icon: MessageCircle, title: 'Mentorship and Incubation', description: '04 winner teams will be awarded by cash prizes and shifted to phase 3 where they will get the incubation and mentorship tentatively for 6 months' },
    { icon: Mic, title: 'National Final', description: 'Top Scorer teams will be invited for Phase 2 – Techathon Day at Islamabad. No TA/DA or accommodation will be awarded to any team.' },
    { icon: Trophy, title: 'Awards Ceremony', description: 'Techathon day will be 1 day activity and the same day 04 winner teams will be announced.' },
  ];

  const nextResource = () => setCurrentResource((prev) => (prev + 1) % resources.length);
  const prevResource = () => setCurrentResource((prev) => (prev - 1 + resources.length) % resources.length);

  const nextPartner = () => setCurrentPartner((prev) => (prev + 1) % partners.length);
  const prevPartner = () => setCurrentPartner((prev) => (prev - 1 + partners.length) % partners.length);

  // Particle animation component
  const ParticleField = () => {
    const [particles, setParticles] = useState([]);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
      setIsMounted(true);
      setParticles(
        Array.from({ length: 50 }, (_, i) => ({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 4 + 2,
          duration: Math.random() * 20 + 10,
          delay: Math.random() * 5,
          xOffset: Math.random() * 20 - 10,
        }))
      );
    }, []);

    if (!isMounted) {
      return <div className="absolute inset-0 overflow-hidden pointer-events-none" />;
    }

    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-emerald-400/30"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, particle.xOffset, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    );
  };

  // Floating geometric shapes
  const FloatingShapes = () => {
    const shapes = [
      { id: 1, x: '10%', y: '20%', size: 60, delay: 0, duration: 8 },
      { id: 2, x: '85%', y: '15%', size: 80, delay: 1, duration: 10 },
      { id: 3, x: '15%', y: '70%', size: 70, delay: 2, duration: 9 },
      { id: 4, x: '90%', y: '80%', size: 50, delay: 0.5, duration: 7 },
      { id: 5, x: '50%', y: '10%', size: 40, delay: 1.5, duration: 11 },
    ];

    return (
      <>
        {shapes.map((shape) => (
          <motion.div
            key={shape.id}
            className="absolute opacity-20"
            style={{
              left: shape.x,
              top: shape.y,
              width: `${shape.size}px`,
              height: `${shape.size}px`,
            }}
            animate={{
              y: [0, -50, 0],
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: shape.duration,
              delay: shape.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <div className="w-full h-full bg-gradient-to-br from-green-400 to-emerald-400 rounded-full blur-xl" />
          </motion.div>
        ))}
      </>
    );
  };

  // Enhanced animation variants for smoother scrolling
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94], // Custom easing for smoothness
      }
    }
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      }
    }
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      }
    }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      }
    }
  };

  return (
    <main className="w-full overflow-x-hidden relative">
      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-600 via-emerald-500 to-green-600 z-50 origin-left"
        style={{
          scaleX: scrollProgress / 100,
        }}
        initial={{ scaleX: 0 }}
      />
      {/* Hero Section */}
      <section className="relative h-[98vh] h-auto sm:h-[98vh] md:h-[98vh]
             w-full sm:max-w-[calc(100vw-3rem)] md:max-w-[calc(100vw-4rem)]
             overflow-hidden rounded-none sm:rounded-3xl md:rounded-[3rem]
             my-0 sm:my-2 md:mb-8 mx-0 sm:mx-4 md:mx-8">
        {/* Dynamic Mesh Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900">
          {/* Animated Mesh Gradient */}
          <motion.div
            className="absolute inset-0"
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{
              background: `
                radial-gradient(circle at 20% 30%, rgba(34, 197, 94, 0.6) 0%, transparent 40%),
                radial-gradient(circle at 80% 70%, rgba(16, 185, 129, 0.6) 0%, transparent 40%),
                radial-gradient(circle at 50% 50%, rgba(5, 150, 105, 0.4) 0%, transparent 50%),
                radial-gradient(circle at 10% 80%, rgba(4, 120, 87, 0.3) 0%, transparent 40%),
                radial-gradient(circle at 90% 20%, rgba(6, 95, 70, 0.3) 0%, transparent 40%)
              `,
              backgroundSize: '200% 200%',
              filter: 'blur(60px)',
            }}
          />

          {/* Mesh Grid Overlay */}
          <motion.div
            className="absolute inset-0 opacity-30"
            animate={{
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <svg className="w-full h-full" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="mesh" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M0 20h40M20 0v40" stroke="currentColor" strokeWidth="0.5" fill="none" className="text-emerald-300" />
                  <circle cx="20" cy="20" r="1.5" fill="currentColor" className="text-emerald-400" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#mesh)" />
            </svg>
          </motion.div>

          {/* Animated Circuit Board Pattern */}
          <motion.div
            className="absolute inset-0 opacity-10"
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          >
            <svg className="w-full h-full" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="circuit" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M0 20h40M20 0v40" stroke="currentColor" strokeWidth="1" fill="none" className="text-emerald-300" opacity="0.5" />
                  <circle cx="20" cy="20" r="2" fill="currentColor" className="text-emerald-400" opacity="0.6" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#circuit)" />
            </svg>
          </motion.div>

          {/* Floating Shapes */}
          <FloatingShapes />

          {/* Particle Field */}
          <ParticleField />

          {/* Glowing Grid Lines */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="gridGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#059669" stopOpacity="0.5" />
                </linearGradient>
              </defs>
              {Array.from({ length: 20 }).map((_, i) => (
                <g key={i}>
                  <motion.line
                    x1={`${i * 5}%`}
                    y1="0"
                    x2={`${i * 5}%`}
                    y2="100%"
                    stroke="url(#gridGradient)"
                    strokeWidth="1"
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: [0, 0.5, 0],
                      pathLength: [0, 1, 0],
                    }}
                    transition={{
                      duration: 3,
                      delay: i * 0.1,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-black/30" />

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
                    <div className="flex items-center gap-0 shadow-lg rounded-lg overflow-hidden">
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
                      className={`px-5 py-2 rounded-full border-b-3 border-white text-white text-sm font-medium transition-all ${pathname === item.href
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
                            className={`block py-3 px-6 rounded-full text-center text-base font-medium border transition-all duration-200 ${isActive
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

        {/* Hero Content */}
        <div className="absolute inset-0 z-10 flex items-center justify-center px-6 sm:px-8 md:px-12 lg:px-16">
          <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Column - Headings and Buttons */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-center lg:text-left order-2 lg:order-1"
            >
              <motion.h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-5 md:mb-6 relative leading-tight"
              >
                <span className="relative z-10 drop-shadow-2xl block">
                  Pakistan&apos;s Flagship
                </span>
                <span className="relative z-10 drop-shadow-2xl block bg-gradient-to-r from-green-400 via-emerald-300 to-green-400 bg-clip-text text-transparent">
                  AI Techathon
                </span>
              </motion.h1>

              {/* Sub-headline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium text-white/95 mb-4 sm:mb-5"
              >
                Build the Future with URAAN
              </motion.p>

              {/* Descriptor */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-base sm:text-lg md:text-xl font-light text-white/85  sm:mb-10"
              >
                Empowering innovators to solve real-world challenges through cutting-edge AI solutions
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              // className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center lg:justify-start"
              >
                {/* <motion.a
                  href="https://uraanpakistan.pk/uraanai/register_guidelines.php"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold rounded-full shadow-lg hover:shadow-2xl text-base md:text-lg overflow-hidden group w-full sm:w-auto"
                > */}
                {/* Button Glow */}
                {/* <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-green-500 opacity-0 group-hover:opacity-100 blur-xl"
                    animate={{
                      opacity: [0, 0.3, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  /> */}
                {/* <span className="relative z-10 flex items-center gap-2 justify-center">
                    Register Your Team
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      →
                    </motion.span>
                  </span> */}
                {/* </motion.a> */}

                {/* <motion.a
                  href="#problem-statements"
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white text-white font-semibold rounded-full hover:bg-white/20 transition-all text-base md:text-lg overflow-hidden group w-full sm:w-auto"
                >
                  {/* Button Glow */}
                {/* <motion.div
                    className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100"
                    transition={{ duration: 0.3 }}
                  /> */}
                {/* <span className="relative z-10">Submit Your Idea</span> */}
                {/* </motion.a> */}
              </motion.div>

              {/* View Applicants Link */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              // className="text-center mt-12 mr-32"
              >
                <motion.a
                  href="/uraan/applicants"
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold rounded-full shadow-lg hover:shadow-2xl text-base md:text-lg transition-all"
                >
                  <Users className="w-5 h-5" />
                  View All Applicants
                </motion.a>
              </motion.div>
            </motion.div>



            {/* Right Column - Image Slider */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="flex items-center justify-center order-1 lg:order-2 w-full overflow-hidden"
            >
              <div className="relative w-full max-w-2xl overflow-hidden py-10">
                {/* Gradient Masks for smooth fade effect at edges */}
                <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-transparent to-transparent pointer-events-none"></div>
                <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-transparent to-transparent pointer-events-none"></div>

                <motion.div
                  className="flex gap-6"
                  animate={{
                    x: ["0%", "-50%"],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{ width: "fit-content" }}
                >
                  {/* Images duplicated for seamless loop */}
                  {[
                    "/assets/ministries/it.jpg",
                    "/assets/ministries/it2.jpg",
                    "/assets/ministries/planning&comission.jpeg",
                    "/assets/ministries/planning&comission2.jpg",
                    "/assets/ministries/food&security.jpeg",
                    "/assets/ministries/food&security2.jpeg",
                    "/assets/ministries/it.jpg",
                    "/assets/ministries/it2.jpg",
                    "/assets/ministries/planning&comission.jpeg",
                    "/assets/ministries/planning&comission2.jpg",
                    "/assets/ministries/food&security.jpeg",
                    "/assets/ministries/food&security2.jpeg",
                  ].map((src, index) => (
                    <div
                      key={index}
                      className="relative w-48 h-72 sm:w-64 sm:h-64 md:w-72 md:h-80 flex-shrink-0 rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-white/5 backdrop-blur-sm group hover:scale-105 transition-transform duration-300"
                    >
                      <Image
                        src={src}
                        alt={`Slide ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      {/* Shine Effect */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 px-6 sm:px-8 bg-gradient-to-br from-green-800 to-emerald-900 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6"
          >
            {[
              { label: 'Prize Pool', value: 'PKR 5M+', icon: Trophy },
              { label: 'Participants', value: '300+', icon: Sparkles },
              { label: 'Phases', value: '3', icon: CheckCircle },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  delay: index * 0.15,
                  duration: 0.6,
                }}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.3 }
                }}
                className="relative group cursor-pointer"
              >
                {/* Card Container */}
                <div className="relative bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all">
                  {/* Content */}
                  <div className="relative z-10 text-center">
                    {/* Icon */}
                    <div className="flex justify-center mb-3">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-green-600 to-emerald-500 flex items-center justify-center shadow-lg">
                        <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                      </div>
                    </div>

                    {/* Value */}
                    <div className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">
                      {stat.value}
                    </div>

                    {/* Label */}
                    <div className="text-xs sm:text-sm font-semibold text-gray-600 uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* View Applicants Link */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-center mt-8"
          >
            {/* <motion.a
              href="/uraan/applicants"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold rounded-full shadow-lg hover:shadow-2xl text-base md:text-lg overflow-hidden group"
            >
              <Users className="w-5 h-5" />
              <span className="relative z-10">View All Applicants</span>
            </motion.a> */}
          </motion.div>
        </div>
      </section>

      {/* About the Challenge */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center relative w-fit mx-auto pb-2">
              About the Challenge
              <span
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-2/3 h-1 rounded-full bg-gradient-to-r from-green-600 to-emerald-500"
                aria-hidden="true"
                style={{ zIndex: 1, display: 'block' }}
              />
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative h-80 rounded-3xl overflow-hidden shadow-2xl bg-gray-200"
            >
              <Image
                src="/assets/about/about-uraan-ai-techathon-2025.png"
                alt="Team collaboration"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
              className="space-y-6"
            >
              <p className="text-lg text-gray-700 leading-relaxed">
                URAAN AI Techathon 1.0 is a national AI challenge aimed at fostering innovation and solving real-world problems in Pakistan. It empowers youth, promotes AI adoption, and contributes to the nation&apos;s digital transformation.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                The challenge brings together talented teams from across Pakistan to develop cutting-edge AI solutions that address critical challenges across multiple sectors, from healthcare and education to agriculture and public services.
              </p>
            </motion.div>
          </div>

          {/* Phase Objectives - Timeline Style */}
          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-green-600 via-emerald-500 to-green-600"></div>

            {/* Phases */}
            <div className="space-y-12">
              {[
                {
                  phase: '1',
                  title: 'Phase 1: Submissions',
                  description: (
                    <>
                      Teams work on sub-problems or can submit their already available project/startup.<br />
                      Submit the entry form available on website and later on we will contact you via your mentioned email to submit the code.
                    </>
                  )
                },
                {
                  phase: '2',
                  title: 'Phase 2: (Techathon Day, Islamabad)',
                  description: (
                    <>
                      Shortlisted teams will be invited for techathon day at Islamabad after the evaluation of Phase 1.<br />
                      Teams will be evaluated by judges and technical evaluation committee. Winners announced the same day.
                    </>
                  )
                },
                {
                  phase: '3',
                  title: 'Phase 3: (Incubation & Mentorship)',
                  description: 'Winning teams receive mentorship, cloud resources, and pilot opportunities to launch real products/services'
                },
              ].map((phase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.2,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                  className="relative flex items-start gap-8 pl-20"
                >
                  {/* Flag Icon */}
                  <div className="absolute left-0 w-16 h-16 rounded-full bg-gradient-to-r from-green-600 to-emerald-500 flex items-center justify-center shadow-lg z-10">
                    <div className="text-2xl font-bold text-white">{phase.phase}</div>
                  </div>

                  {/* Content Card */}
                  <div className="flex-1 bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl shadow-lg">
                    <div className="flex items-center gap-3 mb-4">
                      <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                      <h3 className="text-xl font-bold text-gray-900">{phase.title}</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{phase.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statements */}
      <section id="problem-statements" className="py-20 px-8 bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-green-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-400 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center text-white relative w-fit mx-auto pb-2">
              Problem Statements
              <span
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-2/3 h-1 rounded-full bg-gradient-to-r from-green-600 to-emerald-500"
                aria-hidden="true"
                style={{ zIndex: 1, display: 'block' }}
              />
            </h2>
            <p className="text-xl text-white/90 mt-4">
              Explore diverse problem statements across various sectors.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
            {problemStatements.map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
                whileHover={{ y: -10, scale: 1.02, transition: { duration: 0.3 } }}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl hover:bg-white/20 transition-all cursor-pointer border border-white/20 overflow-hidden"
              >
                <div className="w-full h-40 relative rounded-xl overflow-hidden mb-4">
                  <Image
                    src={problem.image}
                    alt={problem.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-bold mb-2 text-center">{problem.title}</h3>
                <p className="text-white/80 text-sm text-center">{problem.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge Roadmap */}
      <section className="py-20 px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center relative w-fit mx-auto pb-2">
              Challenge Roadmap
              <span
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-2/3 h-1 rounded-full bg-gradient-to-r from-green-600 to-emerald-500"
                aria-hidden="true"
                style={{ zIndex: 1, display: 'block' }}
              />
            </h2>
          </motion.div>

          {/* Timeline Layout */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-green-600 via-emerald-500 to-green-600 transform -translate-x-1/2"></div>

            {/* Timeline Steps */}
            <div className="space-y-12">
              {roadmapSteps.map((step, index) => {
                const isLeft = index % 2 === 0;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: index * 0.2, duration: 0.6 }}
                    className={`relative flex items-center gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    {/* Card */}
                    <motion.div
                      whileHover={{ y: -5, scale: 1.02, transition: { duration: 0.3 } }}
                      className="relative bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all w-full md:w-[calc(50%-2rem)]"
                    >
                      {/* Icon */}
                      <div className="w-14 h-14 rounded-full bg-gradient-to-r from-green-600 to-emerald-500 flex items-center justify-center mb-4">
                        <step.icon className="w-7 h-7 text-white" />
                      </div>

                      {/* Content */}
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                    </motion.div>

                    {/* Center Circle on Timeline */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 + 0.3, type: 'spring', stiffness: 200 }}
                      className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-r from-green-600 to-emerald-500 items-center justify-center shadow-lg z-10 border-4 border-white"
                    >
                      <span className="text-lg font-bold text-white">{index + 1}</span>
                    </motion.div>

                    {/* Spacer for the other side (mobile hidden) */}
                    <div className="hidden md:block w-[calc(50%-2rem)]"></div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 px-8 bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900 text-white relative overflow-hidden">
        {/* Animated Web Network Background */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice">
            {/* Animated connecting lines */}
            {[
              { x1: 100, y1: 100, x2: 300, y2: 200 },
              { x1: 300, y1: 200, x2: 500, y2: 150 },
              { x1: 500, y1: 150, x2: 700, y2: 250 },
              { x1: 700, y1: 250, x2: 900, y2: 200 },
              { x1: 900, y1: 200, x2: 800, y2: 400 },
              { x1: 800, y1: 400, x2: 600, y2: 500 },
              { x1: 600, y1: 500, x2: 400, y2: 450 },
              { x1: 400, y1: 450, x2: 200, y2: 550 },
              { x1: 200, y1: 550, x2: 100, y2: 400 },
              { x1: 100, y1: 400, x2: 100, y2: 100 },
              { x1: 300, y1: 200, x2: 400, y2: 450 },
              { x1: 500, y1: 150, x2: 600, y2: 500 },
              { x1: 700, y1: 250, x2: 600, y2: 500 },
              { x1: 200, y1: 550, x2: 400, y2: 450 },
              { x1: 100, y1: 400, x2: 400, y2: 450 },
            ].map((line, i) => (
              <motion.line
                key={i}
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
                stroke="url(#lineGradient)"
                strokeWidth="1.5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{
                  pathLength: [0, 1, 0],
                  opacity: [0, 0.6, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeInOut",
                }}
              />
            ))}

            {/* Gradient for lines */}
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#fbbf24" stopOpacity="0" />
                <stop offset="50%" stopColor="#fbbf24" stopOpacity="1" />
                <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Animated nodes/circles */}
            {[
              { cx: 100, cy: 100 },
              { cx: 300, cy: 200 },
              { cx: 500, cy: 150 },
              { cx: 700, cy: 250 },
              { cx: 900, cy: 200 },
              { cx: 800, cy: 400 },
              { cx: 600, cy: 500 },
              { cx: 400, cy: 450 },
              { cx: 200, cy: 550 },
              { cx: 100, cy: 400 },
            ].map((node, i) => (
              <g key={`node-${i}`}>
                {/* Outer ring pulse */}
                <motion.circle
                  cx={node.cx}
                  cy={node.cy}
                  r="8"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="2"
                  animate={{
                    r: [8, 20, 8],
                    opacity: [0.8, 0, 0.8],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.3,
                    ease: "easeOut",
                  }}
                />
                {/* Inner circle */}
                <motion.circle
                  cx={node.cx}
                  cy={node.cy}
                  r="6"
                  fill="#fbbf24"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.6, 1, 0.6],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.3,
                    ease: "easeInOut",
                  }}
                />
              </g>
            ))}
          </svg>
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none opacity-30">
          {[
            { left: 10, top: 20, xOffset: 10, duration: 6, delay: 0 },
            { left: 25, top: 15, xOffset: -8, duration: 7, delay: 1 },
            { left: 40, top: 60, xOffset: 12, duration: 5.5, delay: 2 },
            { left: 55, top: 30, xOffset: -10, duration: 6.5, delay: 0.5 },
            { left: 70, top: 75, xOffset: 15, duration: 7.5, delay: 1.5 },
            { left: 15, top: 80, xOffset: -12, duration: 6, delay: 2.5 },
            { left: 85, top: 25, xOffset: 8, duration: 5.5, delay: 3 },
            { left: 32, top: 45, xOffset: -15, duration: 7, delay: 0.8 },
            { left: 65, top: 10, xOffset: 10, duration: 6.5, delay: 1.8 },
            { left: 48, top: 90, xOffset: -8, duration: 5, delay: 2.8 },
            { left: 78, top: 55, xOffset: 12, duration: 7.5, delay: 3.5 },
            { left: 20, top: 35, xOffset: -10, duration: 6, delay: 4 },
            { left: 90, top: 70, xOffset: 15, duration: 5.5, delay: 0.3 },
            { left: 35, top: 5, xOffset: -12, duration: 7, delay: 1.3 },
            { left: 60, top: 85, xOffset: 8, duration: 6.5, delay: 2.3 },
            { left: 12, top: 50, xOffset: -15, duration: 5.5, delay: 3.3 },
            { left: 75, top: 40, xOffset: 10, duration: 7, delay: 4.3 },
            { left: 42, top: 65, xOffset: -8, duration: 6, delay: 0.6 },
            { left: 88, top: 18, xOffset: 12, duration: 5.5, delay: 1.6 },
            { left: 28, top: 95, xOffset: -10, duration: 7.5, delay: 2.6 },
          ].map((particle, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-yellow-400 rounded-full"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
              }}
              animate={{
                y: [0, -50, 0],
                x: [0, particle.xOffset, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-white mb-4 text-center relative w-fit mx-auto"
              animate={{
                textShadow: [
                  '0 0 20px rgba(255,215,0,0.3)',
                  '0 0 40px rgba(255,215,0,0.5)',
                  '0 0 20px rgba(255,215,0,0.3)',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              Awards & Recognition
              <span
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-2/3 h-1 rounded-full bg-gradient-to-r from-yellow-400 via-emerald-400 to-pink-400"
                aria-hidden="true"
                style={{ zIndex: 1, display: 'block' }}
              />
            </motion.h2>
            <p className="text-xl text-white/90 mt-4">Celebrating Excellence and Innovation</p>
          </motion.div>

          {/* Podium Layout */}
          <div className="relative mb-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end max-w-5xl mx-auto">
              {/* 2nd Place - Silver */}
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="relative group cursor-pointer"
              >
                {/* Glow Effect */}
                <motion.div
                  className="absolute -inset-4 bg-gradient-to-r from-gray-400 to-gray-500 rounded-3xl blur-2xl opacity-0 group-hover:opacity-60"
                  animate={{
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />

                <div className="relative bg-gradient-to-br from-gray-300 via-gray-200 to-gray-400 p-8 rounded-3xl shadow-2xl text-center border-4 border-gray-100">
                  {/* Trophy Icon */}
                  <motion.div
                    animate={{
                      rotate: [0, -5, 5, 0],
                      y: [0, -5, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <Trophy className="w-16 h-16 mx-auto mb-4 text-gray-600" />
                  </motion.div>

                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center mx-auto mb-4 shadow-xl border-4 border-white">
                    <span className="text-4xl font-bold text-gray-700">2</span>
                  </div>

                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Silver Excellence</h3>
                  <motion.p
                    className="text-3xl font-extrabold text-gray-900 mb-2"
                    animate={{
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    PKR 20,00,000
                  </motion.p>
                  <p className="text-gray-700 text-sm font-medium">Incubation & Mentorship</p>
                </div>
              </motion.div>

              {/* 1st Place - Gold (Elevated) */}
              <motion.div
                initial={{ opacity: 0, y: 100, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, type: 'spring', stiffness: 100 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="relative group cursor-pointer md:-mt-8"
              >
                {/* Glow Effect */}
                <motion.div
                  className="absolute -inset-4 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-3xl blur-3xl"
                  animate={{
                    opacity: [0.5, 0.8, 0.5],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />

                <div className="relative bg-gradient-to-br from-yellow-300 via-yellow-200 to-yellow-400 p-10 rounded-3xl shadow-2xl text-center border-4 border-yellow-100">
                  {/* Trophy Icon */}
                  <motion.div
                    animate={{
                      rotate: [0, -10, 10, 0],
                      y: [0, -10, 0],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <Trophy className="w-20 h-20 mx-auto mb-4 text-yellow-700" />
                  </motion.div>

                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-100 to-yellow-300 flex items-center justify-center mx-auto mb-4 shadow-xl border-4 border-white">
                    <span className="text-5xl font-bold text-yellow-800">1</span>
                  </div>

                  <h3 className="text-2xl font-bold text-yellow-900 mb-2">Gold Champion</h3>
                  <motion.p
                    className="text-4xl font-extrabold text-yellow-900 mb-2"
                    animate={{
                      scale: [1, 1.08, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    PKR 25,00,000
                  </motion.p>
                  <p className="text-yellow-800 text-sm font-medium">Incubation & Mentorship</p>

                  {/* Sparkles */}
                  <div className="absolute top-4 right-4">
                    <Sparkles className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <Sparkles className="w-6 h-6 text-yellow-500" />
                  </div>
                </div>
              </motion.div>

              {/* 3rd Place - Bronze */}
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="relative group cursor-pointer"
              >
                {/* Glow Effect */}
                <motion.div
                  className="absolute -inset-4 bg-gradient-to-r from-orange-400 to-orange-500 rounded-3xl blur-2xl opacity-0 group-hover:opacity-60"
                  animate={{
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />

                <div className="relative bg-gradient-to-br from-orange-300 via-orange-200 to-orange-400 p-8 rounded-3xl shadow-2xl text-center border-4 border-orange-100">
                  {/* Trophy Icon */}
                  <motion.div
                    animate={{
                      rotate: [0, -5, 5, 0],
                      y: [0, -5, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <Trophy className="w-16 h-16 mx-auto mb-4 text-orange-700" />
                  </motion.div>

                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-100 to-orange-300 flex items-center justify-center mx-auto mb-4 shadow-xl border-4 border-white">
                    <span className="text-4xl font-bold text-orange-800">3</span>
                  </div>

                  <h3 className="text-2xl font-bold text-orange-900 mb-2">Bronze Innovator</h3>
                  <motion.p
                    className="text-3xl font-extrabold text-orange-900 mb-2"
                    animate={{
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    PKR 15,00,000
                  </motion.p>
                  <p className="text-orange-700 text-sm font-medium">Incubation & Mentorship</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Women in Tech Award - Enhanced */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 100 }}
            whileHover={{ scale: 1.03, y: -5 }}
            className="max-w-2xl mx-auto relative group cursor-pointer"
          >
            {/* Animated Glow */}
            <motion.div
              className="absolute -inset-6 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-500 rounded-3xl blur-3xl"
              animate={{
                opacity: [0.4, 0.7, 0.4],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            <div className="relative bg-gradient-to-br from-pink-400 via-pink-300 to-purple-400 p-10 rounded-3xl shadow-2xl text-center border-4 border-pink-100">
              {/* Decorative Elements */}
              <div className="absolute top-4 left-4">
                <Sparkles className="w-8 h-8 text-pink-600" />
              </div>
              <div className="absolute top-4 right-4">
                <Sparkles className="w-8 h-8 text-purple-600" />
              </div>
              <div className="absolute bottom-4 left-4">
                <Sparkles className="w-6 h-6 text-pink-600" />
              </div>
              <div className="absolute bottom-4 right-4">
                <Sparkles className="w-6 h-6 text-purple-600" />
              </div>

              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-100 to-purple-200 flex items-center justify-center mx-auto mb-6 shadow-xl border-4 border-white"
              >
                <Venus className="w-12 h-12 text-pink-900" />
              </motion.div>

              <h3 className="text-3xl font-bold text-pink-900 mb-3">Women in Tech Award</h3>
              <motion.p
                className="text-4xl font-extrabold text-pink-900 mb-3"
                animate={{
                  scale: [1, 1.08, 1],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                PKR 10,00,000
              </motion.p>
              <p className="text-pink-900 text-lg font-medium mb-2">Incubation & Mentorship</p>
              {/* <p className="text-pink-800/90 text-base">For the top female-led team</p> */}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Datasets & Resources */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 relative inline-block pb-2">
              Datasets & Resources
              <span
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-2/3 h-1 rounded-full bg-gradient-to-r from-green-600 to-emerald-500"
                aria-hidden="true"
                style={{ zIndex: 1, display: 'block' }}
              />
            </h2>
          </motion.div>

          {/* Datasets & Resources Carousel Strip */}
          <div className="relative">
            <div className="overflow-hidden rounded-3xl w-full">
              <motion.div
                className="flex items-stretch gap-8"
                style={{
                  width: "100%",
                  // Add some padding to avoid abrupt start/end
                  padding: "24px 0"
                }}
                animate={{
                  x: ["0%", "-50%"]
                }}
                transition={{
                  repeat: Infinity,
                  duration: resources.length * 2, // Adjust this value to control speed
                  ease: "linear"
                }}
              >
                {/* To achieve continuous loop, repeat the cards twice */}
                {[...resources, ...resources].map((res, idx) => {
                  const Icon = res.icon;
                  return (
                    <div
                      key={idx}
                      className="min-w-[22%] max-w-[22%] flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl shadow-md"
                      style={{
                        flex: '0 0 22%', // 4.5 cards visible, so exactly 4 visible at a time with gap
                        marginRight: idx === [...resources, ...resources].length - 1 ? 0 : "2.5%"
                      }}
                    >
                      <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-500 flex items-center justify-center mb-4">
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1 text-center">{res.title}</h3>
                      <p className="text-gray-600 text-center text-sm">{res.description}</p>
                    </div>
                  );
                })}
              </motion.div>
            </div>
          </div>
          {/* Remove indicators/buttons as they're not relevant in the automatic strip */}
        </div>
      </section>

      {/* Intellectual Property & Data Usage */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 relative inline-block pb-2">
              Intellectual Property & Data Usage
              <span
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-2/3 h-1 rounded-full bg-gradient-to-r from-green-600 to-emerald-500"
                aria-hidden="true"
                style={{ zIndex: 1, display: 'block' }}
              />
            </h2>
          </motion.div>

          <div className="w-full mb-12 flex flex-col items-center">
            {/* Top Row: 4 cards */}
            <div className="w-full flex justify-center gap-6 mb-8">
              {ipCards.slice(0, 4).map((card, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all flex-1 min-w-[220px] max-w-xs"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 flex items-center justify-center mb-4">
                    <card.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{card.title}</h3>
                  <p className="text-gray-600 text-sm">{card.description}</p>
                </motion.div>
              ))}
            </div>
            {/* Bottom Row: 3 cards centered */}
            <div className="w-full flex justify-center gap-6">
              {/* Spacer to center the 3 cards under the 4 above */}
              <div className="flex-1 max-w-xs invisible md:block"></div>
              {ipCards.slice(4).map((card, index) => (
                <motion.div
                  key={index + 4}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (index + 4) * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all flex-1 min-w-[220px] max-w-xs"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 flex items-center justify-center mb-4">
                    <card.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{card.title}</h3>
                  <p className="text-gray-600 text-sm">{card.description}</p>
                </motion.div>
              ))}
              <div className="flex-1 max-w-xs invisible md:block"></div>
            </div>
          </div>

          <div className="text-center">
            {/* <motion.a
              href="https://uraanpakistan.pk/uraanai/ip-data-usage.php"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold rounded-full hover:from-green-700 hover:to-emerald-600 transition-all shadow-lg"
            >
              Read Full Policy
            </motion.a> */}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 relative inline-block pb-2">
              Frequently Asked Questions
              <span
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-2/3 h-1 rounded-full bg-gradient-to-r from-green-600 to-emerald-500"
                aria-hidden="true"
                style={{ zIndex: 1, display: 'block' }}
              />
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="border border-gray-200 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? -1 : index)}
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                  {expandedFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-green-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                <AnimatePresence>
                  {expandedFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 bg-gradient-to-r from-green-50 to-emerald-50">
                        <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* <div className="text-center mt-12">
            <motion.a
              href="https://uraanpakistan.pk/uraanai/faqs.php"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold rounded-full hover:from-green-700 hover:to-emerald-600 transition-all shadow-lg"
            >
              View All FAQs
            </motion.a>
          </div> */}
        </div>
      </section>

      {/* Partners & Stakeholders */}
      <section className="py-20 px-8 bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-green-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-400 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 relative inline-block pb-2">
              Partners & Stakeholders
              <span
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-2/3 h-1 rounded-full bg-gradient-to-r from-green-600 to-emerald-500"
                aria-hidden="true"
                style={{ zIndex: 1, display: 'block' }}
              />
            </h2>
            <p className="text-xl text-white/90 mt-4">
              Collaborating to empower the next generation of AI innovators.
            </p>
          </motion.div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPartner}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  className="bg-white/10 backdrop-blur-sm p-12 rounded-3xl text-center"
                >
                  <div className="relative w-64 h-32 mx-auto mb-6">
                    <Image
                      src={partners[currentPartner].logo}
                      alt={partners[currentPartner].name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{partners[currentPartner].name}</h3>
                  <p className="text-white/80">{partners[currentPartner].role}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              onClick={prevPartner}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm shadow-lg flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={nextPartner}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm shadow-lg flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Partner Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {partners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPartner(index)}
                className={`h-3 rounded-full transition-all ${index === currentPartner ? 'bg-white w-8' : 'bg-white/30 w-3'
                  }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Ready to Compete CTA */}
      <section className="py-20 px-8 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 relative inline-block pb-2">
              Ready to Compete?
              <span
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-2/3 h-1 rounded-full bg-gradient-to-r from-green-600 to-emerald-500"
                aria-hidden="true"
                style={{ zIndex: 1, display: 'block' }}
              />
            </h2>
            <p className="text-xl text-gray-600 mb-10 mt-6">
              Register your team now and embark on your AI innovation journey.
            </p>
            {/* <motion.a
              href="https://uraanpakistan.pk/uraanai/register_guidelines.php"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-12 py-5 bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold text-lg rounded-full hover:from-green-700 hover:to-emerald-600 transition-all shadow-xl hover:shadow-2xl"
            >
              Register Now
            </motion.a> */}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
