import React from 'react';
import { Instagram, Phone, Clock, Mail, Heart, Sparkles, Navigation } from 'lucide-react';
import AuraLogo from './AuraLogo';

export default function Footer() {
  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const top = element.offsetTop - 80;
      window.scrollTo({
        top,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-black border-t border-zinc-900 pt-20 pb-10 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Upper Column segment */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-zinc-900 text-left">
          
          {/* Col 1: Logo & Statement (Lg Width 4) */}
          <div className="lg:col-span-4 flex flex-col items-start space-y-6">
            <a 
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-3.5 group"
            >
              <div className="relative flex items-center justify-center">
                <AuraLogo 
                  glow={true} 
                  className="w-[56px] h-[56px] transition-all duration-500 hover:scale-105" 
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="font-serif font-medium tracking-wide text-base md:text-xl text-white group-hover:text-[#D4AF37] transition-all whitespace-nowrap">
                  Aura Unisex Salon
                </span>
              </div>
            </a>
            
            <p className="text-zinc-400 font-light text-xs leading-relaxed max-w-sm">
              Artistry met with absolute physical science. Aura Unisex Salon is Bengaluru's premium retreat for selective individuals looking to replenish locks, polish skin, and mold nail coutures.
            </p>

            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/ar_aura_unisex_salon" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-zinc-800 bg-zinc-950 flex items-center justify-center text-zinc-400 hover:text-white hover:border-[#D4AF37] transition-all"
                aria-label="Aura Salon Instagram profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="tel:+918904170567"
                className="w-9 h-9 rounded-full border border-zinc-800 bg-zinc-950 flex items-center justify-center text-zinc-400 hover:text-white hover:border-[#D4AF37] transition-all"
                aria-label="Aura Salon Phone Touchpoint"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a 
                href="https://share.google/ogqv4lCbnHO5iJGEq"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-zinc-800 bg-zinc-950 flex items-center justify-center text-zinc-400 hover:text-white hover:border-[#D4AF37] transition-all"
                aria-label="Aura Salon Google Maps Directions"
              >
                <Navigation className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Services Shortcuts (Lg Width 3) */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-[10px] tracking-widest text-[#E6C76A] uppercase font-bold mb-6">
              Salon Services
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Honey Balayage Coloring', id: 'services' },
                { label: 'Pro-Keratin Therapy', id: 'services' },
                { label: 'Gold Shimmer Facials', id: 'services' },
                { label: 'Bridal Airbrush Makeovers', id: 'services' },
                { label: 'Sandalwood Beard Styling', id: 'services' },
                { label: 'Emerald Chrome Nails', id: 'services' }
              ].map((item, idx) => (
                <li key={idx}>
                  <button 
                    onClick={() => handleScrollToSection(item.id)}
                    className="text-zinc-400 hover:text-[#D4AF37] text-xs font-light transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company Navigation (Lg Width 2) */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[10px] tracking-widest text-[#E6C76A] uppercase font-bold mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Home Entrance', id: 'home' },
                { label: 'Our Story', id: 'about' },
                { label: 'Price Catalog', id: 'services' },
                { label: 'Work Gallery', id: 'gallery' },
                { label: 'Teaser Reels', id: 'reels' },
                { label: 'Client Reviews', id: 'testimonials' },
                { label: 'Book Appointment', id: 'booking' }
              ].map((item, idx) => (
                <li key={idx}>
                  <button 
                    onClick={() => handleScrollToSection(item.id)}
                    className="text-zinc-400 hover:text-white text-xs font-light transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Timings & Location (Lg Width 3) */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h4 className="font-mono text-[10px] tracking-widest text-[#E6C76A] uppercase font-bold mb-4 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" />
                Dressing Seats Hours
              </h4>
              <p className="text-white text-xs font-medium font-sans">
                Daily: 10:00 AM – 10:00 PM
              </p>
              <p className="text-zinc-400 font-light text-[10px] mt-1">
                Booking highly recommended for weekends.
              </p>
            </div>

            <div className="pt-2">
              <h4 className="font-mono text-[10px] tracking-widest text-[#E6C76A] uppercase font-bold mb-3 flex items-center gap-2">
                <Mail className="w-3.5 h-3.5" />
                Electronic Mail
              </h4>
              <a 
                href="mailto:info@aurasalon.in" 
                className="text-zinc-300 hover:text-[#D4AF37] text-xs font-light transition-colors font-mono"
              >
                info@aurasalon.in
              </a>
            </div>
          </div>

        </div>

        {/* Lower Copyright Row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left select-none text-[11px] font-mono tracking-wider text-zinc-500">
          <p>© 2026 Aura Unisex Salon. Bengaluru. All Rights Reserved.</p>
          <div className="flex items-center gap-1">
            <span>Formulated with luxury and passion</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            <span>by</span>
            <span className="text-zinc-400">Aura Creative</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
