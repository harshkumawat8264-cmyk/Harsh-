import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Users, Clock, Coffee, Heart, PartyPopper, CheckCircle } from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '18:00',
    guests: '2 Guests',
    preference: 'Standard Table',
    notes: ''
  });
  const [submitState, setSubmitState] = useState<'idle' | 'success'>('idle');

  const guestOptions = ["1 Guest", "2 Guests", "3-4 Guests", "5-8 Guests", "9+ Party"];
  const seatPreferences = ["Standard Table", "Arched Sofa Nook", "Espresso Bar stools", "Private Lounge Zone"];

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitState('success');
  };

  const handleClose = () => {
    setSubmitState('idle');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-charcoal/80 backdrop-blur-md"
            onClick={handleClose}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.4 }}
            className="relative w-full max-w-lg dark-glass-panel border border-gold/40 rounded-3xl overflow-hidden shadow-2xl z-10 text-cream"
            onClick={(e) => e.stopPropagation()}
          >
            
            {/* Header block with close key */}
            <div className="p-6 md:p-8 border-b border-gold/15 flex justify-between items-center bg-forest/30">
              <div className="text-left">
                <p className="text-[9px] font-mono tracking-widest text-gold uppercase font-bold">Premium Table Booking</p>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-cream mt-0.5">Secure Your Lounge Spot</h3>
              </div>
              <button
                onClick={handleClose}
                className="p-2 rounded-full hover:bg-white/10 text-cream/75 hover:text-cream transition-colors border border-white/5"
                aria-label="Close Booking Modal"
                id="modal-close-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Switcher */}
            <div className="p-6 md:p-8">
              {submitState === 'success' ? (
                // SUCCESS STATE
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center flex flex-col items-center gap-4"
                >
                  <div className="w-16 h-16 rounded-full bg-gold/15 border border-gold flex items-center justify-center text-gold animate-bounce">
                    <PartyPopper className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif text-2xl font-bold text-gold">Table Reserved!</h4>
                  <p className="text-neutral-300 text-sm leading-relaxed max-w-sm">
                    Thank you, <span className="text-white font-bold">{formData.name}</span>! We have pre-registered your reservation for <span className="text-white font-bold">{formData.guests}</span> on <span className="text-white font-bold">{formData.date || "today's evening"}</span> around <span className="text-white font-semibold">{formData.time}</span>.
                  </p>
                  <div className="bg-forest/25 border border-gold/20 p-4 rounded-xl text-left text-xs max-w-xs mt-2 font-sans flex flex-col gap-1.5">
                    <div className="flex justify-between border-b border-gold/10 pb-1 text-[10px] font-mono">
                      <span>BOOKING STATS</span>
                      <span className="text-gold">ACTIVE MATCH</span>
                    </div>
                    <div><span className="text-gold">Class:</span> {formData.preference}</div>
                    <div><span className="text-gold">Contact:</span> {formData.phone}</div>
                    <div><span className="text-gold">Note Preference:</span> {formData.notes || "None Spec"}</div>
                  </div>
                  <p className="text-[10px] text-neutral-400 font-mono mt-4">
                    Kindly show this receipt at the Aroma Cafe counter within 15 minutes of scheduled time.
                  </p>
                  <button
                    onClick={handleClose}
                    className="mt-4 bg-gold hover:bg-gold-light text-charcoal font-bold text-xs py-3 px-8 rounded-full transition-all"
                  >
                    CLOSE CONFIRMATION
                  </button>
                </motion.div>
              ) : (
                // FORM STATE
                <form onSubmit={handleBook} className="flex flex-col gap-4 text-left">
                  
                  {/* Name Input */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-mono font-medium text-gold/80 uppercase">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Raju Kumawat"
                      className="bg-cream/5 border border-gold/25 rounded-xl px-4 py-3 text-sm text-cream placeholder:text-neutral-500 focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>

                  {/* Phone Input */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-mono font-medium text-gold/80 uppercase">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 099296 89394"
                      className="bg-cream/5 border border-gold/25 rounded-xl px-4 py-3 text-sm text-cream placeholder:text-neutral-500 focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Date Input */}
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-mono font-medium text-gold/80 uppercase flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Select Date</span>
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="bg-cream/5 border border-gold/25 rounded-xl px-4 py-3 text-sm text-cream focus:outline-none focus:border-gold transition-colors cursor-pointer"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>

                    {/* Time Input */}
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-mono font-medium text-gold/80 uppercase flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Select Time</span>
                      </label>
                      <input
                        type="time"
                        required
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className="bg-cream/5 border border-gold/25 rounded-xl px-4 py-3 text-sm text-cream focus:outline-none focus:border-gold transition-colors cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Guest Options */}
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-mono font-medium text-gold/80 uppercase flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" />
                        <span>Guest Count</span>
                      </label>
                      <select
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                        className="bg-cream/5 border border-gold/25 rounded-xl px-4 py-3 text-sm text-cream focus:outline-none focus:border-gold transition-colors cursor-pointer select-none"
                      >
                        {guestOptions.map((opt) => (
                          <option key={opt} value={opt} className="bg-charcoal text-cream">{opt}</option>
                        ))}
                      </select>
                    </div>

                    {/* Location Seating Preference */}
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-mono font-medium text-gold/80 uppercase flex items-center gap-1.5">
                        <Coffee className="w-3.5 h-3.5" />
                        <span>Seating Tier</span>
                      </label>
                      <select
                        value={formData.preference}
                        onChange={(e) => setFormData({ ...formData, preference: e.target.value })}
                        className="bg-cream/5 border border-gold/25 rounded-xl px-4 py-3 text-sm text-cream focus:outline-none focus:border-gold transition-colors cursor-pointer select-none"
                      >
                        {seatPreferences.map((opt) => (
                          <option key={opt} value={opt} className="bg-charcoal text-cream">{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message / Special Needs */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-mono font-medium text-gold/80 uppercase">Special Note (Optional)</label>
                    <textarea
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="e.g. Birthday slice needed, quiet corner, wheelchair access..."
                      rows={2}
                      className="bg-cream/5 border border-gold/25 rounded-xl px-4 py-3 text-sm text-cream placeholder:text-neutral-500 focus:outline-none focus:border-gold transition-colors resize-none"
                    />
                  </div>

                  {/* Submission and guidelines */}
                  <div className="flex items-start gap-2.5 mt-2 bg-forest/20 p-3 rounded-2xl border border-gold/15">
                    <Heart className="w-5 h-5 text-gold fill-current shrink-0 mt-0.5" />
                    <p className="text-[11px] text-neutral-300 leading-normal">
                      Table slots are assigned on first-come hospitality priorities. For instant adjustments, please reach us on WhatsApp. No booking fees required!
                    </p>
                  </div>

                  <button
                    type="submit"
                    id="submit-booking-btn"
                    className="w-full mt-2 bg-gold hover:bg-gold-light text-charcoal font-bold tracking-wider py-4 rounded-full transition-all duration-300 shadow-xl cursor-pointer text-center text-sm"
                  >
                    RESERVE MY EXPERIENCE (FREE)
                  </button>

                </form>
              )}
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
