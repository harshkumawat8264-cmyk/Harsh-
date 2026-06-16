import React from 'react';
import { Coffee, Instagram, Facebook, Heart, MapPin, Phone, MessageCircleCode } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: 'Core Landing', href: '#home' },
    { name: 'The Story', href: '#about' },
    { name: 'Handcrafted Menu', href: '#menu' },
    { name: 'Gallery Highlights', href: '#gallery' },
    { name: 'Guest Reviews', href: '#reviews' },
    { name: 'Map Coordinates', href: '#contact' },
  ];

  return (
    <footer className="bg-[#0a120d] text-neutral-300 border-t border-gold/15 py-16 px-4 relative overflow-hidden text-left">
      {/* Decorative details */}
      <div className="absolute bottom-[-10%] left-[-5%] w-[30vh] h-[30vh] rounded-full bg-forest/10 blur-[90px] pointer-events-none" />
      <div className="absolute top-[-10%] right-[-5%] w-[25vh] h-[25vh] rounded-full bg-gold/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 relative z-10">
        
        {/* Left Column: Branding and story */}
        <div className="md:col-span-5 flex flex-col items-start gap-4">
          <a href="#home" className="flex items-center gap-2 group">
            <span className="p-2 rounded-full bg-gold/15 text-gold border border-gold/25">
              <Coffee className="w-6 h-6" />
            </span>
            <div className="flex flex-col">
              <span className="font-serif text-xl md:text-2xl font-bold tracking-wide leading-none text-cream">
                Aroma Cafe
              </span>
              <span className="text-[9px] font-mono tracking-widest mt-0.5 uppercase text-gold">
                Jobner • Premium
              </span>
            </div>
          </a>

          <p className="text-neutral-400 text-xs leading-relaxed max-w-sm mt-2">
            Bringing international specialty cafe-lounge aesthetics and handcrafted confections to SKN College Road, Jobner. An ambient space built for storytellers, students, and family gatherings.
          </p>

          {/* Social Icons row */}
          <div className="flex items-center gap-3.5 mt-2">
            
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/5 hover:bg-gold/15 text-neutral-400 hover:text-gold transition-all border border-white/5 hover:border-gold/30 hover:scale-110"
              aria-label="Instagram Link"
              id="footer-insta-icon"
            >
              <Instagram className="w-4.5 h-4.5" />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/5 hover:bg-gold/15 text-neutral-400 hover:text-gold transition-all border border-white/5 hover:border-gold/30 hover:scale-110"
              aria-label="Facebook Link"
              id="footer-fb-icon"
            >
              <Facebook className="w-4.5 h-4.5" />
            </a>

            <a
              href="https://wa.me/919929689394"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/5 hover:bg-gold/15 text-neutral-400 hover:text-gold transition-all border border-white/5 hover:border-gold/30 hover:scale-110"
              aria-label="WhatsApp Link"
              id="footer-wa-icon"
            >
              <MessageCircleCode className="w-4.5 h-4.5" />
            </a>

          </div>
        </div>

        {/* Middle Column: Quick Links */}
        <div className="md:col-span-3 flex flex-col items-start gap-4">
          <h4 className="font-serif text-sm font-bold text-cream uppercase tracking-wider border-b border-gold/25 pb-1">
            Section Chapters
          </h4>
          <div className="grid grid-cols-1 gap-2.5 w-full">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs text-neutral-400 hover:text-gold transition-colors text-left"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Right Column: Mini Guidelines with map link */}
        <div className="md:col-span-4 flex flex-col items-start gap-4">
          <h4 className="font-serif text-sm font-bold text-cream uppercase tracking-wider border-b border-gold/25 pb-1">
            Lounge Sanctuary
          </h4>
          
          <div className="flex flex-col gap-3.5 text-xs text-neutral-400 w-full">
            <div className="flex gap-2.5 items-start">
              <MapPin className="w-4.5 h-4.5 text-gold shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                SKN College Road, near Aadhar Super Market, Jobner, Rajasthan 303328
              </p>
            </div>

            <div className="flex gap-2.5 items-start">
              <Phone className="w-4.5 h-4.5 text-gold shrink-0 mt-0.5" />
              <p className="leading-none">
                099296 89394 • Inquiry Booking
              </p>
            </div>
          </div>

          <div className="w-full bg-white/5 p-3.5 rounded-2xl border border-white/5 mt-2 flex flex-col gap-1 text-[11px]">
            <span className="text-gold font-mono uppercase tracking-widest font-extrabold text-[9px]">Local Highlight</span>
            <p className="text-neutral-400 leading-normal">
              Located within walking distance of SKN Agriculture University. Enjoy premium ambiance and discount student combos!
            </p>
          </div>
        </div>

      </div>

      {/* Down copyright sheet */}
      <div className="max-w-7xl mx-auto border-t border-white/5 pt-8 mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10 text-xs text-neutral-500">
        <p>© {currentYear} Aroma Cafe, Jobner. All rights reserved.</p>
        <p className="flex items-center gap-1">
          <span>Crafted with</span>
          <Heart className="w-3 h-3 text-gold fill-current" />
          <span>for Jobner, Rajasthan</span>
        </p>
      </div>

    </footer>
  );
}
