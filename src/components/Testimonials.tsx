import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight, Star, Heart, MessageSquareQuote } from 'lucide-react';
import { TESTIMONIALS } from '../types';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const handlePrev = () => {
    setIsAutoPlay(false);
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIsAutoPlay(false);
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const activeReview = TESTIMONIALS[activeIndex];

  return (
    <section id="reviews" className="relative py-24 bg-cream border-t border-b border-gold/10 overflow-hidden">
      {/* Decorative details */}
      <div className="absolute top-[20%] left-[-5%] w-[45vw] h-[45vw] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-forest/5 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 md:px-8 relative z-10 text-center">
        
        {/* Section Title */}
        <div className="mb-12">
          <span className="text-gold font-mono text-xs font-bold uppercase tracking-widest bg-gold/10 px-3.5 py-1.5 rounded-full border border-gold/20">
            Guest Testimonials
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-forest mt-4 mb-3 leading-tight">
            Loved By Our Locals
          </h2>
          <div className="h-1 w-20 bg-gold mx-auto mt-2 rounded-full" />
        </div>

        {/* Highlight Main Carousel Wrapper */}
        <div 
          className="relative px-2 py-4 md:p-6"
          onMouseEnter={() => setIsAutoPlay(false)}
          onMouseLeave={() => setIsAutoPlay(true)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeReview.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="glass-panel border-2 border-gold/25 rounded-[2.5rem] p-6 md:p-12 shadow-2xl relative text-left"
            >
              {/* Highlight Traditional Quote Ornament */}
              <div className="absolute top-[-25px] left-8 md:left-12 w-14 h-14 rounded-full bg-forest flex items-center justify-center text-gold border-2 border-gold/30 shadow-lg">
                <MessageSquareQuote className="w-7 h-7" />
              </div>

              {/* Star Ratings Row */}
              <div className="flex items-center gap-1 mb-6 mt-4">
                {Array.from({ length: 5 }).map((_, starIdx) => {
                  const ratingVal = starIdx + 1;
                  return (
                    <Star 
                      key={starIdx} 
                      className={`w-5 h-5 ${
                        ratingVal <= Math.ceil(activeReview.rating) 
                          ? 'text-gold fill-current' 
                          : 'text-neutral-300'
                      }`} 
                    />
                  );
                })}
                <span className="text-xs font-mono font-bold text-forest ml-2 bg-forest/5 py-0.5 px-2 rounded-md">
                  {activeReview.rating} Rating
                </span>
              </div>

              {/* Main Comment Text */}
              <blockquote className="font-serif text-lg md:text-2xl font-semibold text-charcoal leading-relaxed mb-6">
                "{activeReview.comment}"
              </blockquote>

              {activeReview.hindiComment && (
                <p className="text-forest/80 font-sans italic text-sm md:text-base border-l-2 border-gold/50 pl-4 mb-6 leading-relaxed">
                  "{activeReview.hindiComment}"
                </p>
              )}

              {/* Author Info block */}
              <div className="flex items-center justify-between border-t border-forest/10 pt-6 mt-6">
                <div className="flex items-center gap-4">
                  <img
                    src={activeReview.avatarUrl}
                    alt={activeReview.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover border-2 border-gold/30 shadow-md"
                  />
                  <div>
                    <h4 className="font-serif text-base font-bold text-forest">
                      {activeReview.name}
                    </h4>
                    <span className="text-[10px] font-mono tracking-wider text-charcoal/60 uppercase">
                      Local Guest • {activeReview.date}
                    </span>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-1.5 text-xs text-forest font-semibold bg-forest/5 px-3.5 py-1.5 rounded-full border border-forest/10">
                  <Heart className="w-3.5 h-3.5 text-gold fill-current" />
                  <span>Recommend Aroma</span>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Carousel Side Controls */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-3.5 rounded-full bg-white hover:bg-forest hover:text-cream text-forest border border-forest/15 transition-all shadow-md hover:scale-105 active:scale-95"
              aria-label="Previous Review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Pagination Indicators dots */}
            <div className="flex gap-2">
              {TESTIMONIALS.map((review, idx) => (
                <button
                  key={review.id}
                  onClick={() => {
                    setIsAutoPlay(false);
                    setActiveIndex(idx);
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex ? 'w-8 bg-forest' : 'w-2.5 bg-forest/20'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3.5 rounded-full bg-white hover:bg-forest hover:text-cream text-forest border border-forest/15 transition-all shadow-md hover:scale-105 active:scale-95"
              aria-label="Next Review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* Small Trust Footnote */}
        <p className="text-neutral-500 font-mono text-[10px] mt-4 uppercase tracking-widest">
          📌 Verified reviews from active café locals of Jobner, RJ
        </p>

      </div>
    </section>
  );
}
