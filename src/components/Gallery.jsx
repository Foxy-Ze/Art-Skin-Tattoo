import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
  { 
    id: 1, 
    title: 'Hyper Realism', 
    category: 'Portrait', 
    img: '/Potraits/Hyper realism.jpg', 
    aspect: 'aspect-[3/4]' 
  },
  { 
    id: 2, 
    title: 'Geometric', 
    category: 'Tribal', 
    img: '/Potraits/Geometric.jpg', 
    aspect: 'aspect-square' 
  },
  { 
    id: 3, 
    title: 'Fine Line Floral', 
    category: 'Minimalist', 
    img: '/Potraits/Fine line floral.jpg', 
    aspect: 'aspect-[4/5]' 
  },
  { 
    id: 4, 
    title: 'Japanese Traditional', 
    category: 'Color', 
    img: '/Potraits/Japanese Traditional.jpg', 
    aspect: 'aspect-[3/4]' 
  },
  { 
    id: 5, 
    title: 'Abstract Blackwork', 
    category: 'Custom', 
    img: '/Potraits/Abstract blackwork.jpg', 
    aspect: 'aspect-square' 
  },
  { 
    id: 6, 
    title: 'Script & Lettering', 
    category: 'Fine-Line', 
    img: '/Potraits/Script & Lettering.jpg', 
    aspect: 'aspect-[4/5]' 
  },
];

export default function Gallery() {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Grab all elements with the 'gallery-item' class
    const items = gsap.utils.toArray('.gallery-item');

    // Create the scroll-triggered stagger animation
    gsap.fromTo(items, 
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%', // Animation starts when the top of the section hits 75% down the viewport
          toggleActions: 'play none none none',
        }
      }
    );

    // Cleanup to prevent memory leaks in React
    return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full py-32 px-8 md:px-16 max-w-7xl mx-auto z-10 bg-[var(--color-studio-black)]">
      
      {/* Section Header */}
      <div className="mb-16 md:flex justify-between items-end">
        <div>
          <span className="text-[var(--color-studio-gold)] uppercase tracking-[0.3em] text-xs font-bold mb-4 block">
            The Portfolio
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tight">
            Curated <span className="text-[var(--color-studio-slate)] text-stroke-white" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.8)' }}>Masterpieces</span>
          </h2>
        </div>
        <div className="mt-6 md:mt-0">
          <p className="text-[#888888] max-w-sm text-sm">
            From Arera Colony to MP Nagar, we deliver unparalleled custom artwork across Bhopal. Explore our recent healed and fresh pieces.
          </p>
        </div>
      </div>

      {/* Masonry Grid */}
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {galleryItems.map((item) => (
          <div
            key={item.id}
            className={`gallery-item relative group overflow-hidden bg-[var(--color-studio-slate)] ${item.aspect} w-full break-inside-avoid cursor-pointer opacity-0`}
          >
            {/* High-Res Image */}
            <img 
              src={item.img} 
              alt={item.title} 
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105 group-hover:opacity-60"
            />
            
            {/* Hover Overlay Details */}
            <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/90 via-black/30 to-transparent">
              <span className="text-[var(--color-studio-gold)] text-xs font-bold tracking-widest uppercase mb-1 drop-shadow-md">
                {item.category}
              </span>
              <h3 className="text-white font-display text-xl uppercase tracking-wide drop-shadow-lg">
                {item.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* View All CTA */}
      <div className="mt-16 flex justify-center">
        <button className="group flex items-center gap-4 border-b border-[var(--color-studio-gold)] pb-2 text-sm font-bold uppercase tracking-widest hover:text-[var(--color-studio-gold)] transition-colors">
          View Full Archive
          <span className="transform group-hover:translate-x-2 transition-transform">→</span>
        </button>
      </div>

    </section>
  );
}