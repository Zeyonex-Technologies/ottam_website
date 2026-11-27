import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import ottamLogo from '../assets/ottam_3-removebg-preview.png';

// Custom Animated Hamburger Icon Lines morphing to X
const HamburgerIcon = ({ isOpen }) => {
  return (
    <div className="w-6 h-5 flex flex-col justify-between items-center relative cursor-pointer">
      <motion.span
        animate={isOpen ? { rotate: 45, y: 9, backgroundColor: "#000000" } : { rotate: 0, y: 0, backgroundColor: "#000000" }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="w-full h-[3px] rounded-full origin-center"
      />
      <motion.span
        animate={isOpen ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1, backgroundColor: "#000000" }}
        transition={{ duration: 0.2 }}
        className="w-full h-[3px] rounded-full"
      />
      <motion.span
        animate={isOpen ? { rotate: -45, y: -9, backgroundColor: "#000000" } : { rotate: 0, y: 0, backgroundColor: "#000000" }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="w-full h-[3px] rounded-full origin-center"
      />
    </div>
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'Drivers', href: '/drivers' },
    { name: 'About', href: '/about' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact', href: '/contact' },
  ];

  // Throttled scroll listener using requestAnimationFrame to prevent scroll lag
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 40);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, type: 'spring' }}
        className={`fixed z-50 transition-all duration-500 left-0 right-0 mx-auto rounded-full flex items-center justify-between ${
          scrolled
            ? 'top-4 w-[92%] max-w-6xl bg-ottam-yellow/95 backdrop-blur-lg border border-amber-400/40 shadow-[0_12px_40px_rgba(255,192,0,0.25)] px-6 h-16'
            : 'top-6 w-[95%] max-w-7xl bg-ottam-yellow border border-amber-300/30 shadow-[0_8px_32px_rgba(255,192,0,0.15)] px-8 h-20'
        }`}
      >
        {/* Glow Ribbon Strip on Scroll (White-glow on Yellow navbar) */}
        {scrolled && (
          <div className="absolute top-0 left-12 right-12 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent rounded-full shadow-[0_1px_8px_rgba(255,255,255,0.8)] pointer-events-none" />
        )}

        {/* Logo */}
        <Link 
          to="/"
          className="flex-shrink-0 flex items-center gap-2 cursor-pointer relative z-50"
        >
          <div className="relative flex items-center">
            <img 
              src={ottamLogo}
              alt="OTTAM Logo" 
              className={`object-contain transition-all duration-500 ${scrolled ? 'w-[95px] md:w-[120px]' : 'w-[110px] md:w-[140px]'}`}
            />
          </div>
        </Link>
        
        {/* Desktop Navigation Links with Sliding Pill Background */}
        <div className="hidden lg:flex items-center space-x-1 relative">
          {navLinks.map((link, index) => {
            const isActive = location.pathname === link.href;
            const isHovered = hoveredIndex === index;
            
            return (
              <Link
                key={link.name}
                to={link.href}
                className="relative px-3.5 py-2 text-xs xl:text-sm font-bold transition-all duration-300 rounded-full"
                style={{ color: isActive ? '#ffc000' : '#000000' }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Active Indicator (Solid Black Pill) */}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 bg-black rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.25)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  />
                )}
                
                {/* Hover Indicator */}
                <AnimatePresence>
                  {isHovered && !isActive && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      className="absolute inset-0 bg-black/10 border border-black/10 rounded-full"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    />
                  )}
                </AnimatePresence>
                <span className="relative z-10 whitespace-nowrap">{link.name}</span>
              </Link>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center space-x-3">
          <Link 
            to="/contact"
            className="relative text-black hover:text-black/80 font-bold text-sm transition-colors py-2 px-3 group"
          >
            <span>Log in</span>
            <span className="absolute bottom-1 left-3 right-3 h-[2px] bg-black scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center rounded-full" />
          </Link>
          
          <Link 
            to="/drivers"
            className="sheen-effect bg-black text-ottam-yellow px-5 py-2.5 rounded-full font-bold text-sm shadow-md transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
          >
            <span>Book Ride</span>
            <ArrowRight size={16} className="stroke-[3]" />
          </Link>
        </div>

        {/* Mobile Menu Hamburger Button with morph and rotate */}
        <div className="lg:hidden flex items-center relative z-50">
          <motion.button 
            onClick={() => setIsOpen(!isOpen)} 
            whileTap={{ scale: 0.9 }}
            className="p-2 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            <HamburgerIcon isOpen={isOpen} />
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className={`fixed z-40 left-0 right-0 mx-auto w-[92%] rounded-3xl bg-ottam-yellow/98 backdrop-blur-xl border border-amber-400/40 p-6 shadow-2xl flex flex-col gap-6 lg:hidden ${
              scrolled ? 'top-22' : 'top-28'
            }`}
          >
            {/* Nav list */}
            <div className="flex flex-col space-y-1.5">
              {navLinks.map((link, index) => {
                const isActive = location.pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block text-base font-bold py-2.5 px-3 rounded-xl transition-colors ${
                      isActive ? 'bg-black text-ottam-yellow font-extrabold' : 'text-black hover:bg-black/5'
                    }`}
                  >
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <Link 
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="w-full text-center text-black hover:bg-black/5 border border-black/10 font-bold text-base py-3 rounded-2xl bg-white/20 transition-all"
              >
                Log in
              </Link>
              <Link 
                to="/drivers"
                onClick={() => setIsOpen(false)}
                className="w-full text-center bg-black text-ottam-yellow font-extrabold text-base py-3.5 rounded-2xl shadow-md hover:shadow-lg transition-all"
              >
                Book Ride
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
