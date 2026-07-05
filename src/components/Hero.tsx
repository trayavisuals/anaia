import { motion } from 'motion/react';
import { ArrowDown, Crown } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section id="hero" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-stone-950">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-stone-950 z-10" />
        <img
          src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=80"
          alt="Anaia Cafe Fine Dining Ambiance"
          className="h-full w-full object-cover object-center brightness-[0.4] scale-105"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Decorative Gold Elements */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-stone-950 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-stone-950 to-transparent pointer-events-none z-10" />

      {/* Hero Content */}
      <div className="relative z-20 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8 mt-16">
        
        {/* Royal Crest Crest */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="mb-6 flex justify-center"
        >
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-luxury-gold/40 bg-stone-900/60 p-2 shadow-lg shadow-luxury-gold/5 backdrop-blur-sm">
            <div className="absolute inset-1 rounded-full border border-luxury-gold/10" />
            <Crown className="h-6 w-6 text-luxury-gold animate-pulse" />
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
          className="font-serif text-4xl font-extralight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Anaia — Where Every <br className="hidden sm:block" />
          <span className="font-medium italic tracking-wide text-luxury-gold">Meal Feels Regal</span>
        </motion.h1>

        {/* Gold Accent Line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '120px' }}
          transition={{ duration: 1.5, delay: 0.6, ease: 'easeInOut' }}
          className="mx-auto my-6 h-px bg-gradient-to-r from-transparent via-luxury-gold to-transparent"
        />

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.7 }}
          className="mx-auto max-w-2xl font-sans text-base font-light tracking-wide text-stone-300 sm:text-lg md:text-xl"
        >
          European & Indian fine dining in the heart of Indiranagar
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            id="hero-reserve-cta"
            onClick={onOpenBooking}
            className="w-full sm:w-auto relative cursor-pointer overflow-hidden rounded-lg bg-gradient-to-r from-luxury-gold to-luxury-bronze px-8 py-4 text-base font-semibold tracking-wider text-stone-950 transition-all duration-300 hover:brightness-110 active:scale-[0.98] shadow-lg shadow-luxury-gold/15"
          >
            Reserve Your Table
          </button>
          
          <a
            id="hero-explore-cta"
            href="#menu"
            className="w-full sm:w-auto text-center rounded-lg border border-stone-700 bg-stone-900/40 px-8 py-4 text-base font-medium tracking-wide text-stone-200 transition-all duration-300 hover:border-luxury-gold hover:text-luxury-gold"
          >
            Explore Menu
          </a>
        </motion.div>
      </div>

      {/* Downward indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="text-[10px] tracking-[0.3em] font-light text-stone-500 uppercase">Discover More</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ArrowDown size={14} className="text-luxury-gold/70" />
        </motion.div>
      </div>
    </section>
  );
}
