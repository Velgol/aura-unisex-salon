import React, { useState, useRef } from 'react';
import { Scissors, Sparkles, User, Heart, Compass, Check } from 'lucide-react';
import { Service } from '../types';

const SERVICES_DATA: Service[] = [
  // Hair Services
  {
    id: 'hair-1',
    name: 'Artistic Hair Cut',
    description: 'Bespoke precision haircuts designed to flatter your facial architecture, curated by our senior director stylists.',
    duration: '45 Mins',
    price: '₹950 onwards',
    category: 'hair',
    features: ['Detailed consultation', 'Scalp detox wash', 'Blow-dry & styling finish']
  },
  {
    id: 'hair-2',
    name: 'Couture Hair Styling',
    description: 'Glamorous, high-fashion styling including voluminous blow-outs, elegant up-dos, and runway-inspired waves.',
    duration: '40 Mins',
    price: '₹750 onwards',
    category: 'hair',
    features: ['Heat-protection mask', 'Ironing/curling options', 'Premium styling sprays']
  },
  {
    id: 'hair-3',
    name: 'Hydrating Botanical Hair Spa',
    description: 'Restorative scalp and strand luxury ritual designed to replenish lost moisture, soothe inflammation, and stimulate follicles.',
    duration: '60 Mins',
    price: '₹1,800 onwards',
    category: 'hair',
    features: ['Organic oil massaging', 'Deep steam absorption', 'Revitalistic hair serum']
  },
  {
    id: 'hair-4',
    name: 'Dimensional Hair Coloring',
    description: 'Stunning customized global color, ombre, balayage, or bespoke highlights utilizing L’Oréal Professional and Wella products.',
    duration: '120 Mins',
    price: '₹3,500 onwards',
    category: 'hair',
    features: ['Zero-ammonia options', 'Post-color sealing locks', 'Shine lock infusion']
  },
  {
    id: 'hair-5',
    name: 'Enzyme Hair Smoothening',
    description: 'Tame wild frizz and seal hair cuticles, delivering a naturally straight, luminous, and fluid-like drape.',
    duration: '180 Mins',
    price: '₹4,500 onwards',
    category: 'hair',
    features: ['pH balancing seal', 'Hydration rich lock-wash', 'Silky flow guarantees']
  },
  {
    id: 'hair-6',
    name: 'Pro-Keratin Infusion Therapy',
    description: 'Premium protein restructuring treatment. Fills porous hair cracks with rich keratin proteins, cutting frizz by 100%.',
    duration: '150 Mins',
    price: '₹5,000 onwards',
    category: 'hair',
    features: ['Intensive micro-keratin seal', 'Anti-breakage protection', 'Results last up to 4 months']
  },
  {
    id: 'hair-7',
    name: 'Crystalline Hair Rebonding',
    description: 'Advanced structural realignment therapy for permanent glass-straight, sparkling, and sleek hair strands.',
    duration: '210 Mins',
    price: '₹5,500 onwards',
    category: 'hair',
    features: ['Premium bonding neutralizers', 'Keratin hydration wash', 'Intriguing satin texture']
  },

  // Skin Services
  {
    id: 'skin-1',
    name: 'Aura Luxury Facials',
    description: 'Deep cell hydration and structural skin lifting treatments utilizing custom gold powders and marine collagen.',
    duration: '75 Mins',
    price: '₹2,500 onwards',
    category: 'skin',
    features: ['Double ozone steaming', 'Active sonic-wave massage', 'Bespoke gold peel mask']
  },
  {
    id: 'skin-2',
    name: 'Epidermal Pore Cleanup',
    description: 'Advanced refining cleanup focused on high extraction, cell exfoliation, and sebum level balancing.',
    duration: '45 Mins',
    price: '₹1,200 onwards',
    category: 'skin',
    features: ['Exfoliating enzyme scrub', 'Gentle ultrasonic scrubbing', 'Soothing pore reduction gel']
  },
  {
    id: 'skin-3',
    name: 'Luminous Tan Removal (Detan)',
    description: 'Rapid cooling detan clay treatment rich in vitamin C and lactic acid, instantly reversing Bangalore climate sun fatigue.',
    duration: '30 Mins',
    price: '₹900 onwards',
    category: 'skin',
    features: ['Triple hydration wash', 'Active glow clay mask', 'Pro-SPF cooling serum']
  },
  {
    id: 'skin-4',
    name: 'Active Meso Skin Treatments',
    description: 'Targeted complexion brightening, anti-aging collagen synthesis, and deep pigment corrections utilizing premium serums.',
    duration: '60 Mins',
    price: '₹3,000 onwards',
    category: 'skin',
    features: ['Antioxidant injections (vibe)', 'Cold-laser deep absorption', 'Collagen gel shield']
  },

  // Beauty / Makeup Services
  {
    id: 'makeup-1',
    name: 'Couture Party Makeup',
    description: 'Striking makeup styling using premium global brands (MAC, Dior, Huda Beauty) for glamorous, lens-ready, high-fashion appeal.',
    duration: '90 Mins',
    price: '₹4,000 onwards',
    category: 'beauty',
    features: ['Flawless HD contouring', 'Strip lash application', 'Vapor fixing lock']
  },
  {
    id: 'makeup-2',
    name: 'Royal Bridal Makeover',
    description: 'Our crown jewel beauty package. Bespoke wedding makeovers combining custom skin prep, flawless airbrush, and drapery.',
    duration: '180 Mins',
    price: 'Pricing on Request',
    category: 'beauty',
    features: ['Pre-wedding design trial', 'Premium Airbrush base option', 'Hair & saree/lehenga draping']
  },
  {
    id: 'makeup-3',
    name: 'Bespoke Groom Packages',
    description: 'Meticulous beauty and skin prep packages designed exclusively for modern grooms representing ultimate elegance.',
    duration: '120 Mins',
    price: '₹3,500 onwards',
    category: 'beauty',
    features: ['Ozone detan therapy', 'Hair design mapping', 'Anti-shine HD face prep']
  },

  // Grooming Services
  {
    id: 'groom-1',
    name: 'Architectural Beard Styling',
    description: 'Bespoke beard trimming and hot towel contour lining mapped to compliment your jawline geometry.',
    duration: '30 Mins',
    price: '₹450 onwards',
    category: 'grooming',
    features: ['Hot steam hydration infusion', 'Cold steel lining precision', 'Aura sandalwood beard oil']
  },
  {
    id: 'groom-2',
    name: 'Royal Charcoal Shave',
    description: 'The definitive masculine relaxation shave. Includes a double hot towel press, charcoal mask, and cold stone compression.',
    duration: '40 Mins',
    price: '₹600 onwards',
    category: 'grooming',
    features: ['Badger brush foaming', 'Straight razor lining', 'Soothing lavender aftershave balm']
  },

  // Nail Services
  {
    id: 'nail-1',
    name: 'Elite Manicure Care',
    description: 'Complete hands purification, gentle exfoliation, premium cuticle grooming, and hydrating butter massaging.',
    duration: '45 Mins',
    price: '₹950 onwards',
    category: 'nails',
    features: ['Epsom salt structural soak', 'Gentle walnut scrub', 'Moisture-rich wax seal']
  },
  {
    id: 'nail-2',
    name: 'Restorative Organic Pedicure',
    description: 'Advanced relaxing foot spa. Relieves stress while cleaning heels and standardizing pristine toenail shapes.',
    duration: '50 Mins',
    price: '₹1,200 onwards',
    category: 'nails',
    features: ['Rose petal bubbling bath', 'Heel smoothing filing', 'Warm stone trigger massage']
  }
];

