import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Canvas3D from './Canvas3D'; // <-- Import the 3D Canvas

export default function Hero() {
  const contentRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(contentRef.current.children, 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 2 }
    );
  }, []);

  return (
    // Make sure overflow is hidden so the 3D model doesn't break page width
    <section className="relative w-full h-screen flex flex-col justify-center px-8 md:px-16 mx-auto overflow-hidden">
      
      {/* The 3D Element (Placed absolutely via its own internal styling) */}
      <Canvas3D />

      {/* The Text Content - Wrapped in a relative z-10 div to stay above the canvas */}
      <div ref={contentRef} className="relative z-10 max-w-7xl w-full mx-auto pointer-events-auto">
        <span className="text-[var(--color-studio-gold)] uppercase tracking-[0.3em] text-xs font-bold mb-6 block">
          Bhopal's Premier Tattoo Studio
        </span>
        
        <h1 className="font-display text-6xl md:text-[7rem] font-bold tracking-tight leading-[0.95] mb-8 text-white uppercase mix-blend-difference">
          Permanent Ink.<br />
          <span 
            className="text-transparent" 
            style={{ WebkitTextStroke: '2px rgba(255, 255, 255, 0.8)' }}
          >
            Impeccable Craft.
          </span>
        </h1>
        
        <p className="font-sans text-lg text-[#888888] max-w-xl mb-12 leading-relaxed">
          Art Skin Studio brings world-class tattoo artistry to the heart of Madhya Pradesh. We don't just etch designs; we tell your story on skin.
        </p>
        
        <div className="flex flex-wrap gap-6">
          <button className="bg-[var(--color-studio-gold)] text-black px-10 py-5 text-sm font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300">
            Book Consultation
          </button>
          <button className="border border-white/20 px-10 py-5 text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors duration-300">
            Explore Gallery
          </button>
        </div>
      </div>
    </section>
  );
}