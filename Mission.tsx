import React from 'react';
import { Shield, Sparkle, Handshake, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

export default function Mission() {
  const pillars = [
    {
      icon: <Sparkle className="w-6 h-6 text-gold-400" />,
      title: 'Bespoke Quality',
      description: 'We believe zero-compromise masonry, framing, and tile layouts are the default standard. We source world-class materials and apply specialized installation guidelines, ensuring perfect joint lines and seamless finishes.'
    },
    {
      icon: <Handshake className="w-6 h-6 text-gold-400" />,
      title: 'Trusted Relationships',
      description: 'Contracts are backed by absolute transparency. We manage schedules strictly, supply daily digital status briefings, and treat your physical home, privacy, and routine with structural cleanliness and high respect.'
    },
    {
      icon: <Shield className="w-6 h-6 text-gold-400" />,
      title: 'Safety & Lifetime Integrity',
      description: 'Fully licensed and bonded in the state of Ohio, all works are structured with structural safety and OSHA standards. Every remodel is built with heavy load considerations and long-term warranties.'
    }
  ];

  return (
    <section id="mission" className="relative py-24 md:py-32 bg-[#0F0F0F] overflow-hidden">
      
      {/* Decorative luxury abstract lines */}
      <div className="absolute top-0 left-1/4 w-[1px] h-32 bg-gradient-to-b from-white/10 to-transparent" />
      <div className="absolute right-12 bottom-0 w-64 h-64 border border-white/5 rounded-full scale-110 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <p className="font-sans text-xs tracking-[0.3em] text-gold-400 uppercase font-semibold mb-3">
            Our Foundation
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-white tracking-wide font-normal leading-tight">
            Building Luxury Backed by Uncompromising Meticulousness.
          </h2>
          
          {/* Subtle logo divider */}
          <div className="flex items-center justify-center space-x-4 my-6">
            <div className="w-16 h-[1px] bg-white/10" />
            <div className="w-2 h-2 rotate-45 border border-gold-400/80 bg-[#0F0F0F]" />
            <div className="w-16 h-[1px] bg-white/10" />
          </div>

          <p className="text-stone-400 tracking-wider text-xs md:text-sm max-w-2xl mx-auto leading-relaxed font-light">
            Andr’s Construction Co. is Columbus, Ohio’s boutique general contracting provider for property renovators who respect longevity and details. From European herringbone planks to bookmatched marble showers, we turn plans into timeless sanctuaries.
          </p>
        </div>

        {/* Pillars GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mt-16">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%'} }
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative glass hover:bg-white/5 border-white/10 hover:border-gold-400/30 p-8 rounded-sm transition-all duration-300 shadow-xl"
            >
              {/* Pillar top glow indicator */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-400/0 to-transparent group-hover:via-gold-400/30 transition-all duration-700" />

              {/* Icon layout */}
              <div className="flex items-center justify-center w-12 h-12 border border-white/10 bg-white/5 rounded-sm mb-6 group-hover:border-gold-400/40 group-hover:bg-white/10 transition-all duration-300">
                {pillar.icon}
              </div>

              {/* Title and Description */}
              <h3 className="font-serif text-xl text-stone-100 group-hover:text-gold-300 transition-colors duration-350 mb-4 tracking-wide">
                {pillar.title}
              </h3>
              
              <p className="text-stone-400 text-xs md:text-sm tracking-wide leading-relaxed font-light group-hover:text-stone-300 transition-colors duration-350">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Localized Trust Banner */}
        <div className="mt-20 glass border border-white/10 p-6 md:p-10 rounded-sm flex flex-col md:flex-row items-center justify-between gap-6 hover:border-gold-400/30 transition-colors duration-450">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 border border-gold-400/20 rounded-full flex items-center justify-center bg-gold-400/5 flex-shrink-0 animate-pulse">
              <Sparkle className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <p className="font-serif text-lg md:text-xl text-stone-200 tracking-wide font-normal">
                Ohio Licensed, Insured & Family Operated Services
              </p>
              <p className="text-stone-400 font-sans text-xs tracking-wider mt-1 font-light">
                Delivering general construction solutions across central Franklin County.
              </p>
            </div>
          </div>
          <p className="text-gold-400 font-mono text-xs tracking-widest uppercase font-semibold shrink-0 border border-gold-400/30 px-4 py-1.5 rounded-sm">
            Columbus License Status: Active
          </p>
        </div>

      </div>
    </section>
  );
}
