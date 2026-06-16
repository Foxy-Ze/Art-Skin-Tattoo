import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const loaderRef = useRef(null);
  const bottleRef = useRef(null);
  const inkSplatRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        // Smoothly fade out the loader wrapper to reveal the Hero underneath
        gsap.to(loaderRef.current, { opacity: 0, duration: 0.5, onComplete });
      }
    });

    // 1. Initial State setup
    // We add a slight rotation to the bottle for a more natural drop
    gsap.set(bottleRef.current, { y: '-100vh', rotation: 15 });
    gsap.set(inkSplatRef.current, { scale: 0, opacity: 0 });

    // 2. The Fall
    tl.to(bottleRef.current, {
      y: '0vh',
      rotation: 0,
      duration: 1.2,
      ease: 'bounce.out',
    })
    // Simulate overhead studio light flickering from the impact
    .to(loaderRef.current, { backgroundColor: '#262626', duration: 0.1, yoyo: true, repeat: 1 }, '-=0.2')
    
    // 3. The Smash & Ink Flood
    // Bottle disappears, SVG splat immediately scales up to 150x to flood the entire screen
    .to(bottleRef.current, { scale: 0, opacity: 0, duration: 0.1 }, 'smash')
    .to(inkSplatRef.current, {
      opacity: 1,
      scale: 150, 
      duration: 1.5,
      ease: 'power4.inOut'
    }, 'smash');

    return () => tl.kill();
  }, [onComplete]);

  return (
    <div 
      ref={loaderRef} 
      // We set the background slightly lighter (slate) so the black ink explosion is visible
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-studio-slate)] overflow-hidden"
    >
      {/* Dramatic Overhead Volumetric Light Ray */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[500px] bg-gradient-to-b from-white/10 to-transparent blur-3xl pointer-events-none" />
      
      {/* The Ink Splat (Fills with #0D0D0D to perfectly match the Hero section background) */}
      <svg 
        ref={inkSplatRef}
        className="absolute z-10 w-24 h-24 pointer-events-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
      >
        <path 
          fill="#0D0D0D" 
          d="M49.2,15.3c-7.5-1.1-15.6,2.1-19.4,8.5c-3.5,5.9-1.9,13.6-4.5,19.8c-2.8,6.8-9.8,11.3-12.2,18.3 c-2.4,7.2,0.6,16,6.8,20.5c6.6,4.8,15.6,5.1,23.5,3.7c8.5-1.5,16.5-6.1,24.3-9.5c7.2-3.1,15.5-5.2,19.6-11.7 c4-6.3,3.3-14.8,0.2-21.3c-3-6.1-8.5-10.7-12.8-16.1C70,21.5,63.4,14.8,56.1,13.4C53.8,13,51.5,15.7,49.2,15.3z"
        />
      </svg>

      {/* Mockup Tattoo Ink Bottle Asset */}
      <div 
        ref={bottleRef}
        className="relative z-20 w-16 h-32 bg-[var(--color-studio-gold)] rounded-t-full rounded-b-md flex items-center justify-center text-black font-display font-bold tracking-widest text-xs shadow-[0_0_30px_rgba(255,184,0,0.4)]"
      >
        INK
      </div>
    </div>
  );
}