import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ArrowLeft, ArrowRight, Quote, Heart, ShieldCheck } from 'lucide-react';
import { Review } from '../types';

export default function Ambiance() {
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);

  const galleryImages = [
    {
      src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
      title: 'Warm Sanctuary',
      desc: 'Lush greenery, hanging Edison lights, and quiet alcoves.',
    },
    {
      src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
      title: 'The Regal Salon',
      desc: 'Elegant marble and velvet furnishings fit for royalty.',
    },
    {
      src: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=800&q=80',
      title: 'Artisanal Chemistry',
      desc: 'Premium coffee blends and custom molecular infusions.',
    },
  ];

  const guestReviews: Review[] = [
    {
      id: 'rev-1',
      name: 'Ananya Deshmukh',
      rating: 5,
      comment: 'An absolute escape on 100 Feet Road! The Chicken Aglio Olio is perfectly silky and flavorful. Every detail in the restaurant, from the lighting to the service, feels truly royal.',
      date: 'June 2026',
    },
    {
      id: 'rev-2',
      name: 'Arthur Kensington',
      rating: 5,
      comment: 'Extremely Pinterest-worthy interior. The Quattro Formaggi pizza has an amazing wood-fired char and rich truffle flavor. The staff treated us like royalty.',
      date: 'May 2026',
    },
    {
      id: 'rev-3',
      name: 'Rohan Malhotra',
      rating: 4.5,
      comment: 'Outstanding fine dining spot in Indiranagar. Their Tiramisu is a masterpiece — made fresh daily and perfectly balanced. Easily a 4.4+ star rating.',
      date: 'July 2026',
    },
  ];

  const handlePrev = () => {
    setActiveReviewIndex(prev => (prev === 0 ? guestReviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveReviewIndex(prev => (prev === guestReviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="experience" className="relative py-24 sm:py-32 bg-stone-950 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-0 h-96 w-96 rounded-full bg-luxury-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 h-72 w-72 rounded-full bg-luxury-gold/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Wording & Reviews */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="font-serif text-sm tracking-[0.25em] font-medium text-luxury-gold uppercase block">
                The Experience
              </span>
              <h2 className="font-serif text-3xl font-light tracking-tight text-white sm:text-4xl md:text-5xl">
                Step Into <span className="font-semibold italic text-luxury-gold">Elegance</span>
              </h2>
              <div className="h-px w-24 bg-luxury-gold/50" />
            </div>

            <p className="font-sans text-base font-light leading-relaxed text-stone-300">
              With a cozy, pinterest-worthy interior and warm, attentive service, Anaia isn't just a cafe — it's an escape. 4.4★ rated by hundreds of guests who keep coming back.
            </p>

            {/* Score & Stars Badge */}
            <div className="flex flex-wrap items-center gap-6 p-4 rounded-xl border border-stone-900 bg-stone-900/30 backdrop-blur-sm max-w-md">
              <div className="flex items-center gap-1 text-luxury-gold">
                {[1, 2, 3, 4].map(star => (
                  <Star key={star} size={20} fill="currentColor" stroke="none" />
                ))}
                <div className="relative text-luxury-gold">
                  <Star size={20} fill="currentColor" className="opacity-40" stroke="none" />
                  <div className="absolute top-0 left-0 overflow-hidden w-[40%] text-luxury-gold">
                    <Star size={20} fill="currentColor" stroke="none" />
                  </div>
                </div>
              </div>
              <div>
                <p className="text-lg font-serif font-bold text-white leading-none">4.4 / 5 ★</p>
                <p className="text-xs text-stone-400 font-sans mt-1">Verified Google & Zomato Guest Rating</p>
              </div>
            </div>

            {/* Testimonial slider */}
            <div className="relative bg-stone-900/40 border border-stone-800/80 rounded-xl p-6 sm:p-8 space-y-4 max-w-xl">
              <Quote size={28} className="text-luxury-gold/20 absolute top-4 right-6 pointer-events-none" />
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeReviewIndex}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  <p className="text-sm font-light italic text-stone-300 leading-relaxed font-sans">
                    "{guestReviews[activeReviewIndex].comment}"
                  </p>
                  
                  <div className="flex justify-between items-center pt-2">
                    <div>
                      <p className="text-xs font-semibold text-white tracking-wide uppercase font-serif">
                        {guestReviews[activeReviewIndex].name}
                      </p>
                      <p className="text-[10px] text-stone-500 font-sans mt-0.5">
                        {guestReviews[activeReviewIndex].date}
                      </p>
                    </div>
                    
                    <div className="flex gap-0.5 text-luxury-gold">
                      {Array.from({ length: Math.floor(guestReviews[activeReviewIndex].rating) }).map((_, i) => (
                        <Star key={i} size={10} fill="currentColor" stroke="none" />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Controls */}
              <div className="flex justify-end gap-2 pt-2">
                <button
                  id="prev-testimonial-btn"
                  onClick={handlePrev}
                  className="rounded-lg p-2 border border-stone-800 hover:border-luxury-gold/40 text-stone-400 hover:text-luxury-gold transition-colors cursor-pointer"
                  aria-label="Previous review"
                >
                  <ArrowLeft size={14} />
                </button>
                <button
                  id="next-testimonial-btn"
                  onClick={handleNext}
                  className="rounded-lg p-2 border border-stone-800 hover:border-luxury-gold/40 text-stone-400 hover:text-luxury-gold transition-colors cursor-pointer"
                  aria-label="Next review"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Pinterest Bento Gallery Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            
            {/* Image 1: Main vertical card */}
            <div className="col-span-1 h-[340px] rounded-xl overflow-hidden relative group border border-stone-800">
              <img
                src={galleryImages[0].src}
                alt={galleryImages[0].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 flex flex-col justify-end">
                <h4 className="font-serif text-sm font-semibold text-white">{galleryImages[0].title}</h4>
                <p className="text-[10px] text-stone-400 mt-1 leading-snug">{galleryImages[0].desc}</p>
              </div>
            </div>

            <div className="col-span-1 flex flex-col gap-4">
              {/* Image 2 */}
              <div className="h-[162px] rounded-xl overflow-hidden relative group border border-stone-800">
                <img
                  src={galleryImages[1].src}
                  alt={galleryImages[1].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 flex flex-col justify-end">
                  <h4 className="font-serif text-sm font-semibold text-white">{galleryImages[1].title}</h4>
                  <p className="text-[10px] text-stone-400 mt-1 leading-snug">{galleryImages[1].desc}</p>
                </div>
              </div>

              {/* Image 3 */}
              <div className="h-[162px] rounded-xl overflow-hidden relative group border border-stone-800">
                <img
                  src={galleryImages[2].src}
                  alt={galleryImages[2].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 flex flex-col justify-end">
                  <h4 className="font-serif text-sm font-semibold text-white">{galleryImages[2].title}</h4>
                  <p className="text-[10px] text-stone-400 mt-1 leading-snug">{galleryImages[2].desc}</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
