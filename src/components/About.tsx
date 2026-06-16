import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, Award, ShieldCheck, Star } from 'lucide-react';
import { IMAGE_ASSETS } from '../types';

export default function About() {
  const features = [
    {
      icon: <Award className="w-5 h-5 text-gold shrink-0" />,
      title: "Handcrafted Coffee Art",
      description: "Our baristas brew premium single-origin beans, customizing every latte with velvet microfoam."
    },
    {
      icon: <Sparkles className="w-5 h-5 text-gold shrink-0" />,
      title: "Elegant Arched Ambience",
      description: "Stylishly designed corner with forest green arched partitions, custom glass counters, and soft gold glowing accents."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-gold shrink-0" />,
      title: "Trusted Hygiene",
      description: "Freshly prepared snacks and daily baked cake goodies created with 100% locally sourced premium ingredients."
    }
  ];

  return (
    <section id="about" className="relative py-20 bg-cream border-t border-b border-gold/10 overflow-hidden">
      {/* Decorative details */}
      <div className="absolute top-[10%] right-[5%] w-72 h-72 rounded-full bg-forest/5 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[5%] w-64 h-64 rounded-full bg-gold/5 blur-[70px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: About Images Combo with 3D elements */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[450px] lg:max-w-none">
              
              {/* Back color-block */}
              <div className="absolute -bottom-4 -right-4 w-2/3 h-2/3 bg-forest/10 rounded-3xl z-0" />
              
              {/* Main Premium Dessert and Brew Image */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
                className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-gold/20 bg-charcoal z-10"
              >
                <img
                  src={IMAGE_ASSETS.detail}
                  alt="Specialty Brew & Pastry Detail"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-auto aspect-[4/3] object-cover opacity-100 contrast-[1.05] saturate-[1.1] brightness-[1.03]"
                />
                
                {/* Floating rating overlay */}
                <div className="absolute top-4 left-4 glass-panel border border-gold/40 rounded-2xl py-2 px-3 shadow-lg flex items-center gap-1.5 backdrop-blur-md">
                  <span className="text-forest font-bold tracking-wider text-xs">⭐ 4.4 / 5</span>
                  <div className="h-3 w-[1px] bg-forest/20" />
                  <span className="text-[10px] font-mono font-semibold text-charcoal/80 uppercase">Trusted by Locals</span>
                </div>

                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 text-left text-cream">
                  <p className="font-mono text-[9px] text-gold tracking-widest uppercase">Signature Pairing</p>
                  <p className="font-serif text-sm">Rich Saffron Cake & Belgian Latte</p>
                </div>
              </motion.div>

              {/* Front hovering badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="absolute -bottom-6 -left-4 md:-left-8 dark-glass-panel border border-gold/30 rounded-2xl p-4 shadow-2xl z-20 max-w-[200px] text-left"
              >
                <div className="flex items-center gap-1.5 text-gold mb-1">
                  <Star className="w-4.5 h-4.5 fill-current" />
                  <Star className="w-4.5 h-4.5 fill-current" />
                  <Star className="w-4.5 h-4.5 fill-current" />
                  <Star className="w-4.5 h-4.5 fill-current" />
                  <Star className="w-4.5 h-4.5 fill-current" />
                </div>
                <h5 className="text-white text-xs font-bold uppercase tracking-wider">Lounge Sanctuary</h5>
                <p className="text-neutral-300 text-[10px] mt-1 lead-tight">Cozy sofas, premium ambient tracks, high-speed fiber WiFi.</p>
              </motion.div>

              {/* Mini decoration circle */}
              <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center animate-bounce duration-1000 z-20">
                <Heart className="w-5 h-5 text-gold fill-current" />
              </div>

            </div>
          </div>

          {/* Right: story-driven copy */}
          <div className="lg:col-span-6 flex flex-col items-start text-left gap-6">
            <span className="text-gold font-mono text-xs font-semibold uppercase tracking-widest bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
              Our Journey
            </span>

            <div className="flex flex-col gap-2">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest leading-tight">
                Crafting Culinary Chapters in Jobner
              </h2>
              <div className="h-1 w-20 bg-gold rounded-full" />
            </div>

            <p className="text-charcoal/80 text-sm md:text-base leading-relaxed">
              Born from a vision to bring premium café-lounge aesthetics and specialty brewing to the vibrant community of Jobner, Aroma Cafe is where flavor meets design elegance. Inspired by traditional warmth and European details, we structured our cafe around beautiful arched partitions, cozy seating alcoves, and an inviting glass-encased dessert counter.
            </p>

            <p className="text-charcoal/80 text-sm md:text-base leading-relaxed">
              Whether you are an SKN College student seeking a focus corner, group of friends craving handcrafted milkshakes, or locals enjoying quality family time, we curate each visit to feel like an escape — relaxing, elegant, and exceptionally tasty.
            </p>

            {/* Pillar Grid List */}
            <div className="flex flex-col gap-4 mt-2 w-full">
              {features.map((item, idx) => (
                <div key={idx} className="flex gap-3.5 p-3 rounded-2xl border border-forest/10 hover:border-gold/30 bg-white/40 dark:bg-white/5 hover:bg-white/60 dark:hover:bg-white/10 transition-all duration-300 shadow-sm">
                  <div className="p-2 bg-forest/10 rounded-xl">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-forest">{item.title}</h4>
                    <p className="text-charcoal/70 text-xs mt-0.5 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
