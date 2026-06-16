import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Calendar, Quote, MapPin, Sparkles, Activity } from 'lucide-react';
import { IMAGE_ASSETS } from '../types';

interface HeroProps {
  onOpenReservation: () => void;
}

export default function Hero({ onOpenReservation }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Motion values for fluid 3D parallax on cursor move
  const rotateX = useSpring(0, { damping: 25, stiffness: 150 });
  const rotateY = useSpring(0, { damping: 25, stiffness: 150 });
  const x = useSpring(0, { damping: 30, stiffness: 100 });
  const y = useSpring(0, { damping: 30, stiffness: 100 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      
      // Normalize cursor coordinate relative to center
      const width = rect.width;
      const height = rect.height;
      const mouseX = e.clientX - rect.left - width / 2;
      const mouseY = e.clientY - rect.top - height / 2;
      
      // Calculate rotation deg targets (max 15 degrees)
      const rX = -(mouseY / (height / 2)) * 12;
      const rY = (mouseX / (width / 2)) * 12;
      
      // Calculate shift targets (max 25px offset)
      const moveX = (mouseX / (width / 2)) * 25;
      const moveY = (mouseY / (height / 2)) * 25;
      
      rotateX.set(rX);
      rotateY.set(rY);
      x.set(moveX);
      y.set(moveY);
    };

    const handleMouseLeave = () => {
      // Return smoothly to center on leave
      rotateX.set(0);
      rotateY.set(0);
      x.set(0);
      y.set(0);
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [rotateX, rotateY, x, y]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-cream pt-20 pb-16 px-4 cursor-default"
      style={{ perspective: '1200px' }}
    >
      {/* Dynamic Background Light Gradients (Parallax responsive) */}
      <motion.div
        className="absolute -top-[15%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-forest/5 blur-[120px] pointer-events-none"
        style={{ x: useTransform(x, (val) => val * -0.5), y: useTransform(y, (val) => val * -0.5) }}
      />
      <motion.div
        className="absolute -bottom-[15%] -right-[10%] w-[45vw] h-[45vw] rounded-full bg-gold/5 blur-[100px] pointer-events-none"
        style={{ x: useTransform(x, (val) => val * 0.4), y: useTransform(y, (val) => val * 0.4) }}
      />
      <div className="absolute top-[40%] left-[20%] w-32 h-32 rounded-full bg-skyblue/10 blur-[60px] pointer-events-none" />

      {/* Decorative Traditional Border Grid Lines */}
      <div className="absolute inset-x-6 inset-y-24 border border-forest/10 rounded-3xl pointer-events-none hidden lg:block z-0">
        <div className="absolute top-0 left-12 w-[1px] h-full bg-forest/5" />
        <div className="absolute top-0 right-12 w-[1px] h-full bg-forest/5" />
        <div className="absolute top-12 left-0 w-full h-[1px] bg-forest/5" />
        <div className="absolute bottom-12 left-0 w-full h-[1px] bg-forest/5" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Storytelling / Copy */}
        <div className="lg:col-span-6 flex flex-col items-start gap-5 text-left">
          
          {/* Tagline / Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-2 bg-forest/10 text-forest px-4 py-2 rounded-full border border-forest/10 text-xs font-mono font-bold tracking-widest uppercase shadow-sm mt-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold" style={{ filter: 'drop-shadow(0 0 4px #D4A853)' }} />
            <span>Jobner's Premier Arched Lounge</span>
          </motion.div>

          {/* Brand Calligraphy Script */}
          <motion.span
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-script text-6xl sm:text-7xl md:text-8xl lg:text-[105px] text-gold select-none pointer-events-none tracking-wide leading-none my-1.5 filter drop-shadow-[0_2px_10px_rgba(212,168,83,0.15)] origin-left"
          >
            Aroma Cafe
          </motion.span>

          {/* Core App Heading */}
          <div className="flex flex-col gap-3 w-full mt-2">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl font-extrabold text-forest leading-[1.1] tracking-tight"
            >
              Where Every Sip <br />
              <span className="text-gold italic inline-block relative">
                Tells a Story
                <span className="absolute bottom-1 left-0 w-full h-[4px] bg-gold/30 rounded-full" />
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base md:text-lg text-charcoal/80 max-w-lg leading-relaxed mt-2"
            >
              Welcome to high-end hospitality in Jobner, Rajasthan. Experience our signature dark green arched facade, cozy cake displays, and hand-brewed premium lattes crafted by coffee artisans.
            </motion.p>
          </div>

          {/* Localized trust badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center gap-3 backdrop-blur-md bg-white/40 px-4 py-2.5 rounded-2xl border border-forest/10 text-xs text-charcoal/90"
          >
            <MapPin className="w-4.5 h-4.5 text-gold shrink-0" />
            <span>SKN College Road, near Aadhar Super Market, Jobner</span>
          </motion.div>

          {/* Action Call buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto mt-2"
          >
            <button
              onClick={onOpenReservation}
              id="hero-cta-button"
              className="glow-btn gold-glow w-full sm:w-auto flex items-center justify-center gap-2 bg-forest hover:bg-forest-light text-cream font-bold tracking-wider px-8 py-4 rounded-full transition-all duration-300 shadow-xl cursor-pointer hover:scale-105 active:scale-95 group text-sm z-10"
            >
              <Calendar className="w-5 h-5 text-gold group-hover:rotate-12 transition-transform" />
              <span>RESERVE A TABLE</span>
            </button>
            <a
              href="#menu"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-transparent hover:bg-forest/5 text-forest font-bold tracking-wider px-8 py-4 rounded-full border border-forest/30 transition-all duration-300 text-sm"
            >
              <span>EXPLORE MENU</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: 3D Parallax Cafe Facade Card Layer */}
        <div className="lg:col-span-6 flex items-center justify-center relative mt-6 lg:mt-0">
          
          {/* 3D Wrapper Layer - Controlled by computed state */}
          <motion.div
            style={{ rotateX, rotateY, z: 100 }}
            className="relative w-full max-w-[480px] aspect-[4/3] sm:aspect-square md:max-w-[450px] lg:max-w-none rounded-[2rem] preserve-3d"
          >
            {/* Soft decorative shadow block below element */}
            <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-tr from-forest/30 via-gold/10 to-skyblue/20 blur-xl opacity-80 pointer-events-none transform translate-y-4" />

            {/* Behind Layer Accent Card: Premium pattern or solid design */}
            <motion.div
              style={{ x: useTransform(x, (val) => val * -0.3), y: useTransform(y, (val) => val * -0.3) }}
              className="absolute -top-4 -left-4 w-full h-full rounded-[2rem] border-2 border-dashed border-forest/20 pointer-events-none z-0"
            />

            {/* Center Front Interactive Image Frame with Arch Mask styling for architectural theme */}
            <div className="absolute inset-0 bg-charcoal arch-mask rounded-[2rem] overflow-hidden shadow-2xl border-2 border-gold/30 z-10 preserve-3d">
              {/* Actual Image overlay with gold-glare filter */}
              <img
                src={IMAGE_ASSETS.facade}
                alt="Aroma Cafe Green Arched Facade"
                referrerPolicy="no-referrer"
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-cover select-none pointer-events-none opacity-100 group-hover:scale-105 transition-transform duration-700 contrast-[1.05] saturate-[1.12] brightness-[1.03]"
              />
              
              {/* Glass overlay fade */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-black/15 mix-blend-multiply" />
              
              {/* Content layer inside image */}
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <div className="text-left text-cream z-10">
                  <p className="text-[10px] font-mono tracking-widest text-gold uppercase font-bold">Iconic Landmark</p>
                  <h4 className="font-serif text-lg font-bold">The Arched Windows</h4>
                </div>
                <div className="glass-panel text-forest px-3 py-1.5 rounded-full border border-gold/30 text-xs font-mono font-bold uppercase tracking-wider backdrop-blur-md">
                  📍 Jobner, RJ
                </div>
              </div>
            </div>

            {/* Front Floating Widget (Highest Parallax layer) */}
            <motion.div
              style={{
                x: useTransform(x, (val) => val * 0.6),
                y: useTransform(y, (val) => val * 0.6),
                z: "80px"
              }}
              className="absolute -bottom-6 -left-6 md:-left-12 dark-glass-panel py-4 px-5 rounded-2xl border border-gold/40 shadow-2xl backdrop-blur-md flex items-center gap-3 text-left z-20"
            >
              <div className="w-10 h-10 rounded-full bg-forest flex items-center justify-center text-gold font-serif font-bold text-lg border border-gold/30">
                A
              </div>
              <div>
                <p className="text-[9px] font-mono tracking-widest text-gold uppercase">Cozy Vibe Rating</p>
                <div className="flex items-center gap-1">
                  <span className="text-white text-sm font-bold font-sans">⭐ 4.4 / 5.0</span>
                  <span className="text-white/60 text-[10px]">(Local Choice)</span>
                </div>
              </div>
            </motion.div>

            {/* Small hovering gold details */}
            <motion.div
              style={{
                x: useTransform(x, (val) => val * 0.8),
                y: useTransform(y, (val) => val * -0.7),
                z: "120px"
              }}
              className="absolute -top-6 -right-6 w-16 h-16 rounded-full glass-panel border border-gold/50 shadow-lg flex items-center justify-center text-gold z-20"
            >
              <span className="text-2xl">🍯</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
