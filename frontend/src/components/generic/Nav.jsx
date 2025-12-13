"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import Image from "next/image";

const Nav = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showNav, setShowNav] = useState(false); // navbar visibility

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Vision 2030", href: "/future-plans" },
    { name: "Uraan", href: "/uraan" },
    { name: "Applicants", href: "/uraan/applicants" },
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Pages where navbar should always be visible
  const alwaysShowNavPages = ['/about', '/future-plans'];
  const shouldAlwaysShow = alwaysShowNavPages.includes(pathname);

  useEffect(() => {
    const handleScroll = () => {
      if (shouldAlwaysShow) {
        setShowNav(true);
      } else {
        const scrolled = window.scrollY > 100;
        setShowNav(scrolled);
      }
    };

    handleScroll(); // check on mount
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [shouldAlwaysShow]);

  return (
    <AnimatePresence>
      {showNav && (
        <motion.nav
          key="navbar"
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-xl shadow-lg border-b border-white/40"
          style={{
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          }}
        >
          <div className="max-w-7xl h-20 mx-auto px-6 py-2 flex items-center justify-between">

            {/* Logo - Left side */}
            <div className="flex items-center">
              <a href="/" className="flex items-center gap-2">
                <div className="flex items-center gap-0 shadow-md rounded-lg overflow-hidden">
                  <div className="h-12 w-12 relative bg-white p-1 flex-shrink-0">
                    <Image
                      src="/logo.png"
                      alt="NCSIET-PK Logo"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="h-12 flex items-center bg-[#01411C] px-2">
                    <span className="text-sm font-bold text-white whitespace-nowrap">
                      NCSIET-PK
                    </span>
                  </div>
                </div>
                <div className="hidden lg:flex flex-col">
                  <span className="text-[10px] text-gray-900 leading-tight font-medium">National Center for Science,</span>
                  <span className="text-[10px] text-gray-900 leading-tight font-medium">Innovation & Emerging Technologies</span>
                </div>
              </a>
            </div>

            {/* Menu Items - Right side */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="hidden lg:flex items-center gap-2"
            >
              {menuItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-green-600 text-white"
                        : "text-gray-700 hover:bg-green-600 hover:text-white"
                    }`}
                  >
                    {item.name}
                  </a>
                );
              })}
            </motion.div>

            {/* Burger Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleMenu}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6 text-gray-700"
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

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="lg:hidden overflow-hidden border-t border-gray-100 bg-white"
              >
                <div className="px-8 py-6 space-y-3">
                  {menuItems.map((item, index) => {
                    const isActive = pathname === item.href;
                    return (
                      <motion.a
                        key={item.name}
                        href={item.href}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => setIsMenuOpen(false)}
                        className={`block py-3 px-6 rounded-full text-center text-base font-medium transition-all duration-300 ${
                          isActive
                            ? "bg-green-600 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-green-600 hover:text-white"
                        }`}
                      >
                        {item.name}
                      </motion.a>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};

export default Nav;
