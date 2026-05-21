import React, { useState, useRef, useEffect } from 'react';
import { Phone, ArrowRight, Play, Pause, Volume2, VolumeX, Sparkles, Award } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onQuoteClick: () => void;
}

export default function Hero({ onQuoteClick }: HeroProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // High-end carpenter/woodworking/concrete framing loop from Vimeo CDN
  const videoUrl = 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c02227d87f5973be06567cc44fe2ce03&profile_id=165&oauth2_token_id=57447761';
  
  // Luxury finished wood residential mockup for back-up
  const fallbackImg = 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1920&q=90';

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(() => {
          // Autoplay was blocked or waiting for user gesture, keep state as playing
          // so that the browser plays it automatically on user input
        });
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleMute = () => setIsMuted(!isMuted);

  return (
    <div id="home" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black select-none">
      
      {/* Background Media Container (Stacked Video and Image) */}
      <div className="absolute inset-0 w-full h-full z-0 bg-black">
        {/* Layer 1: High-end static fallback image */}
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center opacity-50 scale-105"
          style={{ 
            backgroundImage: `url(${fallbackImg})`,
            filter: "brightness(0.35) contrast(1.1)"
          }}
        />
        
        {/* Layer 2: Live HTML5 Ambient Video */}
        {!videoError && (
          <video
            ref={videoRef}
            src={videoUrl}
            autoPlay
            muted
            loop
            playsInline
            onError={() => setVideoError(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105 transition-all duration-1000"
            style={{ filter: "brightness(0.55) contrast(1.1)" }}
          />
        )}
        
        {/* Cinematic dark geometric gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F0F]/80 via-transparent to-[#0F0F0F] z-10" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0F0F0F] to-transparent z-10 pointer-events-none" />
      </div>

      {/* Main Hero Container Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center pt-24 pb-16 flex flex-col items-center">
        
        {/* Trust badge with gold sparkle */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-2 glass px-4 py-2 rounded-full border border-white/10 mb-8 cursor-pointer hover:border-gold-400/40 transition-colors duration-300"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
          <span className="text-[10px] md:text-xs text-stone-300 font-medium tracking-[0.2em] uppercase">
            Columbus, Ohio's Luxury General Contractor
          </span>
        </motion.div>

        {/* Brand Logo & Identifier Accent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2 }}
          className="flex flex-col items-center mb-6"
        >
          {/* Majestic Large Logo Symbol */}
          <div className="relative w-24 h-24 md:w-32 md:h-32 mb-6 flex items-center justify-center border border-white/10 glass rounded-sm">
            <Award className="w-12 md:w-16 h-12 md:h-16 text-gold-400" />
            {/* Subtle floating gold geometric border */}
            <div className="absolute -inset-2.5 border border-white/5 scale-105 pointer-events-none rounded-sm"></div>
            <div className="absolute -inset-1 border border-white/10 scale-100 pointer-events-none rounded-sm"></div>
          </div>

          <h1 className="font-serif text-5xl md:text-8xl font-bold tracking-[0.1em] text-white leading-none uppercase">
            Andr’s
          </h1>
          <p className="font-sans text-xs md:text-base tracking-[0.45em] text-gold-400 font-semibold uppercase mt-3">
            Construction Co.
          </p>
        </motion.div>

        {/* Authentic Tagline: Born to Build */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mb-12 max-w-2xl"
        >
          <div className="flex items-center justify-center space-x-4 mb-3">
            <div className="w-8 h-[1px] bg-stone-700" />
            <h2 className="font-serif text-2xl md:text-3.5xl italic text-stone-200 tracking-wide">
              “Born to Build”
            </h2>
            <div className="w-8 h-[1px] bg-stone-700" />
          </div>
          <p className="text-xs md:text-sm text-stone-400 tracking-[0.12em] font-light max-w-lg mx-auto leading-relaxed">
            Delivering artisanal tile work, flawless hardwood layouts, and premium residential remodels built to stand the test of time.
          </p>
        </motion.div>

        {/* Action Call-To-Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md"
        >
          <a
            href="tel:6143300364"
            className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-stone-950/80 hover:bg-[#141413] text-white border border-stone-700 hover:border-gold-400 px-8 py-4 rounded-sm transition-all duration-300 active:scale-95 text-xs font-bold tracking-[0.18em] uppercase"
          >
            <Phone className="w-4 h-4 text-gold-400 fill-gold-400/5" />
            <span>Call: (614) 330-0364</span>
          </a>

          <button
            onClick={onQuoteClick}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-stone-950 px-8 py-4 rounded-sm text-xs font-bold tracking-[0.18em] uppercase transition-all duration-300 shadow-lg shadow-gold-500/10 hover:shadow-gold-500/30 active:scale-95"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="w-4 h-4 text-stone-950 font-extrabold" />
          </button>
        </motion.div>
      </div>

      {/* Embedded video player interface control bar */}
      {!videoError && (
        <div className="absolute bottom-8 right-6 md:right-12 z-20 flex items-center space-x-3 bg-black/40 backdrop-blur-md border border-stone-800/80 p-2 rounded-full px-4">
          <button
            onClick={togglePlay}
            className="p-1.5 text-stone-300 hover:text-gold-400 transition-colors"
            title={isPlaying ? 'Pause Background Video' : 'Play Background Video'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <span className="h-3 w-[1px] bg-stone-800" />
          <button
            onClick={toggleMute}
            className="p-1.5 text-stone-300 hover:text-gold-400 transition-colors"
            title={isMuted ? 'Unmute Ambient Video Audio' : 'Mute Background Video'}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-gold-400" />}
          </button>
        </div>
      )}

      {/* Bottom accent framing border */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-stone-800 to-transparent z-20" />
    </div>
  );
}
