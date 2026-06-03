import React, { useState, useRef, useEffect } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';
import { GalleryItem } from '../types';

const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Warm Honey Balayage & Waves',
    category: 'hair',
    imageUrl: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800',
    beforeImageUrl: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&q=80&w=800', // Flat copper
    description: 'Bespoke hand-painted highlights, transitioning from deep dark chocolate to luminous honey gold waves.'
  },
  {
    id: 'gal-2',
    title: 'Glass Renewal Royal Facial',
    category: 'skin',
    imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13df793f1a?auto=format&fit=crop&q=80&w=800',
    beforeImageUrl: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800', // Dull skin
    description: 'Deep micro-hydration facial resulting in completely plump, poreless, and highly glowing skin finish.'
  },
  {
    id: 'gal-3',
    title: 'Royal Bridal Gold Couture Lift',
    category: 'beauty',
    imageUrl: 'https://images.unsplash.com/photo-1594744803329-e58b31de215f?auto=format&fit=crop&q=80&w=800',
    description: 'Pristine traditional bridal makeup combining ultra-weight HD foundation bases with deep golden eye highlights.'
  },
  {
    id: 'gal-4',
    title: 'Emerald Glass Gel Extensions',
    category: 'nails',
    imageUrl: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800',
    description: 'Precision sculpted acrylic gel extensions styled with emerald chrome coatings and luxury foil overlays.'
  },
  {
    id: 'gal-5',
    title: 'Fade Outline & Beard Frame',
    category: 'grooming',
    imageUrl: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=800',
    description: 'Razor-sharp skin fade coupled with a perfectly drafted beard line and hot-oil moisturizing conditioner.'
  },
  {
    id: 'gal-6',
    title: 'Platinum Keratin Reconstruction',
    category: 'hair',
    imageUrl: 'https://images.unsplash.com/photo-1605497746445-97d1b0a9eead?auto=format&fit=crop&q=80&w=800',
    beforeImageUrl: 'https://images.unsplash.com/photo-1595959183075-c1d0a161b99a?auto=format&fit=crop&q=80&w=800', // Extremely frizzy
    description: 'Full strand protein restoration transforming completely dehydrated, broken hair into straight, silky fluid rods.'
  }
];

const FILTER_TABS = [
  { id: 'all', label: 'All Work' },
  { id: 'hair', label: 'Hair Sculpting' },
  { id: 'skin', label: 'Skin Glow' },
  { id: 'beauty', label: 'Bridal & Makeup' },
  { id: 'nails', label: 'Nail Lounge' },
  { id: 'transformations', label: 'Before & Afters' }
];

