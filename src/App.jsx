import { useState } from 'react';
import Preloader from './components/Preloader';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Philosophy from './components/Philosophy';
import Booking from './components/Booking';
import Footer from './components/Footer';

function App() {
  const [isPreloading, setIsPreloading] = useState(true);

  return (
    <main className="relative w-full min-h-screen bg-[var(--color-studio-black)] text-white selection:bg-[var(--color-studio-gold)] selection:text-black">
      
      {isPreloading && <Preloader onComplete={() => setIsPreloading(false)} />}
      
      <Hero />
      <Gallery />
      <Booking />
      <Philosophy />
      <Footer />
      {/* Background ambient gradient to add depth */}
      <div className="fixed top-0 right-0 w-[800px] h-[800px] bg-[var(--color-studio-slate)]/40 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none z-0" />
      
    </main>
  );
}

export default App;