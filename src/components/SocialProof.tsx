import React from 'react';
import { Heart, Star, Compass, Smile } from 'lucide-react';

const SOCIAL_METRICS = [
  {
    icon: Heart,
    value: '22.8K+',
    label: 'Instagram Followers',
    desc: '@ar_aura_unisex_salon'
  },
  {
    icon: Star,
    value: '1,850+',
    label: 'Verified 5-Star Reviews',
    desc: 'Google & Social Portals'
  },
  {
    icon: Compass,
    value: '12,500+',
    label: 'Salon Transformations',
    desc: 'Locks, Facials, & Nails'
  },
  {
    icon: Smile,
    value: '99.8%',
    label: 'Client Happiness',
    desc: 'Standard Retention rate'
  }
];

export default function SocialProof() {
  return (
    <section 
      id="social-stats" 
      className="py-20 relative bg-zinc-950/60 overflow-hidden"
    >
      {/* Background glow overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.03)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SOCIAL_METRICS.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="p-8 flex flex-col justify-center items-center text-center bg-black/40 border border-zinc-900 rounded-3xl relative group hover:border-[#D4AF37]/25 hover:shadow-[0_15px_30px_rgba(0,0,0,0.4)] transition-all duration-350 select-none overflow-hidden"
              >
                {/* Micro gradient dot element */}
                <div className="absolute top-0 left-0 w-2 h-2 rounded-full bg-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300 m-4" />

                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/5 flex items-center justify-center text-[#D4AF37] mb-5 group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-300">
                  <Icon className="w-4 h-4" />
                </div>

                <div className="font-sans text-3xl md:text-4xl font-light text-white tracking-tight mb-2">
                  {metric.value}
                </div>

                <h4 className="font-mono text-[10px] tracking-widest text-[#E6C76A]/85 uppercase font-semibold mb-1">
                  {metric.label}
                </h4>

                <p className="text-zinc-500 font-light text-[10px] tracking-wider uppercase">
                  {metric.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
