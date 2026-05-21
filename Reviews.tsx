import React, { useState } from 'react';
import { Star, MessageSquareCode, Plus, ChevronLeft, ChevronRight, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_REVIEWS } from '../data';
import { Review } from '../types';

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);
  
  // Custom new review state
  const [newName, setNewName] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newText, setNewText] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Slider buttons
  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newText) return;

    const newReview: Review = {
      id: `rev-custom-${Date.now()}`,
      name: newName,
      location: newLocation || 'Columbus, OH',
      rating: newRating,
      text: `“${newText}”`,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      verified: true
    };

    setReviews([newReview, ...reviews]);
    setIsSubmitted(true);
    setCurrentIndex(0); // Show the new review immediately and focus carousel onto it!

    // Reset fields
    setTimeout(() => {
      setIsSubmitted(false);
      setIsWriteModalOpen(false);
      setNewName('');
      setNewLocation('');
      setNewText('');
      setNewRating(5);
    }, 1500);
  };

  const activeReview = reviews[currentIndex];

  return (
    <section id="reviews" className="relative py-24 md:py-32 bg-[#0F0F0F] border-b border-white/10 overflow-hidden select-none">
      
      {/* Decorative luxury abstract circles */}
      <div className="absolute right-[-10%] top-[-10%] w-[35rem] h-[35rem] rounded-full border border-white/5 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center mb-16">
          <p className="font-sans text-xs tracking-[0.3em] text-gold-400 uppercase font-semibold mb-3">
            Client Testimonials
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-white tracking-wide font-normal">
            Echoes of Precision
          </h2>
          <div className="w-16 h-[1.5px] bg-gold-400 mx-auto mt-4" />
        </div>

        {/* Testimonials Slider Body */}
        <div className="relative max-w-4xl mx-auto glass border border-white/10 p-8 md:p-16 rounded-sm shadow-2xl">
          
          {/* Glowing structural background quote mark index */}
          <div className="absolute top-8 left-8 text-white/5 font-serif text-8xl pointer-events-none select-none italic font-serif">
            “
          </div>

          <div className="relative z-10 min-h-[12rem] flex flex-col justify-between">
            <div>
              {/* Star graphics */}
              <div className="flex items-center space-x-1 mb-8 justify-start">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < activeReview.rating ? 'text-gold-400 fill-gold-400' : 'text-stone-800'
                    }`}
                  />
                ))}
                {activeReview.verified && (
                  <span className="ml-3 text-[9px] tracking-[0.15em] font-sans font-extrabold text-[#10b981] uppercase border border-[#10b981]/30 bg-[#10b981]/5 px-2.5 py-0.5 rounded-full">
                    Verified Work
                  </span>
                )}
              </div>

              {/* Review block quote text */}
              <blockquote className="font-serif text-lg md:text-2xl text-stone-200 leading-relaxed font-light mb-8 italic text-left">
                {activeReview.text}
              </blockquote>
            </div>

            {/* Author details */}
            <div className="flex border-t border-white/10 pt-6 items-center justify-between flex-wrap gap-4">
              <div>
                <p className="font-serif text-lg text-white font-medium tracking-wide">
                  {activeReview.name}
                </p>
                <p className="font-sans text-xs tracking-wider text-stone-500 mt-1 flex items-center">
                  <span>Resident of {activeReview.location}</span>
                  <span className="mx-2 text-stone-700">•</span>
                  <span>{activeReview.date}</span>
                </p>
              </div>

              {/* Slider Controller Arrow Buttons */}
              <div className="flex items-center space-x-2.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-full border border-white/10 hover:border-gold-400 bg-white/5 hover:bg-gold-500/10 flex items-center justify-center text-stone-400 hover:text-gold-200 transition-all active:scale-95"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="font-mono text-xs text-stone-500 min-w-[32px] text-center select-none">
                  {currentIndex + 1} / {reviews.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-10 h-10 rounded-full border border-white/10 hover:border-gold-400 bg-white/5 hover:bg-gold-500/10 flex items-center justify-center text-stone-400 hover:text-gold-200 transition-all active:scale-95"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Section interaction calls row */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setIsWriteModalOpen(true)}
            className="w-full sm:w-auto px-8 py-3.5 rounded-sm border border-gold-400/40 bg-gold-400/5 hover:bg-gold-400/15 text-gold-200 text-xs font-bold tracking-widest uppercase transition-all duration-300 active:scale-95 flex items-center justify-center space-x-2"
          >
            <Plus className="w-4 h-4 text-gold-400" />
            <span>Write a Review</span>
          </button>

          <a
            href="https://www.google.com/search?q=Andrs+Construction+Columbus"
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className="w-full sm:w-auto px-8 py-3.5 rounded-sm border border-white/10 bg-white/5 hover:bg-white/10 text-stone-400 hover:text-stone-350 text-xs font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <span>See More Google Reviews</span>
          </a>
        </div>

      </div>

      {/* WRITE A REVIEW OVERLAY FORM MODAL */}
      <AnimatePresence>
        {isWriteModalOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="bg-[#0F0F0F] border border-white/10 max-w-lg w-full p-6 md:p-8 rounded-sm shadow-2xl relative"
            >
              
              <button
                type="button"
                onClick={() => setIsWriteModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-stone-400 hover:text-gold-400 transition-colors"
                aria-label="Close form modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-3 border-b border-white/10 pb-4 mb-6">
                <MessageSquareCode className="w-5 h-5 text-gold-400" />
                <h3 className="font-serif text-xl text-white tracking-wide">Write Client Review</h3>
              </div>

              {isSubmitted ? (
                <div className="text-center py-10 flex flex-col items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500 flex items-center justify-center mb-4 text-emerald-500 animate-bounce">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <h4 className="font-serif text-xl text-stone-200">Review Submitted Successfully</h4>
                  <p className="text-xs text-stone-400 tracking-wide mt-2">Thank you! Your feedback will be displayed in the carousel feed.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  
                  {/* Rating selection picker stars */}
                  <div>
                    <label className="block text-[10px] tracking-widest text-gold-400 uppercase font-bold mb-2">
                      Select Star Rating
                    </label>
                    <div className="flex items-center space-x-2">
                      {Array.from({ length: 5 }).map((_, i) => {
                        const starIndex = i + 1;
                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setNewRating(starIndex)}
                            className="p-1 focus:outline-none focus:scale-110 transition-transform"
                            aria-label={`Rate ${starIndex} stars`}
                          >
                            <Star
                              className={`w-7 h-7 ${
                                starIndex <= newRating ? 'text-gold-400 fill-gold-400' : 'text-stone-800'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name field */}
                  <div>
                    <label className="block text-[10px] tracking-widest text-stone-400 uppercase font-bold mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Cynthia Rogers"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-sm text-xs text-stone-200 tracking-wide focus:border-gold-400 outline-none"
                    />
                  </div>

                  {/* Location field */}
                  <div>
                    <label className="block text-[10px] tracking-widest text-stone-400 uppercase font-bold mb-2">
                      Neighborhood (Columbus, OH)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Upper Arlington, OH"
                      value={newLocation}
                      onChange={(e) => setNewLocation(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-sm text-xs text-stone-200 tracking-wide focus:border-gold-400 outline-none"
                    />
                  </div>

                  {/* Comment field */}
                  <div>
                    <label className="block text-[10px] tracking-widest text-stone-400 uppercase font-bold mb-2">
                      Your Review Testimonial
                    </label>
                    <textarea
                      required
                      placeholder="Describe the tiling, flooring, craftsmanship quality, cleanliness, or safety attention and how Andr’s crew performed."
                      rows={4}
                      value={newText}
                      onChange={(e) => setNewText(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-sm text-xs text-stone-200 tracking-wide focus:border-gold-400 outline-none resize-none leading-relaxed font-light"
                    />
                  </div>

                  {/* Submit review button */}
                  <button
                    type="submit"
                    className="w-full py-4.5 bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-stone-950 rounded-sm text-xs font-bold tracking-[0.2em] uppercase transition-colors"
                  >
                    Submit Verified Review
                  </button>

                </form>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
