import { MapPin, Clock, Phone, Sparkles, Navigation } from 'lucide-react';

interface ContactProps {
  onOpenBooking: () => void;
}

export default function Contact({ onOpenBooking }: ContactProps) {
  // Direct WhatsApp helper if they want to click directly without completing the form
  const handleQuickWhatsApp = () => {
    const text = encodeURIComponent("Hello Anaia Cafe! I would like to enquire about reserving a table for fine dining at your Indiranagar restaurant.");
    window.open(`https://wa.me/918038203820?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="visit" className="relative py-24 bg-stone-900 border-t border-stone-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Coordinates & Information */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="font-serif text-sm tracking-[0.25em] font-medium text-luxury-gold uppercase block">
                Location & Hours
              </span>
              <h2 className="font-serif text-3xl font-light tracking-tight text-white sm:text-4xl">
                Visit Us
              </h2>
              <div className="h-px w-16 bg-luxury-gold/50" />
            </div>

            {/* Practical details list */}
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-luxury-gold/20 bg-stone-950/80 text-luxury-gold mt-1">
                  <MapPin size={18} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-xs font-bold tracking-wider text-stone-400 uppercase">Address</h4>
                  <p className="font-sans text-stone-200 leading-relaxed text-sm">
                    656, 100 Feet Road, Indiranagar, Bengaluru 560038
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-luxury-gold/20 bg-stone-950/80 text-luxury-gold mt-1">
                  <Clock size={18} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-xs font-bold tracking-wider text-stone-400 uppercase">Hours</h4>
                  <p className="font-sans text-stone-200 leading-relaxed text-sm">
                    Open daily, 9:30 AM – 11:00 PM
                  </p>
                </div>
              </div>

              {/* Contact */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-luxury-gold/20 bg-stone-950/80 text-luxury-gold mt-1">
                  <Phone size={18} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-xs font-bold tracking-wider text-stone-400 uppercase">Enquiries</h4>
                  <p className="font-sans text-stone-200 leading-relaxed text-sm">
                    +91 80 3820 3820
                  </p>
                </div>
              </div>
            </div>

            {/* Elegant CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                id="footer-whatsapp-cta"
                onClick={onOpenBooking}
                className="cursor-pointer relative overflow-hidden flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-luxury-gold to-luxury-bronze px-6 py-3.5 text-sm font-semibold tracking-wide text-stone-950 hover:brightness-110 shadow-lg shadow-luxury-gold/10"
              >
                <Sparkles size={16} /> Book a Table on WhatsApp
              </button>
              
              <button
                id="footer-directions-cta"
                onClick={() => {
                  window.open("https://maps.google.com/?q=656,+100+Feet+Road,+Indiranagar,+Bengaluru+560038", "_blank");
                }}
                className="cursor-pointer flex items-center justify-center gap-2 rounded-lg border border-stone-800 bg-stone-950 px-6 py-3.5 text-sm font-medium text-stone-300 hover:border-luxury-gold hover:text-luxury-gold transition-all"
              >
                <Navigation size={14} /> Get Directions
              </button>
            </div>
          </div>

          {/* Right Column: Custom Stylized Vector Map representation */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden border border-stone-800 bg-stone-950 p-4 h-[350px] shadow-2xl flex flex-col justify-between">
              
              {/* Aesthetic Grid representation of Indiranagar high street */}
              <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
                {/* Simulated Street 1: 100 Feet road (Main vertical) */}
                <div className="absolute left-[35%] top-0 bottom-0 w-8 bg-stone-900 border-x border-stone-800/40 flex items-center justify-center">
                  <div className="h-full w-px border-l border-dashed border-stone-700/60" />
                </div>
                {/* Simulated Street 2: Horizontal main cross road */}
                <div className="absolute top-[40%] left-0 right-0 h-8 bg-stone-900 border-y border-stone-800/40 flex items-center justify-center">
                  <div className="w-full h-px border-t border-dashed border-stone-700/60" />
                </div>
                {/* Secondary cross alleys */}
                <div className="absolute left-[15%] top-0 bottom-0 w-3 bg-stone-900/30" />
                <div className="absolute left-[75%] top-0 bottom-0 w-4 bg-stone-900/30" />
                <div className="absolute top-[75%] left-0 right-0 h-4 bg-stone-900/30" />
                
                {/* Street Label Mockups */}
                <div className="absolute left-[39%] top-[10%] -rotate-90 origin-left text-[9px] uppercase tracking-widest text-stone-600 font-mono font-medium">
                  100 Feet Road
                </div>
                <div className="absolute left-[5%] top-[43%] text-[9px] uppercase tracking-widest text-stone-600 font-mono font-medium">
                  12th Main Road
                </div>
                <div className="absolute left-[52%] top-[60%] text-[8px] uppercase tracking-wider text-stone-700 font-mono">
                  Indiranagar Club
                </div>
                <div className="absolute left-[45%] top-[18%] text-[8px] uppercase tracking-wider text-stone-700 font-mono">
                  Metro Station ➔
                </div>
              </div>

              {/* Pulsing Marker Pins */}
              <div className="absolute left-[35%] top-[40%] -translate-x-[4px] -translate-y-[12px] z-10 flex flex-col items-center">
                {/* Pulsing ring */}
                <span className="absolute inline-flex h-10 w-10 -top-3.5 rounded-full bg-luxury-gold/20 animate-ping" />
                {/* Core pin */}
                <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-stone-950 border-2 border-luxury-gold p-1.5 shadow-lg shadow-luxury-gold/20">
                  <span className="h-2.5 w-2.5 rounded-full bg-luxury-gold" />
                </div>
                {/* Pin label */}
                <div className="mt-1.5 rounded bg-stone-900 border border-luxury-gold/30 px-2 py-1 text-[10px] font-bold text-white tracking-widest uppercase font-serif shadow-lg">
                  Anaia Cafe
                </div>
              </div>

              {/* Map UI overlays */}
              <div className="relative z-10 flex justify-between items-start pointer-events-none">
                <span className="rounded-lg bg-stone-900/80 border border-stone-800 px-2.5 py-1 text-[10px] text-stone-400 font-medium">
                  Indiranagar Blueprint
                </span>
                <span className="rounded-lg bg-stone-900/80 border border-stone-800 px-2.5 py-1 text-[10px] text-luxury-gold font-semibold flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live Navigation Active
                </span>
              </div>

              <div className="relative z-10 flex justify-end">
                <button
                  id="map-directions-overlay-btn"
                  onClick={() => {
                    window.open("https://maps.google.com/?q=656,+100+Feet+Road,+Indiranagar,+Bengaluru+560038", "_blank");
                  }}
                  className="rounded-lg bg-stone-900/95 hover:bg-stone-800 text-xs font-semibold text-stone-300 hover:text-luxury-gold border border-stone-800 p-2.5 shadow-lg flex items-center gap-1.5 cursor-pointer pointer-events-auto transition-colors"
                >
                  <Navigation size={12} className="text-luxury-gold" /> Open in Google Maps
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* Elegant Footer */}
        <div className="mt-20 pt-8 border-t border-stone-800/80 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="font-serif text-lg font-bold tracking-widest text-white">
              <span className="text-luxury-gold">A</span>NAIA
            </h3>
            <p className="text-xs text-stone-500 font-sans">
              Where Every Meal Feels Regal • European & Indian Fine Dining.
            </p>
          </div>

          <div className="flex gap-6 text-xs text-stone-400">
            <a href="#story" className="hover:text-luxury-gold transition-colors font-sans">Our Story</a>
            <a href="#menu" className="hover:text-luxury-gold transition-colors font-sans">Menu</a>
            <a href="#experience" className="hover:text-luxury-gold transition-colors font-sans">Experience</a>
            <a href="#visit" className="hover:text-luxury-gold transition-colors font-sans">Visit Us</a>
          </div>

          <div className="text-center md:text-right">
            <p className="text-[10px] text-stone-600 font-sans tracking-wide">
              &copy; {new Date().getFullYear()} Anaia Cafe. All Rights Reserved.
            </p>
            <p className="text-[9px] text-stone-700 font-mono mt-0.5">
              656, 100 Feet Road, Indiranagar, Bengaluru
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
