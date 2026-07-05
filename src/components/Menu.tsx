import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ShoppingBag, Eye, X, Check, Award, Flame } from 'lucide-react';
import { MenuItem } from '../types';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'pasta' | 'pizza' | 'dessert' | 'steak'>('all');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isPreferenceSaved, setIsPreferenceSaved] = useState(false);

  const menuItems: MenuItem[] = [
    {
      id: 'item-pasta',
      name: 'Chicken Aglio Olio',
      description: 'Silky pasta, garlic, olive oil, hand-torn basil, shaved aged parmesan, and tender grilled herb chicken breast.',
      price: '₹595',
      image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=800&q=80',
      tag: 'Chef\'s Masterpiece',
      category: 'pasta',
    },
    {
      id: 'item-pizza',
      name: 'Quattro Formaggi Pizza',
      description: 'Four rich cheeses (mozzarella, gorgonzola, parmesan, goat cheese), melted on a handcrafted, slow-fermented wood-fired crust.',
      price: '₹675',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
      tag: 'Wood-Fired Signature',
      category: 'pizza',
    },
    {
      id: 'item-tiramisu',
      name: 'Tiramisu',
      description: 'A house favourite, made fresh daily with organic single-origin espresso, velvet mascarpone cream, and Kahlua infusion.',
      price: '₹425',
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
      tag: 'Legendary Dessert',
      category: 'dessert',
    },
    {
      id: 'item-steak',
      name: 'Loaded Protein Steak',
      description: 'Premium beef cuts grilled to perfection, loaded with high-protein elements, roasted garlic mashed potatoes, and a rich rosemary jus reduction.',
      price: '₹795',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
      tag: 'High Protein / Prime Cut',
      category: 'steak',
    },
  ];

  const categories = [
    { id: 'all', label: 'All Delights' },
    { id: 'pasta', label: 'Pastas' },
    { id: 'pizza', label: 'Wood-Fired Pizza' },
    { id: 'steak', label: 'Prime Steak' },
    { id: 'dessert', label: 'Desserts' },
  ];

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const handleSavePreference = (itemName: string) => {
    setIsPreferenceSaved(true);
    // Add to user preferences in session state or storage
    const existingPrefs = JSON.parse(localStorage.getItem('anaia_diet_prefs') || '[]');
    if (!existingPrefs.includes(itemName)) {
      localStorage.setItem('anaia_diet_prefs', JSON.stringify([...existingPrefs, itemName]));
    }
    setTimeout(() => {
      setIsPreferenceSaved(false);
      setSelectedItem(null);
    }, 1500);
  };

  // Additional detail notes for modal
  const itemDetails: Record<string, { pairing: string, source: string, preparation: string }> = {
    'item-pasta': {
      pairing: 'Crisp Italian Pinot Grigio or dry white wine.',
      source: 'Durum semolina imported from Puglia; herbs harvested fresh from local organic nurseries.',
      preparation: 'Pasta tossed à la minute with high-polyphenol cold-pressed olive oil, toasted garlic chips, and house herbs.',
    },
    'item-pizza': {
      pairing: 'Medium-bodied Chianti Classico.',
      source: 'Tipo 00 flour from Naples, Mozzarella di Bufala sourced within 48 hours of production.',
      preparation: 'Artisanal dough fermented for 72 hours, hand-stretched, baked in our custom 450°C wood-fired oven.',
    },
    'item-tiramisu': {
      pairing: 'Single-origin espresso or digestif dessert liqueurs.',
      source: 'Authentic Italian mascarpone cheese, premium organic Arabica beans roasted in Chikmagalur.',
      preparation: 'Ladyfingers soaked in our espresso blend and rum, layered with whipped yolk and mascarpone.',
    },
    'item-steak': {
      pairing: 'Bold Cabernet Sauvignon or Syrah.',
      source: 'A-grade pasture-raised prime cut steak, grass-finished for maximum flavor and protein profiles.',
      preparation: 'Seared on an ultra-hot cast iron broiler with compound garlic-herb butter and roasted under aromatic wood smoke.',
    },
  };

  return (
    <section id="menu" className="relative py-24 sm:py-32 bg-stone-900/60 border-y border-stone-800">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-luxury-gold/5 blur-[120px]" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="font-serif text-sm tracking-[0.25em] font-medium text-luxury-gold uppercase block">
            Signature Delights
          </span>
          <h2 className="font-serif text-3xl font-light tracking-tight text-white sm:text-4xl md:text-5xl">
            Crafted for the <span className="font-semibold italic text-luxury-gold">Discerning Palate</span>
          </h2>
          <div className="mx-auto h-px w-24 bg-luxury-gold/50" />
        </div>

        {/* Category Toggles */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer border ${
                activeCategory === cat.id
                  ? 'bg-luxury-gold text-stone-950 border-luxury-gold shadow-lg shadow-luxury-gold/10'
                  : 'bg-stone-900/40 text-stone-300 border-stone-800 hover:border-luxury-gold/30 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredItems.map(item => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group relative cursor-pointer overflow-hidden rounded-xl border border-stone-800 bg-stone-950 p-4 transition-all duration-300 hover:border-luxury-gold/30 hover:shadow-xl hover:shadow-luxury-gold/[0.02]"
              >
                <div className="flex flex-col sm:flex-row gap-5 items-center">
                  
                  {/* Image container */}
                  <div className="relative w-full sm:w-36 h-36 rounded-lg overflow-hidden shrink-0 border border-stone-900">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Hover eye icon overlay */}
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Eye size={18} className="text-luxury-gold" />
                    </div>
                  </div>

                  {/* Text details */}
                  <div className="flex-1 space-y-2.5 text-center sm:text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h3 className="font-serif text-lg font-semibold text-stone-100 group-hover:text-luxury-gold transition-colors flex items-center justify-center sm:justify-start gap-2">
                        {item.name}
                        {item.category === 'steak' && <Flame size={14} className="text-amber-500" />}
                      </h3>
                      <span className="font-serif text-lg font-medium text-luxury-gold">{item.price}</span>
                    </div>

                    <p className="text-xs text-stone-400 font-sans leading-relaxed line-clamp-2">
                      {item.description}
                    </p>

                    <div className="flex items-center justify-center sm:justify-start gap-2 pt-1 flex-wrap">
                      {item.tag && (
                        <span className="inline-flex items-center gap-1 rounded bg-luxury-gold/5 border border-luxury-gold/10 px-2 py-0.5 text-[10px] font-medium text-luxury-gold uppercase tracking-wider">
                          <Sparkles size={8} /> {item.tag}
                        </span>
                      )}
                      
                      {/* Veg / Non-Veg Indicator */}
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-stone-800 text-[10px] uppercase tracking-wider text-stone-500">
                        <span className={`h-1.5 w-1.5 rounded-full ${item.id === 'item-pizza' || item.id === 'item-tiramisu' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                        {item.id === 'item-pizza' || item.id === 'item-tiramisu' ? 'Vegetarian' : 'Non-Vegetarian'}
                      </span>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Call to action disclaimer */}
        <div className="text-center mt-12">
          <p className="text-xs text-stone-500 font-sans italic">
            * All dishes are prepared individually to order using organically sourced herbs, high-protein elements, and imported European ingredients.
          </p>
        </div>

        {/* Item Detail Modal */}
        <AnimatePresence>
          {selectedItem && (
            <div id="menu-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedItem(null)}
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-luxury-gold/20 bg-stone-900 shadow-2xl z-10"
              >
                <div className="h-1.5 w-full bg-gradient-to-r from-luxury-gold via-yellow-200 to-luxury-gold" />
                
                <button
                  id="close-menu-modal"
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 text-stone-400 hover:text-luxury-gold transition-colors z-10"
                >
                  <X size={20} />
                </button>

                <div className="overflow-hidden h-48 sm:h-56 relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-black/30 z-10" />
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.name}
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-4 left-6 z-20">
                    {selectedItem.tag && (
                      <span className="inline-block rounded bg-luxury-gold px-2 py-0.5 text-[9px] font-bold text-stone-950 uppercase tracking-widest mb-1 shadow">
                        {selectedItem.tag}
                      </span>
                    )}
                    <h3 className="font-serif text-2xl font-semibold text-white drop-shadow">
                      {selectedItem.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6 space-y-5 text-sm">
                  {/* Description */}
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-luxury-gold">The Dish</p>
                    <p className="text-stone-300 leading-relaxed font-sans">{selectedItem.description}</p>
                  </div>

                  {/* Sourcing & Chef Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-stone-800">
                    <div className="space-y-1">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-stone-500">Royal Sourcing</p>
                      <p className="text-xs text-stone-300 leading-normal">{itemDetails[selectedItem.id]?.source}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-stone-500">Fine Preparation</p>
                      <p className="text-xs text-stone-300 leading-normal">{itemDetails[selectedItem.id]?.preparation}</p>
                    </div>
                  </div>

                  {/* Pairing recommendation */}
                  <div className="rounded-lg bg-stone-950 p-3.5 border border-stone-800 flex items-start gap-2">
                    <Award size={16} className="text-luxury-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-luxury-gold">Sommelier Pairing recommendation</p>
                      <p className="text-xs text-stone-300 mt-0.5">{itemDetails[selectedItem.id]?.pairing}</p>
                    </div>
                  </div>

                  {/* Price & Add to Preference Button */}
                  <div className="flex items-center justify-between pt-3 border-t border-stone-800">
                    <div className="space-y-0.5">
                      <p className="text-[10px] text-stone-500 uppercase tracking-wider">Premium Dining Value</p>
                      <p className="font-serif text-2xl font-medium text-luxury-gold">{selectedItem.price}</p>
                    </div>
                    
                    <button
                      id="save-menu-preference-btn"
                      onClick={() => handleSavePreference(selectedItem.name)}
                      className={`cursor-pointer inline-flex items-center gap-2 rounded-lg py-2.5 px-5 text-xs font-semibold tracking-wide transition-all ${
                        isPreferenceSaved
                          ? 'bg-emerald-500 text-white'
                          : 'bg-gradient-to-r from-luxury-gold to-luxury-bronze text-stone-950 hover:brightness-110'
                      }`}
                    >
                      {isPreferenceSaved ? (
                        <>
                          <Check size={14} /> Added to Preference
                        </>
                      ) : (
                        <>
                          Add to Booking Preference
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
