import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import ReservationModal from './components/ReservationModal';
import Footer from './components/Footer';
import { Calendar, MessageSquareShare } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('aroma-theme') as 'light' | 'dark') || 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
    localStorage.setItem('aroma-theme', theme);
  }, [theme]);

  return (
    <div className="relative min-h-screen bg-cream selection:bg-forest selection:text-cream transition-colors duration-300">
      
      {/* Floating Header */}
      <Header
        onOpenReservation={() => setIsReservationOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      />

      {/* Hero Section with 3D Depth Card */}
      <Hero onOpenReservation={() => setIsReservationOpen(true)} />

      {/* About Storyteller Section */}
      <About />

      {/* 3D Grid Category & Menu Highlights */}
      <Menu />

      {/* Masonry Ambience Gallery with Lightbox overlays */}
      <Gallery />

      {/* Localized reviews animated carousel */}
      <Testimonials />

      {/* Location Map, Phone & WhatsApp routing */}
      <Contact />

      {/* Premium Footer */}
      <Footer />

      {/* Interactive Reservation modal overlay */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      {/* Floating quick-access mobile bar (Sticky Bottom Center) */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 bg-forest/90 backdrop-blur-md px-4.5 py-3 rounded-full border border-gold/30 shadow-2xl text-cream md:hidden font-mono tracking-wider font-bold text-xs"
      >
        <button
          onClick={() => setIsReservationOpen(true)}
          className="flex items-center gap-1.5 focus:outline-none"
        >
          <Calendar className="w-4 h-4 text-gold" />
          <span>RESERVE TABLE</span>
        </button>
        <div className="h-4 w-[1px] bg-cream/20" />
        <a
          href="https://wa.me/919929689394"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 focus:outline-none text-cream hover:text-gold transition-colors"
        >
          <MessageSquareShare className="w-4 h-4 text-emerald-400" />
          <span>WHATSAPP</span>
        </a>
      </motion.div>

    </div>
  );
}
