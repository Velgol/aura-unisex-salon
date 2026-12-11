import React from 'react';
import { Sparkles, MessageCircle, ArrowRight } from 'lucide-react';

export default function Hero() {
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

  const handleWhatsApp = () => {
    const text = encodeURIComponent('Hello Aura Unisex Salon, I would like to book a service or learn more about your packages.');
    window.open(`https://wa.me/919019932311?text=${text}`, '_blank');
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden py-12 md:py-20"
    >
      {/* Light mask overlays to make typography beautifully readable over the 3D scene */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0C0C0C]/40 via-[#0C0C0C]/20 to-[#0C0C0C] z-1 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        
        {/* Left Side: Cinematic Brand Philosophy Card */}
        <div className="lg:col-span-7 flex flex-col items-start text-left select-none">
          
          {/* Tagline Badge with gold shimmer status indicator */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/60 border border-[#D4AF37]/35 tracking-[0.25em] text-[10px] uppercase text-[#E6C76A] mb-8 shadow-[0_0_15px_rgba(212,175,55,0.15)] font-mono animate-pulse"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            Skin • Nails • Hair
          </div>

          {/* Luxury Main Statement Title */}
          <h1 
            className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extralight tracking-tight leading-[1.08] text-white mb-6"
          >
            Experience <br />
            <span className="font-serif italic font-normal text-[#D4AF37] bg-gradient-to-r from-[#D4AF37] via-[#FFF1B8] to-[#E6C76A] bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(212,175,55,0.15)] filter saturate-120">
              Luxury Beauty
            </span> <br />
            & Grooming
          </h1>

          {/* Elegant descriptive subtitle */}
          <p
            className="text-zinc-300 font-light text-base md:text-lg max-w-xl mb-10 leading-relaxed font-sans"
          >
            Aura Unisex Salon is Bengaluru's premier high-end destination. Discover meticulous hair makeovers, luminous skin revitalizations, and breathtaking nail couture configured for individuals of distinction.
          </p>

          {/* Action-Driving buttons */}
          <div
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            {/* Primary Golden CTA (Aura Appointment Module) */}
            <button
              onClick={() => handleScrollToSection('booking')}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C76A] hover:from-[#E6C76A] hover:to-[#D4AF37] text-black font-mono text-xs tracking-widest uppercase font-bold shadow-[0_10px_20px_rgba(212,175,55,0.2)] hover:shadow-[0_15px_25px_rgba(212,175,55,0.4)] transition-all duration-500 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
            >
              Book Appointment
              <ArrowRight className="w-4 h-4 text-black" strokeWidth={3} />
            </button>

            {/* secondary WhatsApp Integration */}
            <button
              onClick={handleWhatsApp}
              className="px-8 py-4 rounded-full bg-zinc-950 hover:bg-[#0F2F1D]/40 text-white font-mono text-xs tracking-widest uppercase border border-zinc-800 hover:border-[#25D366]/40 shadow-lg hover:shadow-[0_0_15px_rgba(37,211,102,0.15)] transition-all duration-500 flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" fill="#25D366" />
              WhatsApp Now
            </button>

            {/* Text link to reveal services */}
            <button
              onClick={() => handleScrollToSection('services')}
              className="text-zinc-400 hover:text-white transition-colors duration-300 font-mono text-xs tracking-widest uppercase py-3 sm:px-4 cursor-pointer"
            >
              Explore Services
            </button>
          </div>
        </div>

        {/* Right Side: Luxury Golden Card Showcase */}
        <div 
          className="lg:col-span-5 relative mt-6 lg:mt-0"
        >
          {/* Double Golden Border Framed Glass Card */}
          <div className="relative p-[1px] rounded-3xl bg-gradient-to-br from-[#D4AF37]/35 via-transparent to-white/5 shadow-2xl overflow-hidden group">
            
            {/* The inner card itself, utilizing high-end blurred glassmorphism backing */}
            <div className="relative bg-[#0C0C0C]/60 backdrop-blur-2xl rounded-[23px] p-8 md:p-10 flex flex-col">
              
              {/* Gold light leak accent */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none" />

              <div className="border-b border-zinc-950 pb-6 mb-6">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase">
                  EXCLUSIVES BY AURA
                </span>
                <h3 className="font-sans text-2xl font-light text-white mt-1">
                  Signature Collections
                </h3>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full border border-[#D4AF37]/30 bg-black/40 flex items-center justify-center text-[#D4AF37] text-xs font-mono shrink-0">
                    01
                  </div>
                  <div>
                    <h4 className="font-mono text-xs text-white uppercase tracking-wider">
                      Keratin Spa & Smooth Treatment
                    </h4>
                    <p className="text-zinc-400 font-light text-xs mt-1">
                      Infused with premium organic elixirs, restoring locks to breathtaking silk status.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full border border-[#D4AF37]/30 bg-black/40 flex items-center justify-center text-[#D4AF37] text-xs font-mono shrink-0">
                    02
                  </div>
                  <div>
                    <h4 className="font-mono text-xs text-white uppercase tracking-wider">
                      Dermal Essence Facial Care
                    </h4>
                    <p className="text-zinc-400 font-light text-xs mt-1">
                      Advanced cellular repair & hydration techniques, leaving a gold glass skin glow.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full border border-[#D4AF37]/30 bg-black/40 flex items-center justify-center text-[#D4AF37] text-xs font-mono shrink-0">
                    03
                  </div>
                  <div>
                    <h4 className="font-mono text-xs text-white uppercase tracking-wider">
                      Gel Nail Sculpting & Artistry
                    </h4>
                    <p className="text-zinc-400 font-light text-xs mt-1">
                      Meticulous cuticle framing with luxurious bespoke designs aligned with direct global runways.
                    </p>
                  </div>
                </div>
              </div>

              {/* Business Hour Reminder Grid */}
              <div className="mt-8 pt-6 border-t border-zinc-900 bg-black/30 rounded-xl p-4 flex justify-between items-center text-[11px] font-mono tracking-wider">
                <span className="text-zinc-400 uppercase">AURA SEATS OPEN DAILY:</span>
                <span className="text-[#E6C76A] font-semibold">10:00 AM – 10:00 PM</span>
              </div>

            </div>
          </div>
          
          {/* Small 3D tilt decorative circle floating around */}
          <div className="absolute -bottom-5 -right-5 w-24 h-24 rounded-full border border-white/5 bg-zinc-950/40 backdrop-blur-xl flex items-center justify-center pointer-events-none text-[10px] font-mono tracking-widest text-zinc-500 select-none animate-bounce hidden md:flex" style={{ animationDuration: '6s' }}>
            AESTHETIC
          </div>
        </div>

      </div>
    </section>
  );
}