// Interactive Before & After comparative slider card
function BeforeAfterSlider({ item }: { item: GalleryItem }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Compute slide offset percentage based on mouse movement relative to container box
  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[320px] rounded-3xl overflow-hidden shadow-2xl border border-zinc-900 select-none"
    >
      {/* After Image Container (Primary Base) */}
      <img 
        src={item.imageUrl} 
        alt={`${item.title} (After)`} 
        className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
        referrerPolicy="no-referrer"
      />
      
      {/* Before Image Container (Clipped Overlay) */}
      <div 
        className="absolute top-0 left-0 h-full overflow-hidden pointer-events-none border-r border-[#D4AF37]/45"
        style={{ width: `${sliderPosition}%` }}
      >
        <img 
          src={item.beforeImageUrl} 
          alt={`${item.title} (Before)`} 
          className="absolute top-0 left-0 h-full object-cover pointer-events-none filter grayscale-50"
          style={{ width: containerRef.current?.getBoundingClientRect().width || 400 }}
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Floating Category Tag overlays */}
      <span className="absolute bottom-4 left-4 z-10 font-mono text-[8px] tracking-widest text-[#0C0C0C] uppercase font-bold bg-[#E6C76A]/90 px-3 py-1 rounded-full pointer-events-none">
        BEFORE COMPARED
      </span>
      <span className="absolute bottom-4 right-4 z-10 font-mono text-[8px] tracking-widest text-white uppercase font-bold bg-[#0C0C0C]/80 border border-[#D4AF37]/30 px-3 py-1 rounded-full pointer-events-none">
        AURA AFTER GLOW
      </span>

      {/* Touch drag handles (Custom Glass Knob representation) */}
      <div 
        className="absolute top-0 bottom-0 z-20 w-1 flex items-center justify-center cursor-ew-resize"
        style={{ left: `${sliderPosition}%` }}
        onMouseDown={() => setIsDragging(true)}
        onTouchStart={() => setIsDragging(true)}
      >
        {/* The Golden circular slider button */}
        <div className="w-10 h-10 rounded-full bg-[#0C0C0C] border-2 border-[#D4AF37] flex items-center justify-center shadow-lg active:scale-110 transition-transform relative shrink-0">
          <RefreshCw className="w-4 h-4 text-[#D4AF37] animate-spin" style={{ animationDuration: '40s' }} />
        </div>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [activeTab, setActiveTab] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = GALLERY_DATA.filter((item) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'transformations') return !!item.beforeImageUrl;
    return item.category === activeTab;
  });

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1);
    }
  };

  return (
    <section 
      id="gallery" 
      className="py-24 md:py-32 relative bg-black/40"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16 select-none">
          <span className="font-mono text-xs tracking-[0.4em] text-[#D4AF37] uppercase mb-4">
            VISUAL PORTFOLIO
          </span>
          <h2 className="font-sans text-3xl md:text-5xl font-extralight tracking-tight text-white mb-6">
            Witness Breathtaking <br />
            <span className="font-serif italic font-normal text-[#D4AF37]">
              Transformations
            </span>
          </h2>
          <div className="w-16 h-[1.5px] bg-[#D4AF37]/50 my-2" />
          <p className="text-zinc-400 font-light text-sm mt-3 leading-relaxed">
            Take a look at the real, untampered hair structures, crisp beard sculpting, couture bridal foundations, and glass nail designs completed at Aura. Pure artistry speak for itself.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex items-center justify-center overflow-x-auto scroller-hide pb-4 mb-12 w-full max-w-2xl mx-auto px-2">
          <div className="p-1 rounded-full bg-zinc-950 border border-zinc-900 flex items-center gap-1 flex-nowrap w-fit shrink-0">
            {FILTER_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2.5 rounded-full font-mono text-[10px] tracking-widest uppercase transition-all duration-350 cursor-pointer shrink-0 ${
                    isSelected ? 'bg-[#D4AF37] text-black font-semibold' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch pt-2"
        >
          {filteredItems.map((item, index) => {
            const hasBeforeAfter = !!item.beforeImageUrl;
            
            if (hasBeforeAfter && (activeTab === 'transformations' || activeTab === 'all')) {
              return (
                <div
                  key={item.id}
                  className="flex flex-col gap-3"
                >
                  <BeforeAfterSlider item={item} />
                  <div className="text-left px-2">
                    <h4 className="font-sans text-sm font-medium text-white group-hover:text-[#D4AF37] transition-all">
                      {item.title}
                    </h4>
                    <p className="text-zinc-500 font-light text-xs mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={item.id}
                className="group flex flex-col gap-3 cursor-pointer"
                onClick={() => setLightboxIndex(index)}
              >
                {/* Image Grid Box */}
                <div className="relative h-[320px] rounded-3xl overflow-hidden border border-zinc-900 shadow-xl group">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Dark Glass hover reveal screen */}
                  <div className="absolute inset-0 bg-[#0C0C0C]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 backdrop-blur-sm">
                    <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <Maximize2 className="w-8 h-8 text-[#D4AF37] mx-auto mb-3" strokeWidth={1.5} />
                      <span className="font-mono text-[9px] tracking-[0.3em] text-[#D4AF37] uppercase block mb-1">
                        VIEW RESOLUTION
                      </span>
                      <h4 className="font-sans text-lg font-light text-white">
                        {item.title}
                      </h4>
                    </div>
                  </div>
                </div>

                <div className="text-left px-2">
                  <span className="font-mono text-[8px] tracking-[0.2em] text-[#D4AF37] uppercase mb-1 block">
                    {item.category}
                  </span>
                  <h4 className="font-sans text-sm font-medium text-white group-hover:text-[#D4AF37] transition-all">
                    {item.title}
                  </h4>
                  <p className="text-zinc-500 font-light text-xs mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Widescreen Lightbox Overlay modal */}
        {lightboxIndex !== null && filteredItems[lightboxIndex] && (
          <div
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-[#0C0C0C]/95 backdrop-blur-lg flex items-center justify-center p-6 select-none transition-all duration-300 animate-fade-in"
          >
            {/* Close Button */}
            <button 
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 text-white hover:text-[#D4AF37] hover:bg-white/15 transition-all z-50 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Controls */}
            <button 
              onClick={handlePrev} 
              className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 border border-white/5 text-white hover:text-[#D4AF37] hover:border-[#D4AF37]/50 hover:bg-black/80 transition-all z-10 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button 
              onClick={handleNext} 
              className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 border border-white/5 text-white hover:text-[#D4AF37] hover:border-[#D4AF37]/50 hover:bg-black/80 transition-all z-10 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Central Box */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[85vh] flex flex-col rounded-3xl bg-zinc-950 border border-white/5 shadow-2xl overflow-hidden w-full m-auto transform scale-100 transition-transform duration-300"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 h-full">
                
                {/* Left Column (Image) */}
                <div className="md:col-span-8 flex items-center justify-center bg-black min-h-[300px] md:min-h-[500px]">
                  <img 
                    src={filteredItems[lightboxIndex]?.imageUrl || ''} 
                    alt={filteredItems[lightboxIndex]?.title || ''} 
                    className="max-h-[75vh] w-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Right Column (Meta description) */}
                <div className="md:col-span-4 p-8 flex flex-col justify-between bg-zinc-950/95 text-left border-t md:border-t-0 md:border-l border-zinc-900/60 h-full">
                  <div>
                    <span className="font-mono text-[9px] tracking-[0.25em] text-[#D4AF37] uppercase mb-2 block">
                      EXHIBITION POST — {filteredItems[lightboxIndex]?.category || ''}
                    </span>
                    <h3 className="font-sans text-2xl font-light text-white mb-4 leading-snug">
                      {filteredItems[lightboxIndex]?.title || ''}
                    </h3>
                    <p className="text-zinc-400 font-light text-xs leading-relaxed mb-6">
                      {filteredItems[lightboxIndex]?.description || ''}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-zinc-900 mt-20">
                    <button
                      onClick={() => {
                        setLightboxIndex(null);
                        const element = document.getElementById('booking');
                        if (element) {
                          const top = element.offsetTop - 80;
                          window.scrollTo({ top, behavior: 'smooth' });
                        }
                      }}
                      className="w-full py-3 bg-gradient-to-r from-[#D4AF37] to-[#E6C76A] hover:bg-[#E6C76A] text-black font-mono text-[10px] tracking-widest uppercase font-bold text-center rounded-xl transition-all duration-300 cursor-pointer shadow-lg"
                    >
                      RESERVE BALANCING CUT
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
