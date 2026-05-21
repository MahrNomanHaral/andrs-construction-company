import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, Award, Sparkles, Map, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { COV_AREAS } from '../data';

interface ContactSectionProps {
  prefilledMessage: string;
}

export default function ContactSection({ prefilledMessage }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState('Tile Work');
  const [message, setMessage] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [activeCoverageIndex, setActiveCoverageIndex] = useState(0);

  // Sync estimate prefill if it changes
  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage);
      // Auto toggle matching service category if found in string
      if (prefilledMessage.toLowerCase().includes('category: flooring')) {
        setServiceType('Flooring');
      } else if (prefilledMessage.toLowerCase().includes('category: tile')) {
        setServiceType('Tile Work');
      } else if (prefilledMessage.toLowerCase().includes('category: remodel')) {
        setServiceType('Full Remodeling');
      }
    }
  }, [prefilledMessage]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    setIsSubmitting(true);
    
    // Simulate luxury API transit
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Keep state clean
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    }, 1200);
  };

  const currentCoverage = COV_AREAS[activeCoverageIndex];

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-[#0F0F0F] border-t border-white/10 overflow-hidden">
      
      {/* Decorative vectors */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="font-sans text-xs tracking-[0.3em] text-gold-400 uppercase font-semibold mb-3">
            Initiate Project
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-white tracking-wide font-normal">
            Secure Your Free Consultation
          </h2>
          <div className="w-16 h-[1.5px] bg-gold-400 mx-auto mt-4" />
          <p className="text-stone-400 text-xs md:text-sm tracking-wide mt-4 font-light leading-relaxed max-w-2xl mx-auto">
            Discuss flooring plans, high-grade bathroom and kitchen custom tiling, or complete home remodels in Columbus. Get transparent pricing estimates and structural blueprints direct from owner Andr.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-stretch">
          
          {/* LEFT: Complete Contact Info & Pulsing Coverage Map (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            {/* Direct Lines */}
            <div className="glass border border-white/10 p-6 md:p-8 rounded-sm shadow-xl">
              <h3 className="font-serif text-lg text-white mb-6 uppercase tracking-wider border-b border-white/10 pb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-gold-400" />
                <span>Direct Contact Details</span>
              </h3>

              <div className="space-y-6">
                
                {/* Phone contact */}
                <a
                  href="tel:6143300364"
                  className="flex items-center space-x-4 p-3 rounded-sm hover:bg-white/5 transition-colors duration-300 border border-transparent hover:border-white/10 group"
                >
                  <div className="w-11 h-11 border border-white/10 bg-white/5 rounded-sm group-hover:border-gold-450 flex items-center justify-center shrink-0">
                    <Phone className="w-4.5 h-4.5 text-gold-400" />
                  </div>
                  <div>
                    <span className="block text-[9px] text-stone-500 uppercase tracking-widest">Call Or Text Directly</span>
                    <span className="block text-sm md:text-base font-serif font-bold text-stone-200 group-hover:text-gold-200 transition-colors">
                      (614) 330-0364
                    </span>
                  </div>
                </a>

                {/* Email contact */}
                <a
                  href="mailto:andrsconstructionco@gmail.com"
                  className="flex items-center space-x-4 p-3 rounded-sm hover:bg-white/5 transition-colors duration-300 border border-transparent hover:border-white/10 group"
                >
                  <div className="w-11 h-11 border border-white/10 bg-white/5 rounded-sm group-hover:border-gold-450 flex items-center justify-center shrink-0">
                    <Mail className="w-4.5 h-4.5 text-gold-400" />
                  </div>
                  <div className="truncate min-w-0">
                    <span className="block text-[9px] text-stone-500 uppercase tracking-widest">Direct Email Line</span>
                    <span className="block text-xs md:text-sm font-sans font-medium text-stone-200 group-hover:text-gold-200 transition-colors truncate">
                      andrsconstructionco@gmail.com
                    </span>
                  </div>
                </a>

                {/* Location contact */}
                <div className="flex items-center space-x-4 p-3 rounded-sm border border-transparent">
                  <div className="w-11 h-11 border border-white/10 bg-white/5 rounded-sm flex items-center justify-center shrink-0">
                    <MapPin className="w-4.5 h-4.5 text-gold-400" />
                  </div>
                  <div>
                    <span className="block text-[9px] text-stone-500 uppercase tracking-widest">Project Base</span>
                    <span className="block text-xs md:text-sm font-medium text-stone-200">
                      Columbus, Ohio & Surrounding Suburbs
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Interactive Local Coverage Hotspot Mapper */}
            <div className="glass border border-white/10 p-6 md:p-8 rounded-sm shadow-xl flex-grow flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-lg text-white mb-2 uppercase tracking-wider flex items-center gap-2">
                  <Map className="w-4.5 h-4.5 text-gold-400" />
                  <span>Franklin County Coverage</span>
                </h3>
                <p className="text-[10px] text-stone-500 tracking-wider mb-6">
                  Click a suburb profile to inspect localized build statistics:
                </p>

                {/* Grid tabs */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-6">
                  {COV_AREAS.map((cov, i) => (
                    <button
                      key={cov.neighborhood}
                      type="button"
                      onClick={() => setActiveCoverageIndex(i)}
                      className={`py-2 px-1 rounded-sm text-[9px] font-semibold tracking-wider uppercase text-center border transition-all duration-300 truncate ${
                        activeCoverageIndex === i
                          ? 'border-gold-400 bg-gold-400/10 text-gold-300'
                          : 'border-white/5 bg-white/3 text-stone-500 hover:text-stone-300 hover:border-white/15'
                      }`}
                    >
                      {cov.neighborhood.split(' ')[0]}
                    </button>
                  ))}
                </div>

                {/* Render Selected Local Stat panel */}
                <div className="bg-white/5 p-4 rounded-sm border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="block text-[9px] text-stone-500 uppercase tracking-widest">Suburb Profile</span>
                    <span className="block text-sm font-serif font-semibold text-stone-200 mt-0.5">
                      {currentCoverage.neighborhood}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[9px] text-stone-500 uppercase tracking-widest">Remodels Sourced</span>
                    <span className="block text-sm font-mono font-bold text-gold-400 mt-0.5">
                      {currentCoverage.completedProjects}+ Projects
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/10 text-left">
                <p className="text-[10px] text-stone-400 leading-relaxed italic">
                  “We drive all over the greater Columbus radius, focusing heavily on New Albany, Upper Arlington, Dublin, and Short North.”
                </p>
                <span className="block font-serif text-[10px] text-gold-400 mt-1.5">— Andr, Founder</span>
              </div>
            </div>

          </div>

          {/* RIGHT: High-End Contact Form Box (7 columns) */}
          <div className="lg:col-span-7 glass border border-white/10 p-6 md:p-10 rounded-sm shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-6">
                <span className="font-serif text-lg text-white font-normal uppercase tracking-wider">
                  Request Consultation Booking
                </span>
                <span className="text-[10px] text-gold-400 font-mono tracking-widest uppercase border border-gold-400/30 px-3 py-1 rounded-sm">
                  Response in 12 Hrs
                </span>
              </div>

              {submitSuccess ? (
                <div className="py-20 text-center flex flex-col items-center justify-center">
                  <div className="w-14 h-14 bg-emerald-500/15 border border-emerald-500 rounded-full flex items-center justify-center text-emerald-500 mb-6 animate-pulse">
                    <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
                  </div>
                  <h3 className="font-serif text-2.5xl text-stone-200">Consultation Request Dispatched</h3>
                  
                  <div className="my-6 max-w-sm bg-white/5 p-4 border border-white/10 text-left rounded-sm font-sans text-xs text-stone-400 leading-relaxed font-light">
                    Owner <span className="text-gold-300 font-semibold">Andr</span> has received your data portfolio. He will compile initial material recommendations and reach out to you directly at your telephone line.
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitSuccess(false)}
                    className="mt-2 text-gold-400 text-xs tracking-widest uppercase hover:underline"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  
                  {/* Row 1: Name and Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="form-name" className="block text-[10px] tracking-widest text-stone-400 uppercase font-bold mb-2">
                        Full Name *
                      </label>
                      <input
                        id="form-name"
                        type="text"
                        required
                        placeholder="e.g. Sterling H. Dupont"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 px-4 py-3.5 rounded-sm text-xs text-stone-200 tracking-wide focus:border-gold-400 outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="form-phone" className="block text-[10px] tracking-widest text-stone-400 uppercase font-bold mb-2">
                        Phone Number *
                      </label>
                      <input
                        id="form-phone"
                        type="tel"
                        required
                        placeholder="e.g. (614) 330-0364"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 px-4 py-3.5 rounded-sm text-xs text-stone-200 tracking-wide focus:border-gold-400 outline-none"
                      />
                    </div>
                  </div>

                  {/* Row 2: Email and Target Service */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="form-email" className="block text-[10px] tracking-widest text-stone-400 uppercase font-bold mb-2">
                        Email Address (Optional)
                      </label>
                      <input
                        id="form-email"
                        type="email"
                        placeholder="e.g. sterling@dupontestates.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 px-4 py-3.5 rounded-sm text-xs text-stone-200 tracking-wide focus:border-gold-400 outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="form-service" className="block text-[10px] tracking-widest text-stone-400 uppercase font-bold mb-2">
                        Required Speciality
                      </label>
                      <select
                        id="form-service"
                        value={serviceType}
                        onChange={(e) => setServiceType(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 px-4 py-3.5 rounded-sm text-xs text-stone-200 tracking-wide focus:border-gold-400 outline-none"
                        style={{ colorScheme: 'dark' }}
                      >
                        <option value="Tile Work" className="bg-[#0F0F0F] text-stone-200">Artisanal Tile & Marble Work</option>
                        <option value="Flooring" className="bg-[#0F0F0F] text-stone-200">Boutique Premium Flooring</option>
                        <option value="Full Remodeling" className="bg-[#0F0F0F] text-stone-200">Master Remodeling Project</option>
                        <option value="Other" className="bg-[#0F0F0F] text-stone-200">Other Masonry / General Work</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 3: Message / Locked configuration */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label htmlFor="form-message" className="block text-[10px] tracking-widest text-stone-400 uppercase font-bold">
                        Detailed Scope of Vision
                      </label>
                      {prefilledMessage && (
                        <span className="text-[9px] text-[#10b981] font-sans tracking-wider flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-[#10b981]" />
                          Cost configuration injected
                        </span>
                      )}
                    </div>
                    <textarea
                      id="form-message"
                      rows={5}
                      required
                      placeholder="Detail your site scale, material ideas, and desired timeline..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 px-4 py-3.5 rounded-sm text-xs text-stone-200 tracking-wide focus:border-gold-400 outline-none resize-none leading-relaxed font-light"
                    />
                    {prefilledMessage && (
                      <div className="flex items-center space-x-1.5 mt-2 text-[9px] text-stone-550 leading-tight">
                        <Info className="w-3 h-3" />
                        <span>You can customize or rewrite this generated message.</span>
                      </div>
                    )}
                  </div>

                  {/* Booking Submit Call */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4.5 bg-gold-505 hover:bg-gold-500 text-stone-950 font-bold text-xs tracking-[0.2em] uppercase rounded-sm border border-gold-400/20 active:scale-95 transition-all flex items-center justify-center space-x-2.5 shadow-xl hover:shadow-gold-500/20"
                    style={{ backgroundColor: '#b88e3d' }}
                  >
                    {isSubmitting ? (
                      <span>Dispatching Credentials Portfolio...</span>
                    ) : (
                      <>
                        <span>Submit Consultation Portfolio</span>
                        <Send className="w-3.5 h-3.5 text-stone-950" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Embedded Live Map Display (Full width, positioned at bottom) */}
        <div className="mt-20 border border-white/10 rounded-sm overflow-hidden h-96 relative shadow-2xl">
          
          {/* Muted dark absolute cover layout so standard maps iframe matches dark high-end premium brand colors */}
          <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-[#0F0F0F] via-transparent to-transparent h-12 z-10 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent h-12 z-10 pointer-events-none" />

          {/* Actual Google Maps iframe of Columbus, OH with rich embedded filters */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d195601.1963283256!2d-83.13091151627443!3d40.002410312678125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x883889c1b43c1c49%3A0xe13b43b3554e9547!2sColumbus%2C%20OH!5e0!3m2!1sen!2sus!4v1716320000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ 
              border: 0, 
              filter: "invert(90%) hue-rotate(180deg) contrast(1.15) brightness(0.85) saturate(0.6)"
            }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Andr's Construction Columbus OH Location Map"
          />
        </div>

      </div>
    </section>
  );
}
