import React, { useState, lazy, Suspense } from 'react';
// Removed motion/react due to runtime compatibility issues
import PremiumLoader from './components/PremiumLoader';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import ReelsShowcase from './components/ReelsShowcase';
import SocialProof from './components/SocialProof';
import Testimonials from './components/Testimonials';
import BookAppointment from './components/BookAppointment';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

const ThreeCanvas = lazy(() => import('./components/ThreeCanvas'));

const checkWebGLSupport = () => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch (e) {
    return false;
  }
};

function CanvasFallback() {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#0C0C0C]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#0C0C0C_95%)] z-10 pointer-events-none" />
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-[#D4AF37]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-[#E6C76A]/3 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden bg-[#0C0C0C] opacity-40">
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.06)_0%,transparent_75%)] blur-2xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(100,105,241,0.04)_0%,transparent_75%)] blur-2xl" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.05)_0%,transparent_75%)] blur-3xl" />
        {/* Standard glowing particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-amber-400 opacity-20 filter blur-[1px] animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 2}px`,
              height: `${Math.random() * 3 + 2}px`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${Math.random() * 6 + 5}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [hasWebGL] = useState(() => checkWebGLSupport());

  return (
    <div className="relative min-h-screen bg-[#0C0C0C] text-white selection:bg-[#D4AF37]/35 selection:text-white overflow-x-hidden font-sans">
      
      {/* 1. Cinematic Luxury Loading Sequel */}
      <PremiumLoader onComplete={() => setLoading(false)} />

      {/* 2. Full-scale Interactive 3D Canvas fixed backdrop element */}
      {/* Backed up by standard high contrast radial gradients if loading or error */}
      {!loading ? (
        hasWebGL ? (
          <ErrorBoundary fallback={<CanvasFallback />}>
            <Suspense fallback={<CanvasFallback />}>
              <ThreeCanvas />
            </Suspense>
          </ErrorBoundary>
        ) : (
          <CanvasFallback />
        )
      ) : null}

      {/* 3. Primary HTML structural layout */}
      {!loading && (
        <div
          className="relative z-10 w-full transition-opacity duration-1000 ease-out opacity-100"
        >
          {/* Elegant Header Module */}
          <Navbar />

          {/* Content Portals */}
          <main>
            <Hero />
            <About />
            <Services />
            <WhyChooseUs />
            <Gallery />
            <ReelsShowcase />
            <SocialProof />
            <Testimonials />
            <BookAppointment />
            <Contact />
          </main>

          {/* Core Footer */}
          <Footer />

          {/* Floating Client Touchpoints */}
          <WhatsAppButton />
        </div>
      )}

    </div>
  );
}
