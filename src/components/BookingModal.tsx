import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Users, Sparkles, CheckCircle, ArrowRight } from 'lucide-react';
import { Reservation } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [formData, setFormData] = useState<Reservation>({
    name: '',
    phone: '',
    date: '',
    time: '19:30',
    guests: 2,
    specialRequests: 'None',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Reservation, string>>>({});
  const [bookingCode, setBookingCode] = useState('');

  // Reset state on close
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setStep(1);
        setFormData({
          name: '',
          phone: '',
          date: '',
          time: '19:30',
          guests: 2,
          specialRequests: 'None',
        });
        setErrors({});
      }, 300);
    } else {
      // Set default date to today or tomorrow
      const today = new Date();
      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, '0');
      const day = String(today.getDate()).padStart(2, '0');
      setFormData(prev => ({ ...prev, date: `${year}-${month}-${day}` }));
    }
  }, [isOpen]);

  const validate = () => {
    const tempErrors: Partial<Record<keyof Reservation, string>> = {};
    if (!formData.name.trim()) tempErrors.name = 'Please provide your name for the reservation.';
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Please provide a contact number.';
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(formData.phone.trim())) {
      tempErrors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.date) tempErrors.date = 'Please select a date.';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Generate a luxury booking confirmation code
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setBookingCode(`ANA-${randomNum}`);
    
    // Save to localStorage so user can see their active bookings
    const existingBookingsRaw = localStorage.getItem('anaia_bookings');
    const existingBookings = existingBookingsRaw ? JSON.parse(existingBookingsRaw) : [];
    localStorage.setItem('anaia_bookings', JSON.stringify([{ ...formData, code: `ANA-${randomNum}` }, ...existingBookings]));

    setStep(2);
  };

  const handleWhatsAppRedirect = () => {
    const message = `Hello Anaia Cafe! I would like to request a regal table booking:

👑 Name: ${formData.name}
📱 Contact: ${formData.phone}
📅 Date: ${formData.date}
⏰ Time: ${formData.time}
👥 Guests: ${formData.guests} people
✨ Special Experience: ${formData.specialRequests}
🎟️ Reference Code: ${bookingCode}

Please confirm my reservation. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    // WhatsApp link (using placeholder or dummy business number, Bengaluru format)
    const whatsappUrl = `https://wa.me/918038203820?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const specialOptions = [
    'None',
    'Private Canopy Seating (Outdoor)',
    'Royal Window View (Indiranagar Boulevard)',
    'Anniversary Arrangement (Roses & Candlelight)',
    'Birthday Celebration Setup (Champagne & Dessert)',
    'Gourmet Tasting Experience (Chef\'s Table)',
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="booking-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-luxury-gold/20 bg-stone-900 shadow-2xl shadow-luxury-gold/5"
          >
            {/* Elegant Header Accent */}
            <div className="h-1.5 w-full bg-gradient-to-r from-luxury-gold via-yellow-200 to-luxury-gold" />

            {/* Close Button */}
            <button
              id="close-booking-modal"
              onClick={onClose}
              className="absolute top-4 right-4 text-stone-400 transition-colors hover:text-luxury-gold"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {step === 1 ? (
              <div className="p-6 sm:p-8">
                {/* Title */}
                <div className="mb-6 text-center">
                  <span className="font-serif text-xs tracking-widest text-luxury-gold uppercase block mb-1">
                    Fine Dining Reservation
                  </span>
                  <h3 className="font-serif text-2xl font-medium tracking-tight text-stone-100 sm:text-3xl">
                    Secure Your Experience
                  </h3>
                  <div className="mx-auto mt-2 h-px w-16 bg-luxury-gold/40" />
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-medium tracking-wider text-stone-300 uppercase mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="booking-name-input"
                      type="text"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your Regal Name"
                      className={`w-full rounded-lg border bg-stone-950 px-4 py-2.5 font-sans text-sm text-stone-100 outline-none transition-all placeholder:text-stone-600 ${
                        errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-stone-800 focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold/30'
                      }`}
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-medium tracking-wider text-stone-300 uppercase mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="booking-phone-input"
                      type="tel"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. +91 98765 43210"
                      className={`w-full rounded-lg border bg-stone-950 px-4 py-2.5 font-sans text-sm text-stone-100 outline-none transition-all placeholder:text-stone-600 ${
                        errors.phone ? 'border-red-500/50 focus:border-red-500' : 'border-stone-800 focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold/30'
                      }`}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium tracking-wider text-stone-300 uppercase mb-1.5 flex items-center gap-1.5">
                        <Calendar size={12} className="text-luxury-gold" /> Date
                      </label>
                      <input
                        id="booking-date-input"
                        type="date"
                        value={formData.date}
                        onChange={e => setFormData({ ...formData, date: e.target.value })}
                        className={`w-full rounded-lg border bg-stone-950 px-4 py-2.5 font-sans text-sm text-stone-100 outline-none transition-all ${
                          errors.date ? 'border-red-500/50 focus:border-red-500' : 'border-stone-800 focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold/30'
                        }`}
                      />
                      {errors.date && <p className="mt-1 text-xs text-red-400">{errors.date}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-medium tracking-wider text-stone-300 uppercase mb-1.5 flex items-center gap-1.5">
                        <Clock size={12} className="text-luxury-gold" /> Time
                      </label>
                      <select
                        id="booking-time-select"
                        value={formData.time}
                        onChange={e => setFormData({ ...formData, time: e.target.value })}
                        className="w-full rounded-lg border border-stone-800 bg-stone-950 px-4 py-2.5 font-sans text-sm text-stone-100 outline-none transition-all focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold/30"
                      >
                        {Array.from({ length: 28 }, (_, i) => {
                          const hour = Math.floor(i / 2) + 9;
                          const min = i % 2 === 0 ? '00' : '30';
                          if (hour === 9 && min === '00') return null; // opens at 9:30
                          const ampm = hour >= 12 ? 'PM' : 'AM';
                          const displayHour = hour > 12 ? hour - 12 : hour;
                          const val = `${String(hour).padStart(2, '0')}:${min}`;
                          return (
                            <option key={val} value={val} className="bg-stone-900">
                              {displayHour}:{min} {ampm}
                            </option>
                          );
                        })}
                      </select>
                    </div>
                  </div>

                  {/* Guests */}
                  <div>
                    <label className="block text-xs font-medium tracking-wider text-stone-300 uppercase mb-1.5 flex items-center gap-1.5">
                      <Users size={12} className="text-luxury-gold" /> Table Size
                    </label>
                    <div className="grid grid-cols-6 gap-2">
                      {[1, 2, 4, 6, 8, 10].map(num => (
                        <button
                          key={num}
                          type="button"
                          id={`guests-btn-${num}`}
                          onClick={() => setFormData({ ...formData, guests: num })}
                          className={`rounded-lg py-2 text-center text-xs font-medium transition-all duration-200 border ${
                            formData.guests === num
                              ? 'bg-luxury-gold text-stone-950 border-luxury-gold font-semibold shadow-lg shadow-luxury-gold/10'
                              : 'bg-stone-950 text-stone-300 border-stone-800 hover:border-luxury-gold/50'
                          }`}
                        >
                          {num === 10 ? '10+' : `${num}`}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Experience Special request */}
                  <div>
                    <label className="block text-xs font-medium tracking-wider text-stone-300 uppercase mb-1.5 flex items-center gap-1.5">
                      <Sparkles size={12} className="text-luxury-gold animate-pulse" /> Royal Touches (Optional)
                    </label>
                    <select
                      id="booking-requests-select"
                      value={formData.specialRequests}
                      onChange={e => setFormData({ ...formData, specialRequests: e.target.value })}
                      className="w-full rounded-lg border border-stone-800 bg-stone-950 px-4 py-2.5 font-sans text-sm text-stone-100 outline-none transition-all focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold/30"
                    >
                      {specialOptions.map(opt => (
                        <option key={opt} value={opt} className="bg-stone-900">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Submit Button */}
                  <button
                    id="submit-booking-form"
                    type="submit"
                    className="w-full relative overflow-hidden group cursor-pointer mt-4 rounded-lg bg-gradient-to-r from-luxury-gold to-luxury-bronze py-3.5 text-center text-sm font-semibold tracking-wide text-stone-950 transition-all duration-300 hover:brightness-110 active:scale-[0.98] shadow-xl shadow-luxury-gold/10"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      Confirm Reservation <ArrowRight size={16} />
                    </span>
                  </button>
                </form>
              </div>
            ) : (
              <div className="p-6 sm:p-8 text-center flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', delay: 0.1 }}
                  className="mb-4 text-luxury-gold"
                >
                  <CheckCircle size={64} strokeWidth={1.5} className="mx-auto" />
                </motion.div>

                <span className="font-serif text-xs tracking-widest text-luxury-gold uppercase block mb-1">
                  Reservation Initialized
                </span>
                <h3 className="font-serif text-2xl font-medium tracking-tight text-stone-100">
                  Your Royal Table Awaits
                </h3>
                <div className="mt-2 h-px w-16 bg-luxury-gold/40" />

                <div className="my-6 w-full rounded-xl border border-luxury-gold/10 bg-stone-950 p-5 text-left text-sm space-y-3">
                  <div className="flex justify-between border-b border-stone-900 pb-2">
                    <span className="text-stone-500">Guest Name</span>
                    <span className="font-medium text-stone-200">{formData.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-stone-900 pb-2">
                    <span className="text-stone-500">Date & Time</span>
                    <span className="font-medium text-stone-200">
                      {formData.date} at {formData.time}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-stone-900 pb-2">
                    <span className="text-stone-500">Table For</span>
                    <span className="font-medium text-stone-200">{formData.guests} Guests</span>
                  </div>
                  {formData.specialRequests !== 'None' && (
                    <div className="flex justify-between border-b border-stone-900 pb-2">
                      <span className="text-stone-500">Special Setup</span>
                      <span className="font-medium text-luxury-gold text-right max-w-[60%] truncate">
                        {formData.specialRequests}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between pt-1">
                    <span className="text-stone-500">Booking Code</span>
                    <span className="font-mono font-semibold text-luxury-gold tracking-wider">
                      {bookingCode}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-stone-400 mb-6 max-w-sm">
                  To guarantee immediate hospitality and secure special setups, please finalize and register your table instantly via our direct Royal Concierge on WhatsApp.
                </p>

                <div className="flex flex-col gap-2 w-full">
                  <button
                    id="whatsapp-finalize-btn"
                    onClick={handleWhatsAppRedirect}
                    className="w-full cursor-pointer flex items-center justify-center gap-2 rounded-lg bg-[#25D366] hover:bg-[#20ba5a] py-3.5 text-sm font-semibold tracking-wide text-white transition-colors duration-200 active:scale-[0.98] shadow-lg shadow-emerald-950/20"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.03-5.115-2.903-6.99-1.872-1.873-4.352-2.905-6.989-2.907-5.441 0-9.866 4.42-9.87 9.867-.001 1.637.45 3.237 1.306 4.646L1.848 22.13l4.799-1.258zM17.476 14.41c-.299-.149-1.778-.878-2.052-.977-.275-.1-.475-.149-.675.15-.199.299-.773.977-.948 1.173-.174.199-.349.224-.648.075-.3-.15-1.263-.465-2.403-1.485-.888-.79-1.487-1.77-1.661-2.07-.174-.299-.019-.461.13-.61.135-.133.3-.349.449-.523.149-.174.199-.3.299-.498.1-.2.05-.374-.025-.524-.075-.15-.675-1.625-.925-2.225-.244-.589-.493-.51-.675-.52-.174-.007-.374-.009-.573-.009-.199 0-.523.075-.797.374-.275.299-1.047 1.022-1.047 2.491 0 1.469 1.069 2.89 1.218 3.089.149.199 2.103 3.2 5.093 4.49.711.307 1.266.49 1.698.627.714.227 1.36.195 1.871.118.571-.085 1.778-.727 2.028-1.43.25-.702.25-1.3.174-1.43-.075-.13-.275-.229-.573-.379z"/>
                    </svg>
                    Book a Table on WhatsApp
                  </button>

                  <button
                    id="finish-booking-btn"
                    onClick={onClose}
                    className="w-full cursor-pointer rounded-lg bg-stone-800 hover:bg-stone-700 py-3 text-sm font-medium text-stone-300 transition-colors duration-200"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
