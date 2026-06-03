import React, { useState, useEffect, useRef } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Testimonial } from '../types';

const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Priya Narayanan',
    rating: 5,
    text: 'Aura Unisex Salon rearranged my hairs completely! The pro-keratin infusion therapy smoothened my fuzzy locks. After 3 months my hair is still fluid, soft and sparkling. The director stylist is highly knowledgeable. Worth every single rupee!',
    service: 'Pro-Keratin Infusion Therapy',
    date: '2 WEEKS AGO',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'test-2',
    name: 'Rohan Sharma',
    rating: 5,
    text: 'Absolutely the best beard sculpting and fade experience in Bengaluru. The sandalwood hot press towel shaving is highly relaxing. They analyze your jaw alignment before lifting a razor. Highly clinical, hygienic, and professional hygiene standards.',
    service: 'Architectural Beard Styling',
    date: '3 WEEKS AGO',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'test-3',
    name: 'Sneha Gowda',
    rating: 5,
    text: 'Got my emerald chrome gel extension nails done for my sister’s reception. The cuticle execution is completely immaculate. I am getting endless compliments on the details. The private nail lounge has a relaxing, high-end, five-star hotel atmosphere!',
    service: 'Couture Nail extensions',
    date: '1 MONTH AGO',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'test-4',
    name: 'Vikram Hegde',
    rating: 5,
    text: 'Aura is affordable luxury at its finest. The Gold facials completely erased my sun tans and refreshed my tired skin. The staff treated me like royalty from the loading desk to exit. Five stars consistently!',
    service: 'Dermal Pore Cleanup & Gold Facial',
    date: '1 MONTH AGO',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150'
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const autoPlayRef = useRef<(() => void) | null>(null);

  const prevSlide = () => {
    setCurrentIndex(prev => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex(prev => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    autoPlayRef.current = nextSlide;
  });

  // Safe non-flickering slider intervals
  useEffect(() => {
    const play = () => {
      if (autoPlayRef.current && !isHovered) {
        autoPlayRef.current();
      }
    };
    const interval = setInterval(play, 6500); // 6.5s auto advance for premium relaxed reading
    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <section 
      id="testimonials" 
      className="py-24 md:py-32 relative overflow-hidden bg-[#0C0C0C]"
    >
      {/* Decorative luxury lines */}
      <div className="absolute top-0 right-1/4 left-1/4 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16 select-none">
          <span className="font-mono text-xs tracking-[0.4em] text-[#D4AF37] uppercase mb-4">
            CLIENT OPINIONS
          </span>
          <h2 className="font-sans text-3xl md:text-5xl font-extralight tracking-tight text-white mb-6">
            Words Of Love From <br />
            <span className="font-serif italic font-normal text-[#D4AF37]">
              Our Patrons
            </span>
          </h2>
          <div className="w-16 h-[1.5px] bg-[#D4AF37]/50 my-2" />
        </div>

        {/* Carousel Framework */}
        <div 
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Main testimonial Display box */}
          <div className="p-[1px] rounded-3xl bg-zinc-900/60 border border-zinc-900 bg-gradient-to-br from-white/10 to-transparent shadow-2xl relative overflow-hidden min-h-[300px]">
            <div className="bg-zinc-950/75 backdrop-blur-xl rounded-[23px] p-8 md:p-12 text-left relative flex flex-col md:flex-row gap-8 items-center h-full">
              
              <Quote className="absolute top-8 right-8 w-16 h-16 text-zinc-900/50 strokeWidth={1} pointer-events-none" />

              {/* Left Profile Avatar */}
              <div className="shrink-0 flex flex-col items-center select-none text-center">
                <div className="w-20 h-20 rounded-full border-2 border-[#D4AF37]/65 overflow-hidden p-1 bg-black shadow-lg">
                  <img 
                    src={TESTIMONIALS_DATA[currentIndex].avatarUrl} 
                    alt={TESTIMONIALS_DATA[currentIndex].name} 
                    className="w-full h-full object-cover rounded-full"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <h4 className="font-sans text-base font-light text-white mt-4">
                  {TESTIMONIALS_DATA[currentIndex].name}
                </h4>
                <span className="font-mono text-[9px] tracking-wide text-zinc-400 mt-1 uppercase">
                  {TESTIMONIALS_DATA[currentIndex].date}
                </span>
              </div>

              {/* Right Review Meta */}
              <div className="flex-1 flex flex-col justify-between h-full">
                <div>
                  {/* Glowing Star rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(TESTIMONIALS_DATA[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                    ))}
                  </div>

                  {/* Body text with custom font pairing */}
                  <p className="text-zinc-200 font-light text-sm md:text-base leading-relaxed mb-6 font-sans italic">
                    "{TESTIMONIALS_DATA[currentIndex].text}"
                  </p>
                </div>

                {/* Tagged Service Label */}
                <div className="pt-4 border-t border-zinc-900 w-full flex justify-between items-center bg-black/10 px-4 py-2 rounded-xl">
                  <span className="font-mono text-[9px] text-[#E6C76A] tracking-wider uppercase">
                    SERVICE RENDERED:
                  </span>
                  <span className="font-sans text-xs text-white">
                    {TESTIMONIALS_DATA[currentIndex].service}
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Quick Nav elements */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              className="p-3 rounded-full hover:bg-zinc-900/50 text-white hover:text-[#D4AF37] border border-zinc-900 hover:border-zinc-800 transition-all cursor-pointer shadow-md bg-zinc-950"
              aria-label="Previous Review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            {/* Slider track dots indicators */}
            <div className="flex items-center gap-1.5 px-3">
              {TESTIMONIALS_DATA.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx ? 'w-6 bg-[#D4AF37]' : 'w-1.5 bg-zinc-700'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="p-3 rounded-full hover:bg-zinc-900/50 text-white hover:text-[#D4AF37] border border-zinc-900 hover:border-zinc-800 transition-all cursor-pointer shadow-md bg-zinc-950"
              aria-label="Next Review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
