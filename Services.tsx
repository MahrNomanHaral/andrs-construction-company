import React, { useState } from 'react';
import { Hammer, Grid, Home, Check, Plus, Minus, ArrowUpRight, Sparkles, Scale, Landmark } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES } from '../data';
import { Service } from '../types';

export default function Services() {
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Hammer':
        return <Hammer className="w-5 h-5 text-gold-400" />;
      case 'Grid':
        return <Grid className="w-5 h-5 text-gold-400" />;
      case 'Home':
        return <Home className="w-5 h-5 text-gold-400" />;
      default:
        return <Hammer className="w-5 h-5 text-gold-400" />;
    }
  };

  return (
    <section id="services" className="relative py-24 md:py-32 bg-[#0F0F0F] overflow-hidden select-none">
      
      {/* Decorative luxury abstract shapes */}
      <div className="absolute top-[20%] right-[-100px] w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-[10%] left-[-100px] w-96 h-96 bg-bronze-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <p className="font-sans text-xs tracking-[0.3em] text-gold-400 uppercase font-semibold mb-3">
              Elite Specializations
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-white tracking-wide font-normal leading-tight">
              Crafting Residential Masters
            </h2>
            <div className="w-20 h-1 bg-gold-400 mt-4" />
          </div>
          <p className="text-stone-400 text-xs md:text-sm tracking-widest max-w-md lg:text-right font-light leading-relaxed">
            Click on any specialization profile to expand the architectural details, materials grade list, and direct property value impact.
          </p>
        </div>

        {/* Dynamic Interactive Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const isExpanded = selectedServiceId === service.id;

            return (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.5 }}
                className={`relative flex flex-col justify-between border ${
                  isExpanded ? 'border-gold-400 bg-white/5' : 'border-white/10 glass'
                } hover:border-gold-400/40 p-8 rounded-sm transition-all duration-300 shadow-2xl group cursor-pointer`}
                onClick={() => setSelectedServiceId(isExpanded ? null : service.id)}
              >
                {/* Visual accent top line */}
                <div className={`absolute top-0 left-0 w-full h-[2px] transition-all duration-300 ${isExpanded ? 'bg-gold-400' : 'bg-transparent group-hover:bg-gold-500/20'}`} />

                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center justify-center w-12 h-12 border border-white/10 bg-white/5 rounded-sm group-hover:border-gold-400/30 transition-all duration-300">
                      {getIcon(service.iconName)}
                    </div>
                    
                    {/* Expand icon indicater */}
                    <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-stone-400 group-hover:text-gold-400 group-hover:border-gold-400/30 transition-all duration-300">
                      {isExpanded ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </div>

                  {/* Service Title */}
                  <h3 className="font-serif text-2.5xl text-stone-100 mb-4 group-hover:text-gold-300 transition-colors duration-300 flex items-center gap-2">
                    {service.title}
                    {service.id === 'remodel' && (
                      <span className="bg-gold-400/10 text-gold-400 text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-full border border-gold-400/20 font-sans font-bold">
                        Master-Class
                      </span>
                    )}
                  </h3>

                  {/* Description */}
                  <p className="text-stone-400 text-xs md:text-sm tracking-wide leading-relaxed font-light mb-6">
                    {service.shortDescription}
                  </p>

                  {/* Highlights checklist if not expanded yet */}
                  {!isExpanded && (
                    <div className="flex flex-col space-y-2 mb-6">
                      {service.id === 'flooring' && (
                        <div className="flex flex-col space-y-1 bg-white/3 p-3 rounded-sm border border-white/5">
                          <span className="text-stone-300 text-[11px] font-semibold tracking-wider">Professional Wood Selection</span>
                          <span className="text-stone-500 text-[10px] tracking-wide">Absolute structural flatness with durable multi-layer protection layers.</span>
                        </div>
                      )}
                      {service.id === 'tile' && (
                        <div className="flex flex-col space-y-1 bg-white/3 p-3 rounded-sm border border-white/5">
                          <span className="text-stone-300 text-[11px] font-semibold tracking-wider">Unrivaled Tiling Durability</span>
                          <span className="text-stone-500 text-[10px] tracking-wide">State-of-the-art waterproofing systems & laser-aligned seamless grout joints.</span>
                        </div>
                      )}
                      {service.id === 'remodel' && (
                        <div className="flex flex-col space-y-1 bg-white/3 p-3 rounded-sm border border-white/5">
                          <span className="text-stone-300 text-[11px] font-semibold tracking-wider">Modern Energy Upgrades</span>
                          <span className="text-stone-500 text-[10px] tracking-wide">Significant style makeovers, property value growth, and structural safety.</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Rich details disclosure panel */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35 }}
                        className="overflow-hidden mt-6 pt-6 border-t border-white/10"
                        onClick={(e) => e.stopPropagation() /* prevent collapse on parent click */}
                      >
                        <p className="text-stone-300 text-xs md:text-sm tracking-wide leading-relaxed font-light mb-6">
                          {service.fullDescription}
                        </p>

                        {/* Custom Highlights */}
                        <div className="mb-6">
                          <h4 className="font-serif text-gold-300 text-xs tracking-widest uppercase mb-3">
                            Key Structural Value:
                          </h4>
                          <div className="grid grid-cols-1 gap-2.5">
                            {service.benefits.map((b) => (
                              <div key={b} className="flex items-start space-x-2.5">
                                <Check className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                                <span className="text-stone-300 text-xs tracking-wide leading-tight font-light">{b}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Preferred building materials */}
                        <div>
                          <h4 className="font-serif text-gold-300 text-xs tracking-widest uppercase mb-3">
                            Architectural Materials Sourced:
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {service.materials.map((m) => (
                              <span
                                key={m}
                                className="bg-white/5 text-stone-300 px-3 py-1.5 rounded-sm text-[10px] tracking-wider uppercase border border-white/5"
                              >
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Sourced photo visual preview */}
                <div className="mt-8 relative overflow-hidden rounded-sm h-48 border border-white/10">
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Transparent overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/90 via-transparent to-transparent" />
                  
                  {/* Interaction Call trigger */}
                  <span className="absolute bottom-4 left-4 text-xs font-serif font-medium text-gold-200 flex items-center gap-1">
                    {isExpanded ? 'Collapse Profile' : 'Expand Details'}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
