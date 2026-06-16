import React, { useState, useEffect } from 'react';
import { Menu, X, Coffee, Calendar, Phone, Sun, Moon } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  onOpenReservation: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function Header({ onOpenReservation, theme, onToggleTheme }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Our Story', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Ambience', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Find Us', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300 px-4 md:px-8 py-4">
      <div
        id="navbar-container"
        className={`max-w-7xl mx-auto rounded-2xl md:rounded-full transition-all duration-500 ${
          isScrolled
            ? 'glass shadow-2xl py-3 px-6 md:px-8 border-gold/30 text-forest'
            : 'bg-transparent py-4 px-4 text-forest border border-transparent'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-1.5 group">
            <span className={`p-1.5 rounded-full transition-colors ${isScrolled ? 'bg-forest/10' : 'bg-forest/10'}`}>
              <Coffee className={`w-5 h-5 ${isScrolled ? 'text-forest' : 'text-forest'}`} />
            </span>
            <div className="flex flex-col justify-center">
              <span className="font-serif text-2xl md:text-[26px] font-extrabold tracking-tight text-forest group-hover:text-gold transition-colors duration-300">
                Aroma <span className="text-gold italic font-medium font-serif">Cafe</span>
              </span>
              <span className="text-[8px] font-mono tracking-[0.22em] mt-0 uppercase text-forest font-semibold">
                Jobner • Rajasthan
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold uppercase tracking-wider transition-all relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gold after:transition-all hover:after:w-full text-forest hover:text-forest-dark"
                id={`nav-${link.name.toLowerCase()}`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Bar */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={onToggleTheme}
              id="desktop-theme-toggle"
              className={`p-2 rounded-full border transition-all flex items-center justify-center cursor-pointer ${
                isScrolled
                  ? 'border-forest/20 text-forest hover:bg-forest/10 hover:text-gold'
                  : 'border-forest/20 text-forest hover:bg-forest/10 hover:text-gold'
              }`}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="w-4.5 h-4.5 text-gold" /> : <Moon className="w-4.5 h-4.5 text-forest" />}
            </button>
            <a
              href="tel:09929689394"
              className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
                isScrolled
                  ? 'border-forest/20 text-forest hover:bg-forest hover:text-cream'
                  : 'border-forest/20 text-forest hover:bg-forest hover:text-cream'
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Cafe</span>
            </a>
            <button
              onClick={onOpenReservation}
              id="header-reserve-btn"
              className="bg-forest hover:bg-forest-light text-cream hover:scale-105 active:scale-95 flex items-center gap-2 text-xs font-bold tracking-wider px-5 py-2.5 rounded-full transition-all duration-300 shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>RESERVE A TABLE</span>
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={onToggleTheme}
              className={`p-2 rounded-full transition-colors flex items-center justify-center ${
                isScrolled ? 'bg-gold/10 text-gold' : 'bg-forest/10 text-forest'
              }`}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="w-4.5 h-4.5 text-gold" /> : <Moon className="w-4.5 h-4.5 text-forest" />}
            </button>
            <button
              onClick={onOpenReservation}
              className={`p-2 rounded-full ${isScrolled ? 'bg-gold/20 text-gold' : 'bg-forest/10 text-forest'}`}
            >
              <Calendar className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-xl border transition-all ${
                isScrolled
                  ? 'border-cream/20 text-cream bg-cream/5'
                  : 'border-forest/20 text-forest bg-forest/5'
              }`}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (with slide animation) */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[88px] bg-charcoal/40 backdrop-blur-sm z-40 transition-all duration-200" onClick={() => setMobileMenuOpen(false)}>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="bg-forest border-b border-gold/15 p-6 shadow-2xl flex flex-col gap-4 text-cream"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-2 gap-3 mb-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center py-2.5 px-4 rounded-xl bg-forest-dark/30 hover:bg-gold/10 text-cream/90 hover:text-gold text-sm font-medium transition-all"
                >
                  {link.name}
                </a>
              ))}
            </div>
            
            <div className="h-[1px] bg-cream/10 my-1" />

            <div className="flex flex-col gap-3">
              <a
                href="tel:09929689394"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-cream/20 bg-cream/5 hover:bg-cream/10 text-cream text-sm font-bold text-center"
              >
                <Phone className="w-4 h-4 text-gold" />
                <span>Call Aroma Cafe (099296 89394)</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReservation();
                }}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-gold hover:bg-gold-light text-charcoal text-sm font-bold text-center shadow-lg"
              >
                <Calendar className="w-4 h-4" />
                <span>RESERVE BAR / TABLE NOW</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </header>
  );
}
