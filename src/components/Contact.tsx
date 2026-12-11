import React from 'react';
import { Phone, MapPin, Clock, Navigation, CornerDownRight, MessageSquare } from 'lucide-react';

export default function Contact() {
  const handleMapRedirect = () => {
    window.open('https://share.google/ogqv4lCbnHO5iJGEq', '_blank');
  };

  const handleCall = () => {
    window.open('tel:+919019932311');
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent('Hello Aura Unisex Salon, I would like to lock in a consultation or find your Rajarajeshwari Nagar location.');
    window.open(`https://wa.me/919019932311?text=${text}`, '_blank');
  };

  return (
    <section 
      id="contact" 
      className="py-24 md:py-32 relative bg-[#0C0C0C]/50 border-t border-zinc-900"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Header Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 select-none">
          <div className="lg:col-span-6 text-left">
            <span className="font-mono text-xs tracking-[0.4em] text-[#D4AF37] uppercase mb-4 block">
              VISIT OUR SPACE
            </span>
            <h2 className="font-sans text-3xl md:text-5xl font-extralight tracking-tight text-white leading-tight">
              An Oasis of Elegance <br />
              <span className="font-serif italic font-normal text-[#D4AF37]">
                Awaits You
              </span>
            </h2>
          </div>
          <div className="lg:col-span-6 text-left lg:text-right">
            <p className="text-zinc-400 font-light text-sm max-w-sm lg:ml-auto leading-relaxed">
              Conveniently located above IDFC FIRST Bank on the prominent Kuvempu Circle. Underground car parking and private vanity entry options are available for clients.
            </p>
          </div>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left: Contact Specs Grid */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left h-full">
            
            {/* Spec Cards group */}
            <div className="space-y-6">
              {/* Address card */}
              <div className="p-6 bg-zinc-950 border border-zinc-900 rounded-2xl flex gap-4 items-start shadow-md hover:border-[#D4AF37]/20 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/5 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0 mt-1">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-mono text-[10px] tracking-widest text-[#E6C76A] uppercase font-semibold mb-1">
                    Salon Location
                  </h4>
                  <p className="text-zinc-300 font-light text-xs leading-relaxed font-sans">
                    Himaskanda Building, 876, Kuvempu Circle, Above IDFC FIRST Bank, Dwaraka Nagar, 5th Stage, Rajarajeshwari Nagar, Bengaluru, Karnataka 560098
                  </p>
                </div>
              </div>

              {/* Timing card */}
              <div className="p-6 bg-zinc-950 border border-zinc-900 rounded-2xl flex gap-4 items-start shadow-md hover:border-[#D4AF37]/20 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/5 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0 mt-1">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-mono text-[10px] tracking-widest text-[#E6C76A] uppercase font-semibold mb-1">
                    Business Timings
                  </h4>
                  <p className="text-zinc-300 font-light text-xs leading-relaxed font-sans">
                    Open Daily: <span className="text-[#E6C76A] font-semibold">10:00 AM – 10:00 PM</span>
                  </p>
                  <p className="text-zinc-500 font-light text-[10px] mt-1 leading-relaxed">
                    * Including weekends. Festivals closed by notice.
                  </p>
                </div>
              </div>

              {/* Direct Touch points */}
              <div className="p-6 bg-zinc-950 border border-zinc-900 rounded-2xl flex gap-4 items-start shadow-md hover:border-[#D4AF37]/20 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/5 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0 mt-1">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-mono text-[10px] tracking-widest text-[#E6C76A] uppercase font-semibold mb-1">
                    Direct Inquiries
                  </h4>
                  <p className="text-zinc-300 font-sans text-xs leading-relaxed">
                    Call: <a href="tel:+919019932311" className="text-white hover:text-[#D4AF37] transition-all font-medium">+91 90199 32311</a>
                  </p>
                  <p className="text-zinc-300 font-sans text-xs leading-relaxed">
                    WhatsApp: <a href="https://wa.me/919019932311" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#D4AF37] transition-all font-medium">+91 90199 32311</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Micro Interaction Action row */}
            <div className="grid grid-cols-3 gap-2.5 pt-4">
              <button
                onClick={handleCall}
                className="flex flex-col gap-1.5 items-center justify-center py-4 px-2 rounded-xl bg-zinc-950 hover:bg-[#D4AF37]/10 text-white hover:text-[#D4AF37] border border-zinc-850 hover:border-[#D4AF37]/30 transition-all cursor-pointer shadow-sm text-center"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" strokeWidth={2} />
                <span className="font-mono text-[10px] tracking-wider uppercase font-semibold">Call Now</span>
              </button>

              <button
                onClick={handleWhatsApp}
                className="flex flex-col gap-1.5 items-center justify-center py-4 px-2 rounded-xl bg-zinc-950 hover:bg-[#25D366]/10 text-white hover:text-[#25D366] border border-zinc-850 hover:border-[#25D366]/30 transition-all cursor-pointer shadow-sm text-center"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366]" fill="#25D366" />
                <span className="font-mono text-[10px] tracking-wider uppercase font-semibold">WhatsApp</span>
              </button>

              <button
                onClick={handleMapRedirect}
                className="flex flex-col gap-1.5 items-center justify-center py-4 px-2 rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-950 hover:from-[#D4AF37] hover:to-[#E6C76A] text-white hover:text-black border border-zinc-850 hover:border-[#D4AF37]/40 transition-all cursor-pointer shadow-sm text-center"
              >
                <Navigation className="w-4 h-4 text-[#D4AF37] group-hover:text-black" />
                <span className="font-mono text-[10px] tracking-wider uppercase font-semibold">Directions</span>
              </button>
            </div>

          </div>

          {/* Right: Embedded Interactive Map container */}
          <div className="lg:col-span-7 h-[400px] lg:h-auto min-h-[350px] relative rounded-3xl overflow-hidden border border-zinc-900 shadow-2xl flex">
            {/* Golden glass overlay frames */}
            <div className="absolute top-4 left-4 z-10 bg-[#0C0C0C]/80 backdrop-blur-md px-4 py-2.5 rounded-full border border-white/5 shadow-lg select-none flex items-center gap-2 pointer-events-none">
              <CornerDownRight className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="font-mono text-[10px] tracking-widest text-[#E6C76A] uppercase font-bold">
                Aura, Kuvempu Circle
              </span>
            </div>

            {/* Interactive maps query centered above IDFC FIRST Bank Kuvempu Circle */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m4!2m3!1s0x3bae3faa9f379ea7%3A0xc07aead14e7ee4be!2sIDFC+FIRST+Bank+Home+Loans+-+Rajarajeshwari+Nagar+Branch!5m2!1sen!2sin!6m1!1sKuvempu+Circle+Aura+Salon!8m2!3d12.9237!4d77.5186"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Aura Unisex Salon Google Maps Location"
              className="absolute inset-0 w-full h-full object-cover filter invert-[90%] hue-rotate-[180deg] opacity-75 saturation-120"
            />
            
            {/* Get Directions interactive prompt */}
            <button
              onClick={handleMapRedirect}
              className="absolute bottom-4 right-4 z-10 py-3 px-6 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C76A] hover:bg-[#E6C76A] text-black font-mono text-[10px] tracking-widest uppercase font-bold shadow-lg transition-transform duration-300 hover:scale-[1.03] flex items-center gap-2 cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5 text-black" />
              Get Directions
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
