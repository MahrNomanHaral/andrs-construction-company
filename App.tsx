import React, { useState } from 'react';
import { Phone, ArrowUp, ShieldCheck, Mail, Sparkle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Mission from './components/Mission';
import Services from './components/Services';
import InteractiveEstimator from './components/InteractiveEstimator';
import ProjectShowcase from './components/ProjectShowcase';
import Reviews from './components/Reviews';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [prefilledMessage, setPrefilledMessage] = useState<string>('');
  const [showFloatingButton, setShowFloatingButton] = useState(true);

  // Smooth scroll callback tool
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Callback from InteractiveEstimator
  const handleEstimateApplied = (messageExcerpt: string) => {
    setPrefilledMessage(messageExcerpt);
  };

  return (
    <div className="relative min-h-screen bg-[#0d0d0c] text-stone-200 antialiased font-sans selection:bg-gold-500 selection:text-stone-900">
      
      {/* 24-hr Sticky Hot Call Ribbon at extreme top of client view for active accessibility status */}
      <div className="bg-stone-950 border-b border-stone-900 py-2.5 text-center text-[10px] tracking-[0.22em] text-white font-medium uppercase relative z-50 flex items-center justify-center space-x-2">
        <Sparkle className="w-3 h-3 text-gold-400 animate-pulse" />
        <span>Residential Remodeling Specialists Sourced in Columbus • Licensed & Bonded No. 614</span>
      </div>

      {/* Luxury Navbar */}
      <Navbar onQuoteClick={scrollToContact} />

      {/* Continuous Page Sections Stack */}
      <main>
        
        {/* Fullscreen Video Hero with tagline and logo trigger */}
        <Hero onQuoteClick={scrollToContact} />

        {/* Brand Core Pillars and Sourced values */}
        <Mission />

        {/* Hand-built interactive service profiles */}
        <Services />

        {/* Premium live price configurator widget */}
        <InteractiveEstimator onEstimateSaved={handleEstimateApplied} />

        {/* High-end project slider gallery with Before/After swipe control */}
        <ProjectShowcase />

        {/* Editorial slideshow testimonial widget */}
        <Reviews />

        {/* Map, suburbs statistics and pre-filled inquiry forms */}
        <ContactSection prefilledMessage={prefilledMessage} />

      </main>

      {/* Brand Footer */}
      <Footer />

      {/* ACCESSIBLE STICKY FLOATING QUICK CONTACT TOOL */}
      <AnimatePresence>
        {showFloatingButton && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.4, delay: 1 }}
            className="fixed bottom-6 left-6 z-40"
          >
            {/* Pulsing floating gold action anchor */}
            <a
              href="tel:6143300364"
              className="flex items-center space-x-3 bg-gold-500 hover:bg-gold-600 text-stone-950 font-bold px-5 py-4 rounded-full shadow-2.5xl transition-all duration-300 hover:scale-105 active:scale-95 group border border-gold-400/20 select-none cursor-pointer"
            >
              <div className="relative flex items-center justify-center">
                {/* Visual ripple pulse lines */}
                <div className="absolute inset-0 w-8 h-8 bg-gold-400 opacity-40 rounded-full animate-ping pointer-events-none" />
                <Phone className="w-5 h-5 text-stone-950 fill-stone-950/15" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[8px] tracking-[0.15em] uppercase font-sans text-stone-900 font-extrabold select-none">
                  Owner Desk Line
                </span>
                <span className="font-mono text-xs tracking-wider text-stone-950 font-bold select-none">
                  (614) 330-0364
                </span>
              </div>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
