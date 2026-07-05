import { useState, useEffect } from 'react';
import { Clock, Menu, X, Calendar, Sparkles, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenBooking: () => void;
}

interface StoredBooking {
  name: string;
  date: string;
  time: string;
  guests: number;
  specialRequests: string;
  code: string;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpenStatus, setIsOpenStatus] = useState({ open: true, text: 'Open Now' });
  const [activeBookings, setActiveBookings] = useState<StoredBooking[]>([]);
  const [showMyBookings, setShowMyBookings] = useState(false);

  // Check scroll position to change background opacity
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate if the cafe is currently open in IST (UTC + 5:30)
  useEffect(() => {
    const calculateOpenStatus = () => {
      const now = new Date();
      // Calculate IST by offsetting user timezone to UTC, then adding 5.5 hours
      const utcTime = now.getTime() + now.getTimezoneOffset() * 60000;
      const istDate = new Date(utcTime + 3600000 * 5.5);
      
      const hours = istDate.getHours();
      const minutes = istDate.getMinutes();
      const totalMinutes = hours * 60 + minutes;
      
      const openMinutes = 9 * 60 + 30; // 9:30 AM
      const closeMinutes = 23 * 60;   // 11:00 PM

      if (totalMinutes >= openMinutes && totalMinutes < closeMinutes) {
        setIsOpenStatus({ open: true, text: 'Open Now • Closes at 11:00 PM' });
      } else {
        // Calculate hours remaining until 9:30 AM
        let diffText = 'Opening at 9:30 AM';
        if (hours < 9 || (hours === 9 && minutes < 30)) {
          diffText = 'Opening at 9:30 AM Today';
        } else {
          diffText = 'Opening at 9:30 AM Tomorrow';
        }
        setIsOpenStatus({ open: false, text: `Closed • ${diffText}` });
      }
    };

    calculateOpenStatus();
    const interval = setInterval(calculateOpenStatus, 60000); // refresh every minute
    return () => clearInterval(interval);
  }, []);

  // Check and load active bookings from localStorage
  const loadBookings = () => {
    const raw = localStorage.getItem('anaia_bookings');
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        setActiveBookings(parsed);
      } catch (e) {
        console.error(e);
      }
    }
  };

  useEffect(() => {
    loadBookings();
    
    // Listen to localStorage changes or custom event
    const handleStorageChange = () => loadBookings();
    window.addEventListener('storage', handleStorageChange);
    
    // Custom trigger for bookings update
    const interval = setInterval(loadBookings, 2000);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const menuItems = [
    { label: 'Our Story', href: '#story' },
    { label: 'Signature Menu', href: '#menu' },
    { label: 'The Experience', href: '#experience' },
    { label: 'Visit Us', href: '#visit' },
  ];

  return (
    <header
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'bg-stone-950/90 border-b border-luxury-gold/10 backdrop-blur-md py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Dynamic Status Badge */}
          <div className="flex items-center gap-4">
            <a href="#" className="font-serif text-2xl font-semibold tracking-widest text-stone-100 flex items-center gap-1">
              <span className="text-luxury-gold">A</span>NAIA
            </a>
            
            {/* Open / Closed Live Badge */}
            <div className="hidden md:flex items-center gap-1.5 rounded-full border border-stone-800 bg-stone-900/60 px-3 py-1 text-xs font-medium">
              <span className={`h-1.5 w-1.5 rounded-full ${isOpenStatus.open ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
              <span className="text-stone-300 font-sans">{isOpenStatus.text}</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-8">
            {menuItems.map(item => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium tracking-wide text-stone-300 hover:text-luxury-gold transition-colors duration-200 font-sans"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions: Active Reservations + CTA */}
          <div className="hidden sm:flex items-center gap-4">
            {/* View my bookings button (if any exist) */}
            {activeBookings.length > 0 && (
              <div className="relative">
                <button
                  id="view-my-bookings-btn"
                  onClick={() => setShowMyBookings(!showMyBookings)}
                  className="flex items-center gap-1.5 rounded-lg border border-luxury-gold/20 hover:border-luxury-gold/50 bg-stone-900/40 px-3.5 py-1.5 text-xs font-medium text-luxury-gold transition-all duration-200 cursor-pointer"
                >
                  <Calendar size={13} />
                  My Booking ({activeBookings.length})
                </button>

                {/* Dropdown bookings */}
                <AnimatePresence>
                  {showMyBookings && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setShowMyBookings(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-2 z-20 w-80 rounded-xl border border-luxury-gold/20 bg-stone-900 p-4 shadow-xl"
                      >
                        <h4 className="font-serif text-sm font-semibold text-stone-200 mb-3 flex items-center justify-between">
                          <span>Upcoming Reservations</span>
                          <span className="text-[10px] font-sans font-normal uppercase text-luxury-gold tracking-wider">Confirmed</span>
                        </h4>
                        <div className="max-h-60 overflow-y-auto space-y-3 pr-1">
                          {activeBookings.map((bk, idx) => (
                            <div key={idx} className="rounded-lg border border-stone-800 bg-stone-950 p-3 text-xs space-y-1">
                              <div className="flex justify-between font-medium text-stone-200">
                                <span>{bk.name}</span>
                                <span className="font-mono text-luxury-gold font-semibold">{bk.code}</span>
                              </div>
                              <div className="text-stone-400 flex justify-between">
                                <span>Guests: {bk.guests}</span>
                                <span>{bk.date} • {bk.time}</span>
                              </div>
                              {bk.specialRequests !== 'None' && (
                                <div className="text-luxury-gold/80 italic text-[11px] flex items-center gap-1">
                                  <Sparkles size={10} /> {bk.specialRequests}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                        <button
                          id="clear-bookings-btn"
                          onClick={() => {
                            localStorage.removeItem('anaia_bookings');
                            setActiveBookings([]);
                            setShowMyBookings(false);
                          }}
                          className="mt-3 w-full text-center text-[10px] uppercase tracking-wider text-stone-500 hover:text-stone-300 transition-colors py-1 cursor-pointer"
                        >
                          Clear All History
                        </button>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            )}

            <button
              id="reserve-table-nav"
              onClick={onOpenBooking}
              className="relative overflow-hidden cursor-pointer rounded-lg bg-gradient-to-r from-luxury-gold to-luxury-bronze px-5 py-2 text-sm font-semibold tracking-wide text-stone-950 hover:brightness-110 active:scale-[0.98] transition-all shadow-md shadow-luxury-gold/5"
            >
              Reserve Table
            </button>
          </div>

          {/* Mobile hamburger button */}
          <button
            id="mobile-nav-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-stone-400 hover:text-luxury-gold hover:bg-stone-900/50 lg:hidden transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden border-b border-luxury-gold/10 bg-stone-950"
          >
            <div className="space-y-1 px-4 pt-2 pb-6 flex flex-col">
              {/* Status indicator on mobile */}
              <div className="flex items-center gap-1.5 rounded-lg border border-stone-800 bg-stone-900/60 px-3 py-2 text-xs font-medium mb-4 self-start">
                <span className={`h-1.5 w-1.5 rounded-full ${isOpenStatus.open ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                <span className="text-stone-300 font-sans">{isOpenStatus.text}</span>
              </div>

              {menuItems.map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-stone-300 hover:bg-stone-900 hover:text-luxury-gold transition-colors font-sans"
                >
                  {item.label}
                </a>
              ))}
              
              <div className="pt-4 flex flex-col gap-3">
                {/* Bookings shortcut in mobile drawer */}
                {activeBookings.length > 0 && (
                  <div className="rounded-lg border border-luxury-gold/20 bg-stone-900/40 p-3">
                    <p className="text-xs font-serif text-luxury-gold tracking-widest uppercase mb-2">My Bookings ({activeBookings.length})</p>
                    <div className="max-h-24 overflow-y-auto space-y-2">
                      {activeBookings.map((bk, i) => (
                        <div key={i} className="text-xs text-stone-400 flex justify-between">
                          <span>{bk.name} ({bk.guests}p)</span>
                          <span className="font-mono text-stone-200">{bk.date} @ {bk.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  id="mobile-drawer-booking-btn"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full text-center rounded-lg bg-gradient-to-r from-luxury-gold to-luxury-bronze py-3 text-base font-semibold text-stone-950 hover:brightness-110 cursor-pointer"
                >
                  Reserve Table
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
