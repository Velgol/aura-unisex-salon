import React from 'react';
import { Award, PackageCheck, Sparkles, Smile, ShieldCheck, Gem } from 'lucide-react';

const WHY_CHOOSE_US_DATA = [
  {
    icon: Award,
    title: 'Experienced Professionals',
    description: 'Our master stylists, color specialists and skin therapists possess international training and years of elite experience at five-star salons.'
  },
  {
    icon: PackageCheck,
    title: 'Premium Products',
    description: 'We exclusively select world-class professional formulations (L’Oréal, Wella, MAC, Moroccanoil, Olaplex) with verified ecological purity.'
  },
  {
    icon: ShieldCheck,
    title: 'Hygienic Environment',
    description: 'Zero compromises on your well-being. We utilize autoclave-grade sanitizations, single-use disposables, and meticulous deep-room purifications.'
  },
  {
    icon: Smile,
    title: 'Personalized Services',
    description: 'No template aesthetics here. Every therapy starts with a detailed scalp, nail or skin micro-scan to align entirely with your individual geometry.'
  },
  {
    icon: Sparkles,
    title: 'Modern Techniques',
    description: 'We continuously refresh our art, employing the latest international global balayage, skin lasers, airbrushing, and gel-molding innovations.'
  },
  {
    icon: Gem,
    title: 'Affordable Luxury',
    description: 'Indulge in five-star, luxury beauty care without holding back. Experience superior high-fashion grooming starting from transparent rates.'
  }
];

export default function WhyChooseUs() {
  return (
    <section 
      id="why-choose-us" 
      className="py-24 md:py-32 relative bg-[#0C0C0C]"
    >
      {/* Visual partition accent lines */}
      <div className="absolute top-0 right-1/4 left-1/4 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-6 text-left">
            <span className="font-mono text-xs tracking-[0.4em] text-[#D4AF37] uppercase mb-4 block">
              OUR SERVICE VALUES
            </span>
            <h2 className="font-sans text-3xl md:text-5xl font-extralight tracking-tight text-white leading-tight">
              Crafting A Majestic <br />
              <span className="font-serif italic font-normal text-[#D4AF37]">
                Sensory Standards
              </span>
            </h2>
          </div>
          <div className="lg:col-span-6 text-left lg:text-right">
            <p className="text-zinc-400 font-light text-sm max-w-md lg:ml-auto leading-relaxed">
              We stand at the intersection of technological science and holistic luxury beauty. Here is why the elite and fashionable of Rajarajeshwari Nagar make Aura their private grooming home.
            </p>
          </div>
        </div>

        {/* Features Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US_DATA.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="p-[1px] rounded-2xl bg-zinc-900/60 border border-zinc-900/50 flex flex-col items-start hover:border-[#D4AF37]/30 transition-all duration-300 relative group h-full"
              >
                {/* Gold soft corner lights leak on hover */}
                <div className="absolute top-0 left-0 w-24 h-24 rounded-full bg-[#D4AF37]/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="p-8 flex flex-col justify-between h-full w-full bg-zinc-950/45 rounded-[15px]">
                  <div>
                    {/* Circle Icon Container */}
                    <div className="w-12 h-12 rounded-xl border border-zinc-800 bg-black flex items-center justify-center text-[#D4AF37] mb-6 shadow-inner group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-500">
                      <Icon className="w-5 h-5" />
                    </div>
                    
                    <h3 className="font-sans text-lg font-light text-white mb-3 group-hover:text-[#D4AF37] transition-all">
                      {feature.title}
                    </h3>
                  </div>
                  
                  <p className="text-zinc-400 font-light text-xs leading-relaxed mt-2">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Client Testimonial Stat badge */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-2xl bg-zinc-950 border border-zinc-900">
          <div className="flex gap-4 items-center">
            <span className="text-[#D4AF37] text-2xl font-serif italic">100%</span>
            <div className="text-left">
              <h4 className="font-mono text-xs text-white uppercase font-semibold">Satisfaction Guaranteed</h4>
              <p className="text-zinc-400 text-xs font-light">If you are not completely enchanted by your style, we refine it for you for free.</p>
            </div>
          </div>
          <button 
            onClick={() => {
              const element = document.getElementById('booking');
              if (element) {
                const top = element.offsetTop - 80;
                window.scrollTo({ top, behavior: 'smooth' });
              }
            }}
            className="px-6 py-2.5 rounded-full border border-zinc-850 hover:border-[#D4AF37] font-mono text-xs tracking-widest uppercase text-white shadow-md transition-all duration-500 cursor-pointer text-center w-full sm:w-auto"
          >
            Reserve Your Chair
          </button>
        </div>

      </div>
    </section>
  );
}
