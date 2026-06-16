import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight, Eye, Grid } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../types';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filterButtons = [
    { id: 'all', name: 'Show All' },
    { id: 'exterior', name: 'Arched Exterior' },
    { id: 'interior', name: 'Cozy Interior' },
    { id: 'products', name: 'Brew & Confectionery' },
  ];

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  );

  const openLightbox = (itemIndex: number) => {
    // Find absolute index of this item in the filtered lineup
    setLightboxIndex(itemIndex);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : (prev ?? 0) - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : (prev ?? 0) + 1));
  };

  return (
    <section id="gallery" className="relative py-24 bg-cream border-t border-b border-gold/10 overflow-hidden">
      
      {/* Decorative Blur Circles */}
      <div className="absolute top-[30%] right-[-10%] w-80 h-80 rounded-full bg-forest/5 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[30%] left-[-10%] w-80 h-80 rounded-full bg-gold/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Text */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16 max-w-7xl mx-auto">
          <div className="text-left max-w-xl">
            <span className="text-gold font-mono text-xs font-bold uppercase tracking-widest bg-gold/10 px-3.5 py-1.5 rounded-full border border-gold/20">
              Aroma Ambience Gallery
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-forest mt-4 mb-3 leading-tight">
              An Oasis of Comfort
            </h2>
            <div className="h-1 w-20 bg-gold mt-2 rounded-full" />
            <p className="text-charcoal/70 text-sm mt-4">
              Explore the luxurious architectural layout in Jobner, Rajasthan. From our distinctive green archway windows to the marble cake displays, every details is designed for relaxation.
            </p>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-2.5">
            {filterButtons.map((btn) => (
              <button
                key={btn.id}
                onClick={() => {
                  setActiveCategory(btn.id);
                  setLightboxIndex(null);
                }}
                className={`px-4.5 py-2 rounded-full text-xs font-bold tracking-wider uppercase border transition-all ${
                  activeCategory === btn.id
                    ? 'bg-forest border-forest text-cream shadow-md'
                    : 'glass border-forest/10 text-forest hover:bg-forest hover:text-cream'
                }`}
              >
                {btn.name}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Photo Grid Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 [column-fill:_balance] box-border mx-auto max-w-7xl">
          {filteredItems.map((item, idx) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="break-inside-avoid relative rounded-3xl overflow-hidden group shadow-md border border-gold/10 cursor-pointer bg-charcoal"
              onClick={() => openLightbox(idx)}
              id={`gallery-item-${item.id}`}
            >
              {/* Image Rendering with ReferrerPolicy */}
              <img
                src={item.url}
                alt={item.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-auto object-cover select-none pointer-events-none group-hover:scale-103 transition-transform duration-500 opacity-100 contrast-[1.04] saturate-[1.1] brightness-[1.02]"
              />

              {/* Dynamic Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-6 text-left">
                
                {/* Micro badge indicator */}
                <div className="absolute top-4 right-4 bg-gold/95 backdrop-blur-md text-charcoal p-2.5 rounded-full border border-gold shadow-lg transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <Maximize2 className="w-4 h-4" />
                </div>

                <span className="text-gold text-[10px] font-mono tracking-widest uppercase mb-1 flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  <span>Category: {item.category}</span>
                </span>
                <h3 className="font-serif text-lg font-bold text-cream">
                  {item.title}
                </h3>
                {item.hindiTitle && (
                  <p className="text-gold/80 text-[11px] font-sans italic">
                    {item.hindiTitle}
                  </p>
                )}
                <p className="text-neutral-300 text-xs line-clamp-2 leading-relaxed mt-1.5">
                  {item.description}
                </p>
              </div>

              {/* Default static footer info for small sizes */}
              <div className="p-4 bg-white/90 backdrop-blur-sm border-t border-forest/5 flex justify-between items-center group-hover:hidden transition-all duration-300 sm:hidden">
                <span className="font-serif font-bold text-forest text-xs">{item.title}</span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-gold">{item.category}</span>
              </div>

            </motion.div>
          ))}
        </div>

        {/* LIGHTBOX MODAL TRIGGER SYSTEM (With transitions) */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <div
              className="fixed inset-0 bg-charcoal/95 backdrop-blur-lg z-50 flex items-center justify-center p-4 select-none"
              onClick={() => setLightboxIndex(null)}
            >
              {/* Exit button */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-cream transition-colors cursor-pointer border border-white/10"
                aria-label="Close Lightbox"
                id="lightbox-close-btn"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Central frame */}
              <div
                className="relative max-w-4xl w-full flex flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Main Lightbox Image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="relative rounded-3xl overflow-hidden border border-gold/30 shadow-2xl bg-black max-h-[70vh] flex items-center"
                >
                  <img
                    src={filteredItems[lightboxIndex].url}
                    alt={filteredItems[lightboxIndex].title}
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-[65vh] object-contain"
                  />
                </motion.div>

                {/* Left Arrow Trigger */}
                <button
                  onClick={handlePrev}
                  className="absolute left-[-20px] md:left-[-60px] top-1/2 -translate-y-1/2 p-3 rounded-full bg-forest text-cream hover:bg-forest-light transition-all border border-gold/30 hover:scale-110 active:scale-95"
                  aria-label="Previous Image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Right Arrow Trigger */}
                <button
                  onClick={handleNext}
                  className="absolute right-[-20px] md:right-[-60px] top-1/2 -translate-y-1/2 p-3 rounded-full bg-forest text-cream hover:bg-forest-light transition-all border border-gold/30 hover:scale-110 active:scale-95"
                  aria-label="Next Image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                {/* Captions Details footer */}
                <div className="w-full mt-4 text-center max-w-xl">
                  <span className="text-gold font-mono text-[10px] tracking-widest uppercase">
                    Ambient Spotlight {lightboxIndex + 1} of {filteredItems.length}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-cream mt-1">
                    {filteredItems[lightboxIndex].title}
                  </h3>
                  {filteredItems[lightboxIndex].hindiTitle && (
                    <p className="text-gold/90 text-sm font-sans italic mt-0.5">
                      {filteredItems[lightboxIndex].hindiTitle}
                    </p>
                  )}
                  <p className="text-neutral-300 text-xs leading-relaxed mt-2 px-4">
                    {filteredItems[lightboxIndex].description}
                  </p>
                </div>
              </div>

            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
