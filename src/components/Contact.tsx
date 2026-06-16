import React, { useState } from 'react';
import { MapPin, Phone, MessageSquare, Clock, Send, Sparkles, Check } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate contact form submit
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  const scheduleHours = [
    { days: "Mon – Thu", time: "9:00 AM – 10:30 PM" },
    { days: "Fri – Sat", time: "9:00 AM – 11:30 PM" },
    { days: "Sunday", time: "10:00 AM – 11:00 PM" }
  ];

  return (
    <section id="contact" className="relative py-24 bg-cream border-t border-b border-gold/10 overflow-hidden">
      
      {/* Dynamic Background lights */}
      <div className="absolute top-[10%] left-[5%] w-72 h-72 rounded-full bg-skyblue/5 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-80 h-80 rounded-full bg-gold/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Heading */}
        <div className="text-left max-w-2xl mb-16">
          <span className="text-gold font-mono text-xs font-bold uppercase tracking-widest bg-gold/10 px-3.5 py-1.5 rounded-full border border-gold/20">
            Location & Connection
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-forest mt-4 mb-3">
            Come Visit the Lounge
          </h2>
          <div className="h-1 w-20 bg-gold mt-2 rounded-full" />
          <p className="text-charcoal/70 text-sm mt-4">
            We are nestled near Aadhar Super Market on SKN College Road. Perfect spot to unwind after lectures or long journeys around Jobner.
          </p>
        </div>

        {/* Core Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Contact details and Hours */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between text-left">
            
            {/* Address Box card */}
            <div className="glass-panel rounded-3xl p-6.5 shadow-lg flex items-start gap-4">
              <div className="p-3 bg-forest text-gold rounded-2xl shrink-0">
                <MapPin className="w-5.5 h-5.5" />
              </div>
              <div>
                <span className="text-gold font-mono text-[9px] uppercase tracking-wider font-extrabold">Physical Location</span>
                <h4 className="font-serif text-base font-bold text-forest mt-0.5">Aroma Cafe Jobner</h4>
                <p className="text-charcoal/80 text-xs leading-relaxed mt-1">
                  SKN College Road, near Aadhar Super Market,<br />
                  Jobner, Rajasthan 303328
                </p>
              </div>
            </div>

            {/* Quick action buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Phone call trigger */}
              <a
                href="tel:09929689394"
                id="contact-call-btn"
                className="flex items-center justify-center gap-3 bg-forest hover:bg-forest-light text-cream font-bold p-4.5 rounded-2xl shadow-md border border-gold/20 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="p-1.5 bg-gold/15 text-gold rounded-lg">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col items-start leading-none">
                  <span className="text-[10px] font-mono tracking-wider text-gold uppercase">Tap to Call</span>
                  <span className="text-sm font-sans mt-0.5">099296 89394</span>
                </div>
              </a>

              {/* WhatsApp API routing */}
              <a
                href="https://wa.me/919929689394?text=Hello%20Aroma%20Cafe%20Jobner%20%F0%9F%8C%BF%20I'd%20love%20to%20connect%20or%20pre-order%20delicious%20lattes!"
                target="_blank"
                rel="noopener noreferrer"
                id="contact-whatsapp-btn"
                className="flex items-center justify-center gap-3 bg-gradient-to-tr from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white font-bold p-4.5 rounded-2xl shadow-md border border-emerald-400/20 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="p-1.5 bg-white/15 text-white rounded-lg">
                  <MessageSquare className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col items-start leading-none">
                  <span className="text-[10px] font-mono tracking-wider text-emerald-100 uppercase">WhatsApp Chat</span>
                  <span className="text-sm font-sans mt-0.5">Connect Instantly</span>
                </div>
              </a>

            </div>

            {/* Operational hours Card */}
            <div className="glass-panel rounded-3xl p-6.5 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-gold" style={{ filter: 'drop-shadow(0 0 3px #D4A853)' }} />
                <h4 className="font-serif text-base font-bold text-forest">Operating Chapters</h4>
              </div>
              <div className="flex flex-col gap-3">
                {scheduleHours.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs border-b border-forest/10 pb-2 last:border-0 last:pb-0">
                    <span className="text-charcoal/70 font-semibold">{item.days}</span>
                    <span className="font-mono text-forest font-bold">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Micro Quick Connect Feedback Form */}
            <form onSubmit={handleSubmit} className="glass-panel rounded-3xl p-6 shadow-lg flex flex-col gap-3">
              <h4 className="font-serif text-sm font-bold text-forest text-left">Send Us an Inquiry</h4>
              <div className="grid grid-cols-2 gap-3.5">
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Name"
                  className="bg-cream/40 border border-forest/10 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-gold"
                />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Your Email"
                  className="bg-cream/40 border border-forest/10 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-gold"
                />
              </div>
              <textarea
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Ask about private booking, party, or custom cake..."
                rows={2}
                className="bg-cream/40 border border-forest/10 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-gold resize-none"
              />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-1.5 bg-forest hover:bg-forest-light text-cream py-2.5 rounded-xl text-xs font-bold font-mono tracking-wider transition-colors"
              >
                {isSent ? (
                  <>
                    <Check className="w-4.5 h-4.5 text-gold" />
                    <span>INQUIRY REGISTERED!</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-gold" />
                    <span>SEND MASSAGE ENQUIRY</span>
                  </>
                )}
              </button>
            </form>

          </div>

          {/* Right Column: Embedded Dynamic Google Map Panel */}
          <div className="lg:col-span-7 flex flex-col rounded-[2.5rem] overflow-hidden shadow-2xl border-2 border-gold/30 h-[450px] lg:h-auto min-h-[350px] relative">
            <iframe
              src="https://maps.google.com/maps?q=SKN%20College%20Road,%20near%20Aadhar%20Super%20Market,%20Jobner,%20Rajasthan%20303328&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
              allowFullScreen={true}
              loading="lazy"
              title="Aroma Cafe Location Map"
              referrerPolicy="no-referrer"
            />
            {/* Quick Floating visual marker helpful banner overlay */}
            <div className="absolute bottom-4 left-4 right-4 glass-panel border border-gold/30 rounded-2xl py-3 px-4 shadow-lg backdrop-blur-md flex justify-between items-center text-left">
              <div>
                <p className="text-[9px] font-mono text-gold-light uppercase font-extrabold tracking-wider">Aroma Location Guide</p>
                <p className="text-forest font-serif text-xs font-black">Beside SKN Agriculture University, Jobner</p>
              </div>
              <span className="bg-forest/10 text-forest text-[10px] font-mono font-bold px-2 py-1 rounded-md">
                ⭐ Prime Spot
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
