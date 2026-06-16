import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles, Filter, CheckCircle, Flame, DollarSign, Clock } from 'lucide-react';
import { MENU_CATEGORIES, MenuItem, MenuCategory } from '../types';

interface CategoryCardProps {
  category: MenuCategory;
  onSelect: (id: string) => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category, onSelect }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="relative w-full h-[360px] perspective-1000 cursor-pointer group select-none"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => {
        setIsFlipped(!isFlipped);
        onSelect(category.id);
        const explorer = document.getElementById("menu-explorer");
        explorer?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      <div
        className={`relative w-full h-full duration-500 preserve-3d transition-transform ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* CARD FRONT LAYER */}
        <div className="absolute inset-0 backface-hidden rounded-3xl overflow-hidden shadow-xl border border-gold/15 bg-charcoal flex flex-col justify-end p-6">
          <div className="absolute inset-0">
            <img
              src={category.coverImage}
              alt={category.name}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-100 group-hover:scale-105 transition-transform duration-500 contrast-[1.05] saturate-[1.12] brightness-[1.03]"
            />
            {/* Real high contrast luxury vignette - no washed out look */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent" />
          </div>

          <div className="relative z-10 text-left">
            <span className="text-gold text-[10px] font-mono tracking-widest uppercase bg-gold/15 border border-gold/30 px-2 py-1 rounded-md">
              {category.priceRange}
            </span>
            <h3 className="font-serif text-xl font-bold text-cream mt-3 mb-1">
              {category.name}
            </h3>
            <p className="text-neutral-200 text-xs line-clamp-2 leading-relaxed">
              {category.description}
            </p>
          </div>
        </div>

        {/* CARD BACK LAYER */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-[#1E3F2A] border-2 border-gold/30 p-6 flex flex-col justify-between text-left shadow-2xl">
          <div>
            <div className="flex items-center justify-between border-b border-gold/15 pb-2 mb-3">
              <span className="font-serif font-bold text-gold text-sm tracking-wide">
                ⭐ Aroma Selection
              </span>
              <span className="text-cream/80 text-[10px] font-mono">
                {category.priceRange}
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {category.items.slice(0, 3).map((item) => (
                <div key={item.id} className="group/item">
                  <div className="flex justify-between items-start">
                    <h4 className="text-cream text-xs font-bold leading-none flex items-center gap-1.5">
                      {item.isPopular && <Flame className="w-3 h-3 text-gold fill-current" />}
                      {item.name}
                    </h4>
                    <span className="text-gold text-xs font-semibold shrink-0 ml-2">
                      ₹{item.price}
                    </span>
                  </div>
                  <p className="text-[10px] text-cream/70 line-clamp-1 mt-1">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-2 border-t border-cream/10 flex items-center justify-between text-[11px] font-mono font-bold text-gold group-hover:text-gold-light">
            <span>TAP TO FILTER ALL</span>
            <span>→</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Memoize search & category filter results to avoid unnecessary calculations on re-render
  const allFilteredItems = React.useMemo(() => {
    return MENU_CATEGORIES.flatMap(category => 
      category.items.map(item => ({ ...item, categoryId: category.id, categoryName: category.name }))
    ).filter(item => {
      const matchesCategory = selectedCategory === "all" || item.categoryId === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="menu" className="relative py-24 bg-cream overflow-hidden">
      {/* Background design elements */}
      <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-skyblue/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-gold/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold font-mono text-xs font-bold uppercase tracking-widest bg-gold/10 px-3.5 py-1.5 rounded-full border border-gold/20">
            Handcrafted Menu Highlights
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-forest mt-4 mb-3">
            Sip and Savor Excellence
          </h2>
          <p className="text-charcoal/70 text-sm md:text-base leading-relaxed">
            Experience food and drinks that combine local Rajasthan ingredients with international techniques.
            Average spent: <span className="text-gold font-semibold">₹200 – ₹1,400</span> per person.
          </p>
          <div className="h-1 w-24 bg-gold mx-auto mt-4 rounded-full" />
        </div>

        {/* 3D Category Flip Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {MENU_CATEGORIES.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onSelect={setSelectedCategory}
            />
          ))}
        </div>

        {/* INTERACTIVE DIGITAL MENU BOOK PANEL */}
        <div id="menu-explorer" className="w-full glass-panel rounded-[2.5rem] p-6 md:p-10 shadow-lg">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 mb-8 border-b border-forest/10 pb-6">
            
            {/* Search inputs */}
            <div className="relative flex-1 max-w-md">
              <span className="absolute inset-y-0 left-4 flex items-center text-forest/40">
                <Search className="w-5 h-5" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search premium latte, shakes, sweet mawa, fries..."
                className="w-full bg-white/60 dark:bg-neutral-800/20 border border-forest/15 rounded-full py-3.5 pl-12 pr-6 text-sm text-forest dark:text-cream placeholder:text-forest/40 dark:placeholder:text-cream/40 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
              />
            </div>

            {/* Quick Categories Filter Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-4 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all border ${
                  selectedCategory === "all"
                    ? 'bg-forest border-forest text-cream shadow-md'
                    : 'bg-white/50 border-forest/15 text-forest hover:bg-forest/10'
                }`}
              >
                All Cards
              </button>
              {MENU_CATEGORIES.map((category) => (
                <button
                   key={category.id}
                   onClick={() => setSelectedCategory(category.id)}
                   className={`px-4 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all border ${
                     selectedCategory === category.id
                       ? 'bg-forest border-forest text-cream shadow-md'
                       : 'bg-white/50 border-forest/15 text-forest hover:bg-forest/10'
                   }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

          </div>

          {/* Grid listing of active dishes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <AnimatePresence mode="popLayout">
              {allFilteredItems.length > 0 ? (
                allFilteredItems.map((item) => (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    key={`${item.categoryId}-${item.id}`}
                    id={`menu-item-${item.id}`}
                    className="group relative flex flex-col justify-between bg-white/95 dark:bg-neutral-800/95 p-5 rounded-2xl border border-forest/10 hover:border-gold/30 hover:shadow-md transition-all duration-300 animate-fadeIn"
                  >
                    {/* Upper Line Info */}
                    <div>
                      <div className="flex justify-between items-baseline gap-4">
                        <div className="flex items-center gap-2">
                          <h4 className="font-serif text-base font-bold text-forest group-hover:text-gold transition-colors">
                            {item.name}
                          </h4>
                          {item.isPopular && (
                            <span className="flex items-center gap-0.5 bg-gold/15 text-gold-light text-[9px] font-mono font-extrabold px-2 py-0.5 rounded-full uppercase border border-gold/20">
                              <Sparkles className="w-2.5 h-2.5 text-gold fill-current" />
                              <span>Signature</span>
                            </span>
                          )}
                        </div>

                        {/* Splitting dotted connector for vintage cafe look */}
                        <div className="hidden sm:block flex-grow border-b border-dotted border-forest/15 mx-2" />

                        <span className="text-forest font-mono font-bold text-sm bg-forest/5 px-2.5 py-1 rounded-lg border border-forest/10 shrink-0">
                          ₹{item.price}
                        </span>
                      </div>

                      {/* Description Text */}
                      <p className="text-charcoal/70 text-xs leading-relaxed mt-2 text-left">
                        {item.description}
                      </p>
                    </div>

                    {/* Meta info tags */}
                    <div className="flex items-center gap-3 mt-4 pt-3 border-t border-forest/5 text-[9px] font-mono uppercase tracking-widest text-forest-light">
                      <span className="flex items-center gap-1">
                        <CheckCircle className="w-3 h-3 text-gold" />
                        <span>{item.categoryName}</span>
                      </span>
                      <div className="w-1.5 h-1.5 rounded-full bg-gold/30" />
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-gold" />
                        <span>Freshly Prepared</span>
                      </span>
                    </div>

                  </motion.div>
                ))
              ) : (
                <div className="col-span-full py-16 text-center text-charcoal/50 text-sm font-medium">
                  🔍 We couldn't find any items matching your search. Try another query!
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
