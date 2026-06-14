import { useState, useEffect } from 'react';
import { 
  Scissors, 
  Menu, 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Instagram, 
  Facebook, 
  Twitter 
} from 'lucide-react';
import { SERVICES } from './data';
import { ServiceCard } from './components/ServiceCard';
import { BookingForm } from './components/BookingForm';
import { WhatsAppButton } from './components/WhatsAppButton';
import { motion } from 'motion/react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scroll height to make navbar style dynamic
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // approximate navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleSelectBook = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    scrollToSection('book-now');
  };

  return (
    <div className="relative min-h-screen bg-white text-gray-900 font-sans antialiased overflow-x-hidden">
      
      {/* 1. NAVBAR SECTION */}
      <header 
        id="navbar-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white border-b border-slate-100 shadow-sm py-3 text-primary' 
            : 'bg-[#0D0D11]/95 backdrop-blur-md py-4 md:py-5 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button 
              onClick={() => scrollToSection('home')}
              className="group flex items-center gap-2.5 cursor-pointer text-left"
            >
              <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                isScrolled ? 'bg-primary text-white' : 'bg-accent text-white'
              }`}>
                <Scissors className="w-4.5 h-4.5" />
              </div>
              <span className={`font-serif text-lg sm:text-xl font-black uppercase tracking-tight transition-colors ${
                isScrolled ? 'text-[#0D0D11]' : 'text-white'
              }`}>
                The Gentleman's Cut
              </span>
            </button>

            {/* Desktop Navigation */}
            <nav id="desktop-nav" className="hidden md:flex items-center gap-8">
              <button 
                onClick={() => scrollToSection('home')}
                className={`font-sans font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                  isScrolled ? 'text-primary hover:text-accent' : 'text-white hover:text-accent-light'
                }`}
              >
                HOME
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className={`font-sans font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                  isScrolled ? 'text-primary hover:text-accent' : 'text-white hover:text-accent-light'
                }`}
              >
                SERVICES
              </button>
              <button 
                onClick={() => scrollToSection('book-now')}
                className={`font-sans font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                  isScrolled ? 'text-primary hover:text-accent' : 'text-white hover:text-accent-light'
                }`}
              >
                BOOK NOW
              </button>
              <button 
                onClick={() => scrollToSection('contact-hours')}
                className={`font-sans font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                  isScrolled ? 'text-primary hover:text-accent' : 'text-white hover:text-accent-light'
                }`}
              >
                CONTACT
              </button>
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden md:block">
              <button 
                onClick={() => scrollToSection('book-now')}
                className={`px-5 py-2 rounded font-bold uppercase tracking-widest text-[10px] transition-all duration-200 cursor-pointer ${
                  isScrolled 
                    ? 'bg-primary text-white hover:bg-accent' 
                    : 'bg-accent text-white hover:bg-accent-light'
                }`}
              >
                Book Offline
              </button>
            </div>

            {/* Mobile burger toggle */}
            <div className="flex md:hidden">
              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`focus:outline-none p-1.5 transition-colors cursor-pointer ${
                  isScrolled ? 'text-primary hover:text-accent' : 'text-white hover:text-accent-light'
                }`}
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <div 
          id="mobile-nav-panel"
          className={`md:hidden absolute top-full left-0 right-0 border-t shadow-2xl transition-all duration-300 ease-in-out origin-top ${
            isScrolled ? 'bg-white border-slate-150' : 'bg-[#0D0D11] border-white/5'
          } ${
            mobileMenuOpen 
              ? 'opacity-100 translate-y-0 scale-y-100 max-h-screen py-6' 
              : 'opacity-0 -translate-y-4 scale-y-0 max-h-0 overflow-hidden pointer-events-none'
          }`}
        >
          <div className="px-5 space-y-4 flex flex-col items-center">
            <button 
              onClick={() => scrollToSection('home')}
              className={`font-bold text-sm uppercase tracking-wider py-2 cursor-pointer w-full text-center ${
                isScrolled ? 'text-primary hover:text-accent' : 'text-white/90 hover:text-accent-light'
              }`}
            >
              HOME
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className={`font-bold text-sm uppercase tracking-wider py-2 cursor-pointer w-full text-center ${
                isScrolled ? 'text-primary hover:text-accent' : 'text-white/90 hover:text-accent-light'
              }`}
            >
              SERVICES
            </button>
            <button 
              onClick={() => scrollToSection('book-now')}
              className={`font-bold text-sm uppercase tracking-wider py-2 cursor-pointer w-full text-center ${
                isScrolled ? 'text-primary hover:text-accent' : 'text-white/90 hover:text-accent-light'
              }`}
            >
              BOOK NOW
            </button>
            <button 
              onClick={() => scrollToSection('contact-hours')}
              className={`font-bold text-sm uppercase tracking-wider py-2 cursor-pointer w-full text-center ${
                isScrolled ? 'text-primary hover:text-accent' : 'text-white/90 hover:text-accent-light'
              }`}
            >
              CONTACT
            </button>
            <button 
              onClick={() => scrollToSection('book-now')}
              className={`w-full mt-2 py-3 rounded uppercase font-bold text-xs tracking-widest text-center cursor-pointer transition-colors ${
                isScrolled ? 'bg-primary text-white hover:bg-accent' : 'bg-accent text-white hover:bg-accent-light'
              }`}
            >
              Book Appointment
            </button>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section 
        id="home"
        className="relative min-h-screen bg-[#0D0D11] flex items-center justify-center pt-24"
      >
        {/* CSS gradient with anthracite overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D0D11] via-[#141417] to-[#08080A]" />
        
        {/* Subtle geometric grid background overlay */}
        <div 
          className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" 
        />
        
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.15,
                delayChildren: 0.1,
              }
            }
          }}
          className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center z-10"
        >
          <motion.div 
            variants={{
              hidden: { opacity: 0, scale: 0.95, y: 15 },
              visible: { opacity: 1, scale: 1, y: 0 }
            }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-accent-light text-[10px] uppercase font-black tracking-widest mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
            Premium Barber Experience
          </motion.div>

          <motion.h1 
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-7xl md:text-8xl font-serif font-black text-white tracking-tight leading-[1.05] mb-6 select-none leading-none"
          >
            Look Sharp.<br />Feel Confident.
          </motion.h1>

          <motion.p 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-gray-300 text-sm md:text-base max-w-xl font-sans tracking-wide leading-relaxed mb-10 opacity-95"
          >
            Premium grooming for the modern gentleman. Experience the craft of traditional barbering and expert scissor work blended with modern customer precision.
          </motion.p>

          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md"
          >
            <button 
              onClick={() => scrollToSection('book-now')}
              className="w-full sm:w-auto bg-white text-[#0D0D11] hover:bg-neutral-200 px-8 py-3.5 rounded font-black uppercase tracking-widest text-xs shadow-lg transition-all duration-350 cursor-pointer border border-[#222227]/30"
            >
              Book Appointment
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="w-full sm:w-auto border border-white/20 hover:border-white px-8 py-3.5 rounded font-bold uppercase tracking-widest text-xs hover:bg-white/5 text-white transition-all duration-350 cursor-pointer"
            >
              Our Services
            </button>
          </motion.div>
        </motion.div>

        {/* Decorative Scroll Down Arrow */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60">
          <span className="text-white text-xs font-mono uppercase tracking-widest">Scroll</span>
          <div className="w-1.5 h-6 bg-accent-light rounded-full relative overflow-hidden">
            <span className="absolute top-0 left-0 right-0 h-2 bg-white rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section 
        id="services"
        className="py-24 md:py-32 bg-gray-50/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
            <span className="text-[#8E8E93] text-[11px] font-black tracking-widest uppercase block mb-3">Our Offerings</span>
            <h2 className="text-3xl md:text-5xl font-serif font-black text-primary tracking-tight mb-4 uppercase">
              Our Signature Services
            </h2>
            <p className="text-gray-500 text-sm md:text-base">
              Precision haircuts and traditional straight-razor grooming tailored with supreme detail for the modern gentleman.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((srv, index) => (
              <ServiceCard 
                key={srv.id} 
                service={srv} 
                onSelectBook={handleSelectBook} 
                index={index}
              />
            ))}
          </div>

          <div className="text-center mt-12 text-sm text-gray-500 font-sans">
            * All styling prices are subject to change depending on hair complexity. Consultation included.
          </div>
        </div>
      </section>

      {/* 4. BOOKING SECTION */}
      <section 
        id="book-now"
        className="py-24 md:py-32 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <span className="text-[#8E8E93] text-[11px] font-black tracking-widest uppercase block mb-3">Scheduling</span>
            <h2 className="text-3xl md:text-5xl font-serif font-black text-primary tracking-tight mb-4 uppercase">
              Book Your Appointment
            </h2>
            <p className="text-gray-500 text-sm md:text-base">
              Secure your styling time online. Confirmed bookings take precedence over walk-ins.
            </p>
          </div>

          {/* Booking Form Component */}
          <BookingForm 
            selectedServiceId={selectedServiceId} 
            setSelectedServiceId={setSelectedServiceId} 
          />

        </div>
      </section>

      {/* 5. WHATSAPP FLOATING BUTTON */}
      <WhatsAppButton />

      {/* 6. CONTACT & HOURS SECTION */}
      <section 
        id="contact-hours"
        className="bg-primary text-white py-24 md:py-32 relative overflow-hidden"
      >
        {/* Abstract subtle line background on dark card */}
        <div className="absolute inset-0 bg-radial-[circle_at_top_right,_var(--tw-gradient-stops)] from-[#222227] via-transparent to-transparent opacity-40 pointer-events-none" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
            
            {/* Column 1: Contact Info */}
            <div className="flex flex-col justify-between">
              <div>
                <span className="text-accent-light text-sm font-bold tracking-widest uppercase block mb-3">Find Us</span>
                <h2 className="text-3xl md:text-5xl font-serif font-black text-white tracking-tight mb-6">
                  Visit The Shop
                </h2>
                <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-10">
                  Located in the heart of downtown. Our shop blends classic charm with contemporary service. Drop-by to enjoy fresh coffee, premium beverages, and stellar company while you wait.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-6">
                
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded bg-white/5 border border-white/15 flex items-center justify-center shrink-0">
                    <MapPin className="w-4.5 h-4.5 text-accent-light" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Our Location</h4>
                    <p className="text-white text-base font-bold">123 Main Street, New York, NY</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded bg-white/5 border border-white/15 flex items-center justify-center shrink-0">
                    <Phone className="w-4.5 h-4.5 text-accent-light" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Direct Dial</h4>
                    <p className="text-white text-base font-bold hover:text-accent-light transition-colors">
                      <a href="tel:+15550000000">+1 (555) 000-0000</a>
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded bg-white/5 border border-white/15 flex items-center justify-center shrink-0">
                    <Mail className="w-4.5 h-4.5 text-accent-light" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Email Inquiry</h4>
                    <p className="text-white text-base font-bold hover:text-accent-light transition-colors">
                      <a href="mailto:info@gentlemanscut.com">info@gentlemanscut.com</a>
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Column 2: Hours */}
            <div className="bg-white/5 border-2 border-white/10 rounded-lg p-8 md:p-12 relative flex flex-col justify-between backdrop-blur-sm">
              <div>
                <div className="w-11 h-11 rounded bg-white/5 border border-white/15 flex items-center justify-center mb-6">
                  <Clock className="w-5 h-5 text-accent-light" />
                </div>
                <h3 className="text-2xl font-serif font-black uppercase text-white mb-6 tracking-wide">Opening Hours</h3>
                
                <div className="divide-y divide-white/10 font-sans">
                  <div className="flex justify-between items-center py-4">
                    <span className="font-bold text-xs uppercase tracking-wider text-gray-300">Monday – Friday</span>
                    <span className="font-bold text-sm text-white">9:00 AM – 9:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-4">
                    <span className="font-bold text-xs uppercase tracking-wider text-gray-300">Saturday</span>
                    <span className="font-bold text-sm text-white">9:00 AM – 8:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-4">
                    <span className="font-bold text-xs uppercase tracking-wider text-gray-300">Sunday</span>
                    <span className="font-bold text-sm text-white">11:00 AM – 6:00 PM</span>
                  </div>
                </div>
              </div>

              {/* Friendly Indicator */}
              <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-2 text-xs text-gray-400 uppercase tracking-wider font-bold">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Open for Appointments & Walk-ins</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. FOOTER SECTION */}
      <footer id="footer-section" className="bg-[#070709] text-gray-400 py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            
            {/* Tagline & Logo */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center">
                  <Scissors className="w-4 h-4" />
                </div>
                <span className="font-serif text-lg font-bold text-white tracking-tight">
                  The Gentleman's Cut
                </span>
              </div>
              <p className="text-sm text-gray-500 max-w-sm">
                Luxury grooming services combining artisan razor tradition with modern modern precision. Designed to help you look sharp and feel confident.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button 
                    onClick={() => scrollToSection('home')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('services')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Services Catalog
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('book-now')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Book An Appointment
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('contact-hours')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Contact & Hours
                  </button>
                </li>
              </ul>
            </div>

            {/* Social media & Channels */}
            <div>
              <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">Stay Connected</h4>
              <p className="text-sm text-gray-500 mb-4">
                Follow us on social channels to view our latest classic haircuts and shave designs.
              </p>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="no-referrer"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-accent text-white flex items-center justify-center transition-all cursor-pointer"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="no-referrer"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-accent text-white flex items-center justify-center transition-all cursor-pointer"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="no-referrer"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-accent text-white flex items-center justify-center transition-all cursor-pointer"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-gray-600">
            <p id="copyright-text">
              © 2025 The Gentleman's Cut. All rights reserved. Registered Barbershop Inc.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-gray-400">Privacy Policy</a>
              <a href="#" className="hover:text-gray-400">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
