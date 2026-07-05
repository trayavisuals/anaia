import { motion } from 'motion/react';
import { Sparkles, Compass, Flame } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: <Sparkles size={18} className="text-luxury-gold" />,
      title: 'Royal Provenance',
      desc: 'Flavours curated by culinary masters, drawing lineage from heritage recipes.',
    },
    {
      icon: <Compass size={18} className="text-luxury-gold" />,
      title: 'Eurasian Symphony',
      desc: 'Seamless pairing of classic European techniques with authentic Indian warmth.',
    },
    {
      icon: <Flame size={18} className="text-luxury-gold" />,
      title: 'Wood-Fired Mastery',
      desc: 'Traditional wood-fired ovens producing bubbles, char, and exceptional depth.',
    },
  ];

  return (
    <section id="story" className="relative py-24 sm:py-32 bg-stone-950 overflow-hidden">
      {/* Background radial soft gold glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 h-96 w-96 rounded-full bg-luxury-gold/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20 items-center">
          
          {/* Visual Presentation Column */}
          <div className="lg:col-span-5 relative group order-last lg:order-first">
            {/* Elegant outer border */}
            <div className="absolute -inset-4 rounded-2xl border border-luxury-gold/10 pointer-events-none group-hover:border-luxury-gold/20 transition-colors duration-500" />
            
            {/* Floating gold element */}
            <div className="absolute -top-3 -right-3 h-10 w-10 border-t-2 border-r-2 border-luxury-gold/30 rounded-tr-lg" />
            <div className="absolute -bottom-3 -left-3 h-10 w-10 border-b-2 border-l-2 border-luxury-gold/30 rounded-bl-lg" />

            <div className="overflow-hidden rounded-xl border border-stone-800 bg-stone-900 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=800&q=80"
                alt="A Chef crafting fine dining dishes fit for royalty"
                className="w-full object-cover aspect-[4/5] object-center transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay card */}
              <div className="absolute bottom-6 right-6 bg-stone-950/90 border border-luxury-gold/20 backdrop-blur-md rounded-lg p-4 max-w-xs shadow-lg">
                <p className="text-xs font-serif italic text-luxury-gold">"Gastronomy is the art of using food to create happiness."</p>
                <div className="h-px bg-luxury-gold/20 my-2" />
                <p className="text-[10px] font-sans uppercase tracking-widest text-stone-400">Head Chef, Anaia Bengaluru</p>
              </div>
            </div>
          </div>

          {/* Text & Story Details Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="font-serif text-sm tracking-[0.25em] font-medium text-luxury-gold uppercase block">
                Our Story
              </span>
              <h2 className="font-serif text-3xl font-light tracking-tight text-white sm:text-4xl md:text-5xl">
                A Cafe <span className="font-semibold italic text-luxury-gold">Fit for Royalty</span>
              </h2>
              <div className="h-px w-24 bg-luxury-gold/50" />
            </div>

            <p className="font-sans text-base font-light leading-relaxed text-stone-300">
              Tucked away on 100 Feet Road, Anaia brings together the elegance of European fine dining with the warmth of Indian hospitality. Every dish is crafted with the same care once reserved for royal kitchens — rich flavours, refined plating, unforgettable moments.
            </p>

            <div className="h-px bg-stone-900" />

            {/* Sub-highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {highlights.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-luxury-gold/20 bg-stone-900/50">
                      {item.icon}
                    </div>
                    <h4 className="font-serif text-sm font-semibold text-stone-100 tracking-wider uppercase">{item.title}</h4>
                  </div>
                  <p className="text-xs text-stone-400 leading-relaxed pl-10">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
