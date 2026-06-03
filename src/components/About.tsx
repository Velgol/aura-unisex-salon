import React, { useState, useEffect, useRef } from 'react';
import { Award, Users, ShieldCheck, Gem } from 'lucide-react';

const useInViewCustom = (ref: React.RefObject<any>, options: IntersectionObserverInit = { threshold: 0.1 }) => {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.unobserve(entry.target);
      }
    }, options);
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  return isInView;
};

interface CountingMetricProps {
  target: number;
  suffix?: string;
  duration?: number;
  label: string;
  icon: React.ComponentType<any>;
}

function CountingMetric({ target, suffix = '', duration = 1500, label, icon: Icon }: CountingMetricProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInViewCustom(ref);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = target;
      if (start === end) return;

      const incrementTime = Math.floor(duration / end);
      const timer = setInterval(() => {
        start += Math.ceil(end / 40); // larger increments for rapid count-up
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, Math.max(incrementTime, 24));

      return () => clearInterval(timer);
    }
  }, [isInView, target, duration]);

  return (
    <div 
      ref={ref}
      className="p-[1px] rounded-2xl bg-gradient-to-br from-white/10 to-transparent shadow-xl h-full flex"
    >
      <div className="bg-[#0C0C0C]/50 backdrop-blur-md rounded-[15px] p-6 flex flex-col justify-between items-start w-full relative group hover:border-[#D4AF37]/30 border border-zinc-900/60 transition-all duration-300">
        <div className="absolute top-4 right-4 text-[#D4AF37]/20 group-hover:text-[#D4AF37]/65 transition-colors duration-500">
          <Icon className="w-6 h-6" strokeWidth={1} />
        </div>
        
        <div>
          <span className="font-mono text-[9px] tracking-widest text-[#E6C76A]/75 uppercase mb-1 block">
            {label}
          </span>
          <div className="font-sans text-3xl font-light text-white tracking-tight flex items-baseline">
            {count}
            <span className="text-[#D4AF37] ml-0.5">{suffix}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section 
      id="about" 
      className="py-24 md:py-32 relative bg-[#0C0C0C] overflow-hidden"
    >
      {/* Absolute top/bottom partition lines in subtle gold */}
      <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Core Grid structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Premium Philosophy Statement */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <span className="font-mono text-xs tracking-[0.4em] text-[#D4AF37] uppercase mb-4">
              ABOUT AURA SALON
            </span>
            <h2 className="font-sans text-3xl md:text-5xl font-extralight tracking-tight text-white mb-8 leading-tight">
              Where Artistry Meets <br />
              <span className="font-serif italic font-normal text-[#D4AF37]">
                Uncompromising Luxury
              </span>
            </h2>

            <div className="space-y-6 text-zinc-300 font-light text-base leading-relaxed max-w-xl">
              <p>
                At <strong className="text-white font-medium">Aura Unisex Salon</strong>, we believe beauty is confidence. We combine modern styling, luxury beauty treatments, expert professionals and premium customer experiences to help every client look and feel their absolute best.
              </p>
              <p>
                Nestled in the prestigious Kuvempu Circle in RajaRajeshwari Nagar, Bengaluru, our space is designed to be an oasis of quiet indulgence. From the moment you step across our threshold, your sensory journey is coddled in calming golden arrays and state-of-the-art aesthetics.
              </p>
            </div>

            {/* Signature flourish representation */}
            <div className="mt-10 flex items-center gap-4">
              <div className="w-12 h-[1px] bg-[#D4AF37]/50" />
              <span className="font-serif italic text-sm text-[#E6C76A]">The Aura Distinction</span>
            </div>
          </div>

          {/* Right Column: Interactive Metric Bento Box Grid */}
          <div className="lg:col-span-6 w-full">
            <div className="grid grid-cols-2 gap-4">
              
              <CountingMetric 
                target={5000} 
                suffix="+" 
                label="CLIENT REPUTATION" 
                icon={Users} 
                duration={1500}
              />

              <CountingMetric 
                target={100} 
                suffix="%" 
                label="PRODUCT COUTURE" 
                icon={Gem} 
                duration={1200}
              />

              <CountingMetric 
                target={12} 
                suffix="+" 
                label="MASTER ARTISANS" 
                icon={Award} 
                duration={1000}
              />

              <CountingMetric 
                target={10} 
                suffix="/10" 
                label="EXPERIENCE RATING" 
                icon={ShieldCheck} 
                duration={800}
              />
              
            </div>

            {/* Quote Overlay Box */}
            <div 
              className="mt-6 p-6 rounded-2xl bg-zinc-950 border border-zinc-900 flex flex-col justify-start text-left"
            >
              <p className="font-serif italic text-zinc-300 text-sm leading-relaxed">
                "Our handpicked team of master stylists and hair artists are trained in advanced global styling techniques, delivering a personalized approach that aligns with your lifestyle, facial geometries, and hair integrity."
              </p>
              <span className="font-mono text-[9px] tracking-widest text-[#D4AF37] uppercase mt-4">
                — EXECUTIVE ARTISTIC DIRECTOR, AURA BENGALURU
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
