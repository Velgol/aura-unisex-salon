import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Clock } from 'lucide-react';
import AuraLogo from './AuraLogo';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reels', href: '#reels' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      // Background morphing
      setScrolled(window.scrollY > 40);

      // Scroll-spy to auto-highlight active section
      const scrollPosition = window.scrollY + 200;
      for (const item of NAV_ITEMS) {
        const id = item.href.slice(1);
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const id = href.slice(1);
    const element = document.getElementById(id);
    if (element) {
      const top = element.offsetTop - 80;
      window.scrollTo({
        top,
        behavior: 'smooth',
      });
    }
  };

  const handleBookingClick = () => {
    setIsOpen(false);
    const element = document.getElementById('booking');
    if (element) {
      const top = element.offsetTop - 80;
      window.scrollTo({
        top,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      {/* Top micro status bar for gold credibility */}
      <div className="bg-black border-b border-[#D4AF37]/10 py-1.5 px-6 hidden md:block text-[11px] font-mono tracking-widest text-zinc-400 z-40 relative">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
              Open: 10:00 AM – 10:00 PM
            </span>
            <span className="text-[#D4AF37]/40">|</span>
            <span>Rajarajeshwari Nagar, Bengaluru</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+918904170567" className="hover:text-white transition-colors flex items-center gap-1">
              <Phone className="w-3 h-3 text-[#D4AF37]" strokeWidth={2} />
              +91 89041 70567
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 w-full z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0C0C0C]/85 backdrop-blur-lg border-b border-[#D4AF37]/10 py-2.5 shadow-[0_10px_20px_rgba(0,0,0,0.4)]'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3.5 group"
          >
            {/* Original uploaded logo exactly as provided (no crop, aspect ratio 1:1, subtle luxury gold glow, scaled height 45-60px mobile / 60-80px desktop) */}
            <div className="relative flex items-center justify-center">
              <AuraLogo 
                glow={true} 
                className="w-[50px] h-[50px] md:w-[72px] md:h-[72px] transition-all duration-500 hover:scale-105" 
              />
            </div>
            
            <div className="flex flex-col justify-center">
              <span className="font-serif font-medium tracking-wide text-base md:text-xl text-white group-hover:text-[#D4AF37] transition-all whitespace-nowrap">
                Aura Unisex Salon
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const id = item.href.slice(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className={`text-[13px] tracking-widest font-mono uppercase transition-all duration-300 relative py-2 ${
                    isActive ? 'text-[#D4AF37] font-semibold' : 'text-zinc-300/80 hover:text-white'
                  }`}
                >
                  {item.label}
                  {/* Glowing custom hover underline */}
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-[#D4AF37] transition-all duration-300 ${isActive ? 'w-full' : 'w-0'}`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Booking CTA Button (Rolex golden border visual styling) */}
          <div className="hidden lg:block">
            <button
              onClick={handleBookingClick}
              className="relative px-6 py-2.5 rounded-full overflow-hidden group border border-[#D4AF37]/40 bg-zinc-950 font-mono text-xs tracking-widest uppercase text-white shadow-lg hover:border-[#D4AF37] hover:shadow-[0_0_15px_rgba(212,175,55,0.25)] transition-all duration-500 cursor-pointer"
            >
              <div className="absolute inset-0 w-full h-full bg-[#D4AF37]/10 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
              <span className="relative z-10">Book Appointment</span>
            </button>
          </div>

          {/* Mobile Screen Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md text-zinc-300 hover:text-white hover:bg-white/5 transition-all"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-6 h-6 text-[#D4AF37]" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer Overlay */}
        {isOpen && (
          <div className="lg:hidden w-full bg-[#0C0C0C] border-b border-[#D4AF37]/10 transition-all duration-300">
            <div className="px-6 py-6 flex flex-col gap-5 border-t border-zinc-900">
              {NAV_ITEMS.map((item) => {
                const id = item.href.slice(1);
                const isActive = activeSection === id;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.href);
                    }}
                    className={`text-sm tracking-widest font-mono uppercase pb-1 border-b border-zinc-900/40 w-fit ${
                      isActive ? 'text-[#D4AF37] font-semibold' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <button
                onClick={handleBookingClick}
                className="w-full mt-4 py-3 bg-gradient-to-r from-[#D4AF37] to-[#E6C76A] hover:from-[#E6C76A] hover:to-[#D4AF37] text-black font-mono text-xs tracking-widest rounded-full uppercase font-bold text-center cursor-pointer shadow-md transition-all duration-500"
              >
                Book Appointment
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
