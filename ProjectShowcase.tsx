import React, { useState, useRef, useEffect } from 'react';
import { Filter, Eye, X, Check, Calendar, MapPin, Sparkle, EyeOff, LayoutGrid } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data';
import { Project } from '../types';

export default function ProjectShowcase() {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Flooring' | 'Tile' | 'Remodel'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  // Track drag position for the Before/After sliders
  // We identify sliders using project.id mapping -> range score (0 - 100)
  const [sliderPositions, setSliderPositions] = useState<{ [key: string]: number }>({
    'project-1': 50,
    'project-2': 50,
    'project-3': 50,
  });

  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);
  const sliderRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const filteredProjects = activeFilter === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter);

  // Before/After mouse slider mover logic
  const handleSliderMove = (projectId: string, clientX: number) => {
    const sliderContainer = sliderRefs.current[projectId];
    if (!sliderContainer) return;

    const rect = sliderContainer.getBoundingClientRect();
    const x = clientX - rect.left; // x position in element
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));

    setSliderPositions((prev) => ({
      ...prev,
      [projectId]: percentage
    }));
  };

  const handleTouchMove = (projectId: string, e: React.TouchEvent) => {
    if (e.touches && e.touches[0]) {
      handleSliderMove(projectId, e.touches[0].clientX);
    }
  };

  const handleMouseMove = (projectId: string, e: React.MouseEvent) => {
    if (e.buttons === 1) { // Left mouse button clicked + dragging
      handleSliderMove(projectId, e.clientX);
    }
  };

  return (
    <section id="portfolio" className="relative py-24 md:py-32 bg-[#0F0F0F] overflow-hidden select-none">
      
      {/* Decors */}
      <div className="absolute top-[-5%] left-[-5%] w-96 h-96 bg-gold-400/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center mb-16">
          <p className="font-sans text-xs tracking-[0.3em] text-gold-400 uppercase font-semibold mb-3">
            The Showcase
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-white tracking-wide font-normal">
            Selected Luxury Transformations
          </h2>
          <div className="w-16 h-[1.5px] bg-gold-400 mx-auto mt-4 mb-6" />
          
          <p className="text-stone-400 text-xs md:text-sm tracking-wide max-w-xl mx-auto leading-relaxed font-light">
            Slide the control handler on any project card to reveal Before & After states. Click a project card to view high resolution specifications and full photo galleries.
          </p>
        </div>

        {/* Categories Filtering Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {(['All', 'Flooring', 'Tile', 'Remodel'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2.5 rounded-sm text-[10px] tracking-[0.2em] font-bold uppercase transition-all duration-300 border flex items-center space-x-2 ${
                activeFilter === filter
                  ? 'border-gold-400 bg-gold-500/10 text-gold-200'
                  : 'border-white/5 bg-white/3 text-stone-400 hover:text-stone-200 hover:border-white/20'
              }`}
            >
              {filter === 'All' && <LayoutGrid className="w-3.5 h-3.5 text-gold-400" />}
              <span>{filter === 'All' ? 'View All Work' : filter === 'Tile' ? 'Tile & Marble' : filter === 'Flooring' ? 'Premium Flooring' : 'Full Remodels'}</span>
            </button>
          ))}
        </div>

        {/* Projects Display Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const sliderPos = sliderPositions[project.id] ?? 50;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45 }}
                  className="flex flex-col h-full glass border border-white/10 hover:border-gold-400/30 p-6 rounded-sm shadow-xl group cursor-default"
                >
                  
                  {/* Draggable Before/After Slider Container */}
                  <div
                    ref={(el) => { sliderRefs.current[project.id] = el; }}
                    onMouseMove={(e) => handleMouseMove(project.id, e)}
                    onTouchMove={(e) => handleTouchMove(project.id, e)}
                    className="relative overflow-hidden w-full h-72 xl:h-80 bg-stone-950 rounded-sm cursor-ew-resize border border-white/10 touch-none select-none"
                  >
                    
                    {/* After state (Base background) */}
                    <img
                      src={project.afterUrl}
                      alt={`${project.title} Remodel After`}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                    />
                    <div className="absolute right-4 top-4 bg-stone-950/80 border border-emerald-500/30 text-emerald-400 text-[9px] tracking-widest font-bold px-2.5 py-1 uppercase rounded-sm z-20 pointer-events-none">
                      After Remodel
                    </div>

                    {/* Before state (Overlay container clipped by slider position) */}
                    <div
                      className="absolute inset-0 overflow-hidden pointer-events-none z-10"
                      style={{ width: `${sliderPos}%` }}
                    >
                      <img
                        src={project.beforeUrl}
                        alt={`${project.title} Pre-Remodel Before`}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover max-w-none"
                        style={{ width: sliderRefs.current[project.id]?.getBoundingClientRect().width }}
                      />
                      <div className="absolute left-4 top-4 bg-stone-950/80 border border-stone-800 text-stone-400 text-[9px] tracking-widest font-bold px-2.5 py-1 uppercase rounded-sm z-20 pointer-events-none">
                        Before Demo
                      </div>
                    </div>

                    {/* Handle slider divider line split */}
                    <div
                      className="absolute top-0 bottom-0 w-[2px] bg-gold-400/80 z-20 pointer-events-none"
                      style={{ left: `${sliderPos}%` }}
                    >
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-gold-400 bg-stone-950 flex items-center justify-center shadow-lg cursor-ew-resize">
                        <span className="flex items-center text-gold-400 text-[10px] select-none font-sans font-black gap-0.5">
                          ◀ ▶
                        </span>
                      </div>
                    </div>

                    {/* Hint hover banner */}
                    <div className="absolute bottom-3 inset-x-0 mx-auto w-fit bg-black/60 px-3 py-1.5 rounded-full border border-stone-900 pointer-events-none z-20 text-[10px] text-stone-300 font-sans tracking-widest flex items-center space-x-1.5">
                      <span>Drag slide to compare</span>
                    </div>

                  </div>

                  {/* Project Metadata Card description */}
                  <div className="mt-6 flex flex-col justify-between flex-grow">
                    <div>
                      <div className="flex items-center justify-between text-[10px] tracking-widest text-gold-400 font-mono font-semibold uppercase mb-2">
                        <span>{project.category === 'Tile' ? 'Artisanal Tile Work' : project.category === 'Flooring' ? 'Boutique Flooring' : 'Master Remodeling'}</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {project.location}
                        </span>
                      </div>

                      <h3 className="font-serif text-1.5xl text-stone-100 group-hover:text-gold-200 transition-colors duration-300 mb-2">
                        {project.title}
                      </h3>

                      <p className="text-stone-400 text-xs tracking-wide leading-relaxed font-light mb-4 text-left">
                        {project.description}
                      </p>
                    </div>

                    <div>
                      {/* Interactive Spec Chips row */}
                      <div className="grid grid-cols-2 gap-2 mb-5">
                        {project.specs.slice(0, 2).map((spec) => (
                          <div key={spec.label} className="bg-white/5 border border-white/5 p-2 rounded-sm">
                            <span className="block text-[8px] text-stone-550 uppercase tracking-widest">{spec.label}</span>
                            <span className="block text-[10px] text-stone-300 font-medium tracking-wide mt-0.5">{spec.value}</span>
                          </div>
                        ))}
                      </div>

                      {/* Detail triggers */}
                      <button
                        type="button"
                        onClick={() => {
                          setActiveGalleryIndex(0);
                          setSelectedProject(project);
                        }}
                        className="w-full py-3 rounded-sm border border-white/10 hover:border-gold-400/40 bg-white/5 hover:bg-gold-500/5 text-[#fff] text-xs font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center space-x-2"
                      >
                        <Eye className="w-4 h-4 text-gold-400" />
                        <span>View Specifications & Gallery</span>
                      </button>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* CLICK TO EXPAND DETAILS POPUP DIALOG MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="bg-[#0F0F0F] border border-white/10 max-w-4xl w-full max-h-[92vh] overflow-y-auto rounded-sm flex flex-col shadow-2xl relative"
            >
              
              {/* Close Hotkey Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/5 border border-white/10 text-stone-300 hover:text-gold-400 transition-colors hover:border-gold-400/50"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                
                {/* Visual Side: Active High Res Photo + Thumbs */}
                <div className="p-6 md:p-8 border-b md:border-b-0 md:border-r border-white/10">
                  <div className="relative overflow-hidden h-72 md:h-96 bg-black rounded-sm border border-white/10">
                    <img
                      src={[selectedProject.afterUrl, ...selectedProject.galleryUrls][activeGalleryIndex]}
                      alt="Remodel Detail"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-all duration-500"
                    />
                  </div>
                  {/* Tiny Thumbnail row */}
                  <div className="grid grid-cols-3 gap-2 mt-4">
                    {[selectedProject.afterUrl, ...selectedProject.galleryUrls].map((url, i) => (
                      <div
                        key={url}
                        onClick={() => setActiveGalleryIndex(i)}
                        className={`h-20 border rounded-sm overflow-hidden cursor-pointer relative ${
                          activeGalleryIndex === i ? 'border-gold-400' : 'border-white/10 filter brightness-50'
                        }`}
                      >
                        <img src={url} alt="Gallery Thumb" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Structured Value Side: Full specs list & summaries */}
                <div className="p-6 md:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center space-x-2 text-[10px] tracking-[0.2em] font-mono font-bold text-gold-400 uppercase mb-4">
                      <Sparkle className="w-3.5 h-3.5" />
                      <span>{selectedProject.category === 'Tile' ? 'Artisanal Tile Specialists' : selectedProject.category === 'Flooring' ? 'Premium Hardwood Flooring' : 'Luxury House Remodels'}</span>
                    </div>

                    <h3 className="font-serif text-2xl md:text-3.5xl text-white tracking-wide font-normal mb-2">
                      {selectedProject.title}
                    </h3>
                    
                    <span className="inline-flex items-center space-x-1.5 text-stone-550 text-xs mb-6 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-stone-500" />
                      <span>Location Site: {selectedProject.location}</span>
                    </span>

                    <p className="text-stone-300 text-xs md:text-sm tracking-wide leading-relaxed font-light mb-8">
                      {selectedProject.description}
                    </p>

                    {/* Master Structural Specs list */}
                    <div>
                      <h4 className="font-serif text-xs tracking-[0.2em] text-gold-400 uppercase mb-4 font-semibold">
                        Technical Build Specifications:
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        {selectedProject.specs.map((spec) => (
                          <div key={spec.label} className="border-b border-white/5 pb-3">
                            <span className="block text-[9px] text-stone-550 uppercase tracking-widest">{spec.label}</span>
                            <span className="block text-xs font-semibold text-stone-200 tracking-wide mt-1">{spec.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Popup Footer Call-To-Action */}
                  <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between gap-4">
                    <p className="text-[10px] text-stone-500 leading-relaxed font-light">
                      Inspired by this remodel? All building phases are customizable under our Columbus, Ohio operations program.
                    </p>
                    <button
                      onClick={() => {
                        setSelectedProject(null);
                        const contactSec = document.getElementById('contact');
                        if (contactSec) {
                          contactSec.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-stone-950 px-5 py-3 rounded-sm text-[10px] font-extrabold tracking-widest uppercase shrink-0 transition-colors"
                    >
                      Book Free Consultation
                    </button>
                  </div>

                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
