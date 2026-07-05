import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Ambiance from './components/Ambiance';
import Contact from './components/Contact';
import BookingModal from './components/BookingModal';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleOpenBooking = () => {
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-stone-950 font-sans text-stone-100 overflow-x-hidden">
      {/* Premium background grid lines */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1c1917_1px,transparent_1px),linear-gradient(to_bottom,#1c1917_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.15] pointer-events-none z-0" />
      
      {/* Decorative royal vertical scroll progress or gold ribbon edge */}
      <div className="fixed left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-luxury-gold/15 to-transparent z-30 hidden lg:block" />
      <div className="fixed right-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-luxury-gold/15 to-transparent z-30 hidden lg:block" />

      {/* Luxury Navigation Header */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Sections */}
      <main className="relative z-10">
        <Hero onOpenBooking={handleOpenBooking} />
        <About />
        <Menu />
        <Ambiance />
        <Contact onOpenBooking={handleOpenBooking} />
      </main>

      {/* Booking Form Overlay Modal */}
      <BookingModal isOpen={isBookingOpen} onClose={handleCloseBooking} />
    </div>
  );
}
