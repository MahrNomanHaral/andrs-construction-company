import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onQuoteClick: () => void;
}

export default function Navbar({ onQuoteClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#mission' },
    { label: 'Services', href: '#services' },
    { label: 'Project Estimator', href: '#estimator' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        id="luxury-navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0F0F0F]/80 backdrop-blur-md border-b border-white/10 py-4 shadow-xl'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo Brand Title */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center space-x-3 group"
          >
            <div className="relative flex items-center justify-center w-10 h-10 border border-gold-400/50 bg-white/5 rounded-sm group-hover:border-gold-400 transition-colors duration-300">
              <Award className="w-5 h-5 text-gold-400 group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute inset-0 border border-transparent group-hover:border-gold-400/20 scale-105 transition-transform duration-300 pointer-events-none rounded-sm"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif tracking-[0.16em] text-lg font-bold text-white group-hover:text-gold-200 transition-colors duration-300 uppercase">
                Andr’s
              </span>
              <span className="font-sans text-[0.62rem] tracking-[0.35em] text-gold-400 font-semibold uppercase">
                Construction
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="font-sans text-xs tracking-widest text-stone-300 hover:text-gold-400 uppercase transition-colors duration-300 relative py-1.5 group font-medium"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gold-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center space-x-4">
            <a
              href="tel:6143300364"
              className="flex items-center space-x-2 border border-white/10 hover:border-gold-400 bg-white/5 hover:bg-gold-500/10 px-4 py-2.5 rounded-sm transition-all duration-300 active:scale-95 text-xs font-semibold tracking-wider text-white uppercase"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400 fill-gold-400/10" />
              <span>(614) 330-0364</span>
            </a>
            <button
              onClick={onQuoteClick}
              className="bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-stone-950 px-5  py-2.5 rounded-sm text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-md shadow-gold-500/10 hover:shadow-gold-500/20 active:scale-95"
            >
              Free Quote
            </button>
          </div>

          {/* Mobile Hamburg Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-stone-300 hover:text-gold-400 hover:bg-stone-900/50 rounded-md transition-all duration-300"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Offcanvas Overlay Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-0 pt-24 pb-10 bg-[#0F0F0F]/95 backdrop-blur-xl border-b border-white/10 z-40 lg:hidden shadow-2xl flex flex-col px-8"
          >
            <div className="flex flex-col space-y-5 align-middle text-center mb-8">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="font-sans text-sm tracking-widest text-stone-300 hover:text-gold-400 uppercase py-2 border-b border-stone-900/50 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="flex flex-col sm:hidden space-y-3">
              <a
                href="tel:6143300364"
                className="w-full flex items-center justify-center space-x-2 border border-white/10 bg-white/5 px-4 py-3 rounded-sm text-xs font-semibold tracking-wider text-stone-200 uppercase"
              >
                <Phone className="w-3.5 h-3.5 text-gold-400" />
                <span>Call (614) 330-0364</span>
              </a>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onQuoteClick();
                }}
                className="w-full bg-gold-400 text-stone-950 py-3 rounded-sm text-xs font-bold tracking-widest uppercase"
              >
                Free Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
