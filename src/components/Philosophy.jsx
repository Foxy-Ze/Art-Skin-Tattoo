export default function Philosophy() {
  const pillars = [
    {
      num: "01",
      title: "Clinical Precision",
      desc: "Your health is non-negotiable. We operate under strict hospital-grade sterilization protocols. 100% single-use needles, premium vegan inks, and a pristine environment."
    },
    {
      num: "02",
      title: "Original Concepts",
      desc: "No Pinterest copy-pasting. Every piece is custom-sketched by our resident artists to flow flawlessly with your body's natural contours. You get art, not a stamp."
    },
    {
      num: "03",
      title: "The Experience",
      desc: "Getting tattooed shouldn't feel like a back-alley clinic. Our Bhopal studio is a calm, creatively inspiring lounge designed to keep you relaxed and focused during your session."
    }
  ];

  return (
    <section className="relative w-full py-32 px-8 md:px-16 max-w-7xl mx-auto z-10 bg-[var(--color-studio-black)] border-t border-white/10">
      
      {/* Header Section */}
      <div className="mb-20 md:flex justify-between items-end gap-12">
        <div className="md:w-1/2">
          <span className="text-[var(--color-studio-gold)] uppercase tracking-[0.3em] text-xs font-bold mb-4 block">
            Our Standard
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tight text-white leading-none">
            Not Just Ink.<br />
            <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.8)' }}>
              A Ritual.
            </span>
          </h2>
        </div>
        <div className="md:w-1/2 mt-8 md:mt-0">
          <p className="text-lg text-[#888888] font-sans leading-relaxed">
            We are elevating the craft in Madhya Pradesh. Art Skin Studio is built on three uncompromising pillars that guarantee a world-class outcome every time you sit in the chair.
          </p>
        </div>
      </div>

      {/* The 3-Pillar Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-white/10">
        {pillars.map((pillar, index) => (
          <div 
            key={pillar.num}
            // UPDATE 1: Changed hover:bg to md:hover:bg so the background only shifts on desktop
            className={`p-10 md:p-14 bg-[var(--color-studio-slate)] md:hover:bg-[#1a1a1a] transition-colors duration-500 flex flex-col justify-between group ${
              index !== 2 ? 'border-b md:border-b-0 md:border-r border-white/10' : ''
            }`}
          >
            <div>
              <span 
                // UPDATE 2: Solid gold by default. Transparent ONLY on medium screens and up (md:text-transparent). 
                // Hover effect ONLY applied on medium screens and up (md:group-hover:text-[...]).
                className="text-5xl font-display font-bold text-[var(--color-studio-gold)] md:text-transparent md:group-hover:text-[var(--color-studio-gold)] transition-colors duration-500 mb-8 block" 
                style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}
              >
                {pillar.num}
              </span>
              <h3 className="text-2xl font-display font-bold uppercase tracking-wide text-white mb-4">
                {pillar.title}
              </h3>
            </div>
            <p className="text-[#888888] text-sm leading-relaxed mt-12">
              {pillar.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Local Anchor Tag */}
      <div className="mt-20 text-center">
        <div className="inline-block border border-[var(--color-studio-gold)] text-[var(--color-studio-gold)] px-6 py-2 text-xs font-bold uppercase tracking-widest">
          Proudly Serving Bhopal, MP
        </div>
      </div>

    </section>
  );
}