const CATEGORIES = [
  { id: 'all', label: 'All Services', icon: Compass },
  { id: 'hair', label: 'Hair Care', icon: Scissors },
  { id: 'skin', label: 'Skin Couture', icon: Sparkles },
  { id: 'beauty', label: 'Beauty & Bridal', icon: Heart },
  { id: 'grooming', label: 'Grooming', icon: User },
  { id: 'nails', label: 'Nail Lounge', icon: Sparkles }
];

// Interactive 3D tilt Card component with golden mouse hover glow tracing
function TiltServiceCard({ service }: { service: Service }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ rotateX: 0, rotateY: 0 });
  const [highlightCoords, setHighlightCoords] = useState({ x: '50%', y: '50%' });
  const [hovered, setHovered] = useState(false);

  // Compute cursor coordinate position inside card relative to dimensions
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const box = cardRef.current.getBoundingClientRect();
    const width = box.width;
    const height = box.height;
    
    // Normalize coordinates from -0.5 to 0.5
    const normalizedX = (e.clientX - box.left) / width - 0.5;
    const normalizedY = (e.clientY - box.top) / height - 0.5;

    // Shift rotation rates based on layout
    const rotX = -normalizedY * 16; // Up to 16 deg tilt
    const rotY = normalizedX * 16;

    setCoords({ rotateX: rotX, rotateY: rotY });

    // Track coordinates for the glowing spot leak reflectively
    const leftPx = e.clientX - box.left;
    const topPx = e.clientY - box.top;
    setHighlightCoords({ x: `${leftPx}px`, y: `${topPx}px` });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setCoords({ rotateX: 0, rotateY: 0 });
  };

  const handleBookingTrigger = () => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      // Auto select service in booking form if possible, then scroll
      const selectElement = document.getElementById('booking-service-select') as HTMLSelectElement;
      if (selectElement) {
        selectElement.value = service.id;
        // Trigger synthetic change event for React form state tracking
        const event = new Event('change', { bubbles: true });
        selectElement.dispatchEvent(event);
      }
      const top = bookingSection.offsetTop - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={handleBookingTrigger}
      style={{
        transform: `perspective(1000px) rotateX(${coords.rotateX}deg) rotateY(${coords.rotateY}deg)`,
        transition: hovered ? 'transform 0.08s cubic-bezier(0.25, 1, 0.5, 1)' : 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="p-[1px] rounded-3xl bg-gradient-to-br from-white/10 to-transparent flex cursor-pointer relative h-full select-none overflow-hidden group shadow-[0_15px_35px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_45px_rgba(212,175,55,0.15)] hover:border-[#D4AF37]/35 transition-all duration-500"
    >
      {/* Golden Glowing Tracer follows cursor on hover */}
      <div 
        className="absolute w-64 h-64 rounded-full bg-[radial-gradient(circle,#D4AF37_0%,transparent_75%)] pointer-events-none opacity-0 group-hover:opacity-15 blur-2xl transition-opacity duration-300"
        style={{
          left: highlightCoords.x,
          top: highlightCoords.y,
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* The main card layout */}
      <div className="bg-zinc-950/75 backdrop-blur-xl rounded-[23px] p-8 flex flex-col justify-between w-full h-full relative">
        
        {/* Top Segment */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <span className="font-mono text-[9px] tracking-widest text-[#D4AF37] uppercase border border-[#D4AF37]/20 rounded-full px-3 py-1 bg-black/40">
              {service.category}
            </span>
            <span className="font-mono text-[11px] text-zinc-400 font-light">
              {service.duration}
            </span>
          </div>

          <h3 className="font-sans text-xl font-light text-white mb-3 group-hover:text-[#D4AF37] transition-all">
            {service.name}
          </h3>

          <p className="text-zinc-400 font-light text-xs leading-relaxed mb-6">
            {service.description}
          </p>

          {/* Bulleted feature points */}
          <ul className="space-y-2 mb-8">
            {service.features.map((feature, i) => (
              <li key={i} className="flex items-center gap-2 text-zinc-400 text-xs font-light">
                <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom price bracket & booking link */}
        <div className="pt-4 border-t border-zinc-900 flex justify-between items-center mt-auto">
          <div>
            <span className="font-mono text-[9px] text-[#E6C76A]/45 uppercase block mb-0.5">
              INVESTMENT:
            </span>
            <span className="font-sans text-sm tracking-tight font-medium text-[#E6C76A]">
              {service.price}
            </span>
          </div>
          
          <button className="text-white group-hover:text-[#D4AF37] text-xs font-mono tracking-widest uppercase flex items-center gap-1.5 transition-colors cursor-pointer">
            BOOK 
            <span className="transform translate-x-0 group-hover:translate-x-1.5 transition-transform duration-300">→</span>
          </button>
        </div>

      </div>
    </div>
  );
}

export default function Services() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredServices = activeTab === 'all'
    ? SERVICES_DATA
    : SERVICES_DATA.filter(s => s.category === activeTab);

  return (
    <section 
      id="services" 
      className="py-24 md:py-32 relative bg-zinc-950/20"
    >
      {/* Background elegant grid flare */}
      <div className="absolute top-1/2 left-[5%] -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.03)_0%,transparent_75%)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16 select-none">
          <span className="font-mono text-xs tracking-[0.4em] text-[#D4AF37] uppercase mb-4">
            OUR CATALOGS
          </span>
          <h2 className="font-sans text-3xl md:text-5xl font-extralight tracking-tight text-white mb-6">
            Indulge In Luxury <br />
            <span className="font-serif italic font-normal text-[#D4AF37]">
              Bespoke Treatments
            </span>
          </h2>
          <div className="w-16 h-[1.5px] bg-[#D4AF37]/50 my-2" />
          <p className="text-zinc-400 font-light text-sm mt-3 leading-relaxed">
            Every ritual is adjusted dynamically to match your personalized genetic scalp, hair, skin, and nail requirements. We employ certified biological ingredients and world-class care brands.
          </p>
        </div>

        {/* Dynamic Category Sliders (Tablet Scrollable) */}
        <div className="flex items-center justify-center overflow-x-auto scroller-hide pb-4 mb-12 w-full max-w-4xl mx-auto px-2">
          <div className="p-1 rounded-full bg-black/60 border border-zinc-900/60 flex items-center md:gap-1.5 flex-nowrap w-fit relative shadow-inner">
            {CATEGORIES.map((tab) => {
              const IconComp = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 sm:px-6 py-2.5 rounded-full font-mono text-[11px] tracking-widest uppercase transition-all duration-300 flex items-center gap-2 cursor-pointer shrink-0 z-10 ${
                    isSelected 
                      ? 'text-black font-semibold bg-gradient-to-r from-[#D4AF37] to-[#E6C76A]' 
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    <IconComp className="w-3.5 h-3.5" />
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Grid */}
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch pt-2 w-full"
        >
          {filteredServices.map((service) => (
            <div
              className="h-full animate-fade-in"
              key={service.id}
            >
              <TiltServiceCard service={service} />
            </div>
          ))}
        </div>

        {/* Quick Custom Package Note */}
        <div className="mt-16 text-center select-none max-w-xl mx-auto p-6 rounded-2xl bg-zinc-950 border border-zinc-900">
          <p className="text-zinc-400 text-xs font-light">
            Need a custom combination of services for a private bridal party or grooming group? We offer customized packages with private parlor reservation options.
          </p>
          <button 
            onClick={() => {
              const element = document.getElementById('booking');
              if (element) {
                const top = element.offsetTop - 80;
                window.scrollTo({ top, behavior: 'smooth' });
              }
            }}
            className="text-[#D4AF37] hover:text-[#E6C76A] mt-2 text-xs font-mono tracking-wider uppercase font-semibold transition-colors cursor-pointer"
          >
            Inquire About Custom Packages →
          </button>
        </div>

      </div>
    </section>
  );
}
