import React from 'react';
import { Facebook, Instagram, Star, Hammer, Award, ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0F0F0F] border-t border-white/10 pt-16 pb-12 select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Top Branding Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-white/10 pb-12 mb-12 items-start">
          
          {/* Brand Col 1 (5 cols) */}
          <div className="md:col-span-5 space-y-5">
            <a href="#home" className="flex items-center space-x-3 group w-fit">
              <div className="flex items-center justify-center w-9 h-9 border border-gold-400/50 bg-white/5 rounded-sm">
                <Award className="w-5 h-5 text-gold-450" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif tracking-[0.16em] text-base font-bold text-white uppercase">
                  Andr’s
                </span>
                <span className="font-sans text-[0.55rem] tracking-[0.35em] text-gold-400 font-semibold uppercase">
                  Construction
                </span>
              </div>
            </a>
            <p className="text-stone-400 text-xs tracking-wider leading-relaxed max-w-sm font-light">
              Premium artisanal tile work, boutique wood flooring, and structural home remodeling services in Columbus, Ohio. Built with precision and a commitment to longevity.
            </p>
            <blockquote className="border-l border-gold-400 pl-3 italic text-[11px] text-stone-500 font-serif leading-relaxed">
              “Born to Build”
            </blockquote>
          </div>

          {/* Sourced Links Col 2 (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <span className="block font-serif text-xs tracking-[0.2em] text-gold-400 uppercase font-semibold">
              Client Area
            </span>
            <div className="flex flex-col space-y-2.5">
              <a href="#services" className="text-xs text-stone-400 hover:text-gold-300 tracking-wide font-light transition-colors">Speciality Catalog</a>
              <a href="#estimator" className="text-xs text-stone-400 hover:text-gold-300 tracking-wide font-light transition-colors">Quote Estimator</a>
              <a href="#portfolio" className="text-xs text-stone-400 hover:text-gold-300 tracking-wide font-light transition-colors">Before / After Slider</a>
              <a href="#reviews" className="text-xs text-stone-400 hover:text-gold-300 tracking-wide font-light transition-colors font-sans">Verified Reviews</a>
            </div>
          </div>

          {/* Social Links Col 3 (4 cols) */}
          <div className="md:col-span-4 space-y-5">
            <span className="block font-serif text-xs tracking-[0.2em] text-gold-400 uppercase font-semibold">
              External Connections
            </span>
            <p className="text-[10px] text-stone-500 leading-relaxed max-w-xs font-light">
              Verify our custom workmanship, safety ratings, and residential reviews on public directories.
            </p>
            
            {/* Social icons row */}
            <div className="flex items-center space-x-3.5">
              {[
                { 
                  name: 'Facebook', 
                  href: 'https://facebook.com', 
                  icon: <Facebook className="w-4 h-4" /> 
                },
                { 
                  name: 'Instagram', 
                  href: 'https://instagram.com', 
                  icon: <Instagram className="w-4 h-4" /> 
                },
                { 
                  name: 'Thumbtack', 
                  href: 'https://www.thumbtack.com', 
                  icon: <Hammer className="w-4 h-4" /> 
                },
                { 
                  name: 'Google reviews', 
                  href: 'https://www.google.com/search?q=Andrs+Construction+Co+Columbus', 
                  icon: <Star className="w-4 h-4 text-gold-400 fill-gold-400/20" /> 
                }
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 border border-white/10 bg-white/5 hover:bg-gold-500/10 hover:border-gold-400 rounded-sm flex items-center justify-center text-stone-400 hover:text-gold-200 transition-all active:scale-95"
                  title={`View our profile on ${link.name}`}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom copyright details row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] text-stone-550 border-t border-white/5 pt-4">
          <div className="flex flex-col md:flex-row items-center gap-1 md:gap-4 tracking-wider text-stone-500 font-sans">
            <span>© {new Date().getFullYear()} Andr’s Construction Co. All Rights Reserved.</span>
            <span className="hidden md:inline text-stone-800">|</span>
            <span>Registered General Contractor • Columbus, OH</span>
          </div>

          <button
            onClick={handleScrollTop}
            className="group flex items-center space-x-1.5 text-[10px] tracking-widest text-gold-400 uppercase focus:outline-none hover:text-stone-300 transition-colors"
          >
            <span>Back to Summit</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
