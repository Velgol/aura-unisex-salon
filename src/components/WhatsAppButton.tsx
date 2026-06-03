import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show after load delay mimicking original dynamic delay
    const timer = setTimeout(() => {
      setVisible(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleWhatsApp = () => {
    const text = encodeURIComponent('Hello Aura Unisex Salon, I am visiting your website and would like to learn more about seat availabilities or book a session!');
    window.open(`https://wa.me/918904170567?text=${text}`, '_blank');
  };

  if (!visible) return null;

  return (
    <button
      onClick={handleWhatsApp}
      className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-[#25D366] text-white shadow-[0_10px_25px_rgba(37,211,102,0.4)] hover:shadow-[0_15px_30px_rgba(37,211,102,0.6)] cursor-pointer outline-none border border-white/10 group flex items-center justify-center transition-all duration-300 scale-100 hover:scale-105 active:scale-95"
      aria-label="Direct message Aura Salon on WhatsApp"
    >
      {/* Golden Pulse Ring around button */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping pointer-events-none group-hover:animate-none" />
      
      <MessageCircle className="w-6 h-6 fill-white text-[#25D366]" fill="#FFFFFF" />
      
      {/* Floating text badge hidden on mobile */}
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-out font-mono text-[10px] tracking-widest uppercase font-bold text-white whitespace-nowrap group-hover:ml-2 flex items-center">
        CHAT NOW
      </span>
    </button>
  );
}
