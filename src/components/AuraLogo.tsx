import React from 'react';

interface AuraLogoProps {
  className?: string;
  size?: number;
  glow?: boolean;
}

export default function AuraLogo({ className = '', size, glow = true }: AuraLogoProps) {
  return (
    <div 
      className={`relative flex flex-col items-center justify-center transition-all duration-700 ${className}`}
      style={size ? { width: size, height: 'auto' } : undefined}
    >
      {/* Golden Aura Glow Layer Behind Logo */}
      {glow && (
        <div 
          className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.15)_0%,transparent_70%)] blur-2xl pointer-events-none"
          style={{ width: size, height: size }}
        />
      )}

      {/* SVG Container representing the master logo */}
      <svg
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-[0_0_8px_rgba(212,175,55,0.25)] select-none hover:drop-shadow-[0_0_15px_rgba(212,175,55,0.6)] transition-all duration-500"
      >
        <defs>
          {/* Elegant Luxury Gold Linear/Radial Gradients */}
          <linearGradient id="luxuryGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C59B27" />
            <stop offset="35%" stopColor="#E6C76A" />
            <stop offset="50%" stopColor="#F9E8A2" />
            <stop offset="65%" stopColor="#E6C76A" />
            <stop offset="100%" stopColor="#9A7415" />
          </linearGradient>
          
          <radialGradient id="goldGlowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF1B8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>

          <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Circular Ring Group */}
        <g id="OuterRings">
          {/* Main Dark Circle Base matching source image's dark container */}
          <circle cx="250" cy="205" r="190" fill="#0D0D0D" stroke="url(#luxuryGoldGrad)" strokeWidth="3" />
          
          {/* Inner dotted tracking circular outline */}
          <circle cx="250" cy="205" r="180" stroke="url(#luxuryGoldGrad)" strokeWidth="1" strokeDasharray="3, 4" strokeOpacity="0.7" />
          <circle cx="250" cy="205" r="172" stroke="url(#luxuryGoldGrad)" strokeWidth="1.5" strokeOpacity="0.8" />
        </g>
        
        {/* Floating Accent Dots surrounding the upper crown */}
        <g id="CrownDots" fill="url(#luxuryGoldGrad)">
          <circle cx="250" cy="65" r="5" filter="url(#goldGlow)" />
          <circle cx="210" cy="73" r="3" opacity="0.8" />
          <circle cx="290" cy="73" r="3" opacity="0.8" />
          <circle cx="178" cy="95" r="2" opacity="0.6" />
          <circle cx="322" cy="95" r="2" opacity="0.6" />
        </g>

        {/* Detailed Golden Lotus Symbol in the center */}
        <g id="GoldenLotus" stroke="url(#luxuryGoldGrad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Central Lotus Bud Core */}
          <path d="M250 115 C238 145 238 190 250 220 C262 190 262 145 250 115 Z" fill="url(#luxuryGoldGrad)" fillOpacity="0.08" />
          
          {/* Inner decorative dots inside center core */}
          <circle cx="250" cy="148" r="1.5" fill="url(#luxuryGoldGrad)" />
          <circle cx="250" cy="162" r="1.5" fill="url(#luxuryGoldGrad)" />
          <circle cx="250" cy="176" r="1.5" fill="url(#luxuryGoldGrad)" />

          {/* Central Heart Shape inside Lotus bottom */}
          <path d="M250 196 C247 192 242 192 242 197 C242 201 247 205 250 207 C253 205 258 201 258 197 C258 192 253 192 250 196 Z" fill="url(#luxuryGoldGrad)" />

          {/* Symmetrical Left Petals */}
          {/* Inner Left Petal */}
          <path d="M241 125 C213 145 208 200 248 215 C212 188 228 142 241 125 Z" />
          {/* Mid Left Petal */}
          <path d="M235 140 C190 160 178 205 234 219 C188 192 210 155 235 140 Z" />
          {/* Outer Left Petal (Low and wide) */}
          <path d="M236 172 C165 180 162 230 226 220 C162 214 200 185 236 172 Z" />

          {/* Symmetrical Right Petals */}
          {/* Inner Right Petal */}
          <path d="M259 125 C287 145 292 200 252 215 C288 188 272 142 259 125 Z" />
          {/* Mid Right Petal */}
          <path d="M265 140 C310 160 322 205 266 219 C312 192 290 155 265 140 Z" />
          {/* Outer Right Petal (Low and wide) */}
          <path d="M264 172 C335 180 338 230 274 220 C338 214 300 185 264 172 Z" />

          {/* Base Stem Accent Connections */}
          <path d="M250 220 L250 244" strokeWidth="3" />
          <path d="M238 232 C244 238 244 242 250 244" />
          <path d="M262 232 C256 238 256 242 250 244" />
          <circle cx="250" cy="248" r="4.5" fill="url(#luxuryGoldGrad)" />
        </g>

        {/* Elegant Curly Flourish Lines beneath the Lotus Circle */}
        <g id="SwirlFlourishes" stroke="url(#luxuryGoldGrad)" strokeWidth="2.5" fill="none" strokeLinecap="round">
          {/* Left Large Flourish Curve */}
          <path d="M250 248 C180 250 148 220 120 220 C95 220 85 240 105 252 C125 262 150 240 135 210" />
          {/* Right Large Flourish Curve */}
          <path d="M250 248 C320 250 352 220 380 220 C405 220 415 240 395 252 C375 262 350 240 365 210" />
          
          {/* Tiny details below swirl */}
          <circle cx="160" cy="244" r="2" fill="url(#luxuryGoldGrad)" />
          <circle cx="340" cy="244" r="2" fill="url(#luxuryGoldGrad)" />
        </g>

        {/* Brand Text Elements */}
        <g id="TextElements">
          {/* Calligraphy handwritten-style brand title with luxurious serif styling */}
          {/* Renders beautifully to represent elegant script letters */}
          <text 
            x="250" 
            y="320" 
            fontFamily="'Playfair Display', 'Georgia', serif" 
            fontWeight="bold" 
            fontSize="41" 
            letterSpacing="-0.5" 
            fontStyle="italic"
            fill="url(#luxuryGoldGrad)" 
            textAnchor="middle"
            filter="drop-shadow(0px 2px 4px rgba(0,0,0,0.8))"
          >
            Aura Unisex Salon
          </text>
          
          {/* Triple Dot Flourish Separators */}
          <circle cx="130" cy="365" r="4" fill="url(#luxuryGoldGrad)" />
          <line x1="145" y1="365" x2="160" y2="365" stroke="url(#luxuryGoldGrad)" strokeWidth="1" />
          
          <circle cx="370" cy="365" r="4" fill="url(#luxuryGoldGrad)" />
          <line x1="340" y1="365" x2="355" y2="365" stroke="url(#luxuryGoldGrad)" strokeWidth="1" />

          {/* SKIN / NAILS / HAIRS in high-contrast clean typography */}
          <text 
            x="250" 
            y="370" 
            fontFamily="'Poppins', 'Inter', sans-serif" 
            fontWeight="500" 
            fontSize="18" 
            letterSpacing="8" 
            fill="url(#luxuryGoldGrad)" 
            textAnchor="middle"
          >
            SKIN / NAILS / HAIRS
          </text>
        </g>
      </svg>
    </div>
  );
}
