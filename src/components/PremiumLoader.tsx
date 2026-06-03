import React, { useState, useEffect } from 'react';
import AuraLogo from './AuraLogo';

interface PremiumLoaderProps {
  onComplete: () => void;
}

export default function PremiumLoader({ onComplete }: PremiumLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    // Realistic multi-stage loading speed representing heavy assets like canvas
    let currentProgress = 0;
    const interval = setInterval(() => {
      // Faster start, slower finish
      const increment = currentProgress < 30 
        ? Math.floor(Math.random() * 8) + 5 
        : currentProgress < 75 
        ? Math.floor(Math.random() * 4) + 2
        : Math.floor(Math.random() * 2) + 1;

      currentProgress = Math.min(100, currentProgress + increment);
      setProgress(currentProgress);

      if (currentProgress === 100) {
        clearInterval(interval);
        // Golden hold frame for luxury theatrical effect
        setTimeout(() => {
          setVisible(false);
          setTimeout(() => {
            setMounted(false);
            onComplete();
          }, 800); // Allow fade out animation to finish
        }, 1200);
      }
    }, 60);

    return () => clearInterval(interval);
  }, [onComplete]);

  if (!mounted) return null;

  return (
    <div
      id="Preloader"
      className={`fixed inset-0 w-full h-full bg-[#0C0C0C] z-50 flex flex-col items-center justify-center overflow-hidden transition-all duration-[800ms] ${
        visible ? 'opacity-100 scale-100' : 'opacity-0 -translate-y-12 scale-98 pointer-events-none'
      }`}
    >
      {/* Subtle Ambient Background Flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.08)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      {/* Luxury Particle Accents */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, idx) => (
          <div
            key={idx}
            className="absolute rounded-full bg-gradient-to-b from-[#FFF1B8] to-[#D4AF37] animate-pulse"
            style={{
              width: `${(idx % 3) + 2}px`,
              height: `${(idx % 3) + 2}px`,
              top: `${(idx * 7) % 100}%`,
              left: `${(idx * 13) % 100}%`,
              opacity: 0.4,
            }}
          />
        ))}
      </div>

      <div className="relative flex flex-col items-center max-w-sm px-6">
        {/* Logo Scaling Entrance */}
        <div className="mb-8 transition-transform duration-1000 transform scale-100">
          <AuraLogo size={220} glow={true} />
        </div>

        {/* Cinematic Linear Progress Indicator */}
        <div className="w-[180px] h-[1.5px] bg-white/5 rounded-full overflow-hidden relative mb-4">
          <div
            className="h-full bg-gradient-to-r from-[#D4AF37] via-[#E6C76A] to-[#FFF1B8] shadow-[0_0_10px_#D4AF37] transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Displaying Luxury Brand Text */}
        <div className="flex flex-col items-center">
          <span className="font-mono text-[10px] tracking-[0.3em] text-[#D4AF37] uppercase mb-1">
            L'Aura de l'élégance
          </span>
          <span className="font-mono text-sm font-light text-white/70">
            {progress}%
          </span>
        </div>
      </div>

      {/* Est. 2026 / Craft Indicator */}
      <div className="absolute bottom-10 flex flex-col items-center text-center">
        <p className="font-mono text-[9px] tracking-widest text-[#E6C76A]/45">
          BENGALURU • RAJARAJESHWARI NAGAR
        </p>
      </div>
    </div>
  );
}
