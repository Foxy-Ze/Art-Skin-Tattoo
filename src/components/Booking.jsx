import { useState } from 'react';

export default function Booking() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ date: '', time: '', style: '', description: '', name: '', phone: '' });

  const availableDates = ['Oct 24', 'Oct 25', 'Oct 28', 'Oct 29'];
  const availableTimes = ['11:00 AM', '2:00 PM', '5:00 PM'];
  const tattooStyles = ['Hyper-Realism', 'Fine-Line', 'Tribal / Geometric', 'Custom Idea'];

  const handleNext = () => setStep((prev) => prev + 1);
  const handleSubmit = (e) => { e.preventDefault(); setStep(4); };

  return (
    <section className="relative w-full py-32 px-8 md:px-16 max-w-7xl mx-auto z-10 border-t border-white/10">
      
      {/* 2-COLUMN ARCHITECTURAL GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* LEFT COLUMN: Sticky Context & Typography */}
        <div className="lg:col-span-5 sticky top-32">
          <span className="text-[var(--color-studio-gold)] uppercase tracking-[0.3em] text-xs font-bold mb-4 block">
            Secure Your Spot
          </span>
          <h2 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-white mb-8 leading-[0.9]">
            Request a <br />
            <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.8)' }}>Session</span>
          </h2>
          <p className="text-[#888888] text-lg mb-8 leading-relaxed max-w-sm">
            Our books are currently open for the upcoming quarter. Submit your concept, and our lead artist will contact you to finalize the design.
          </p>
          
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-3 border border-white/10 px-6 py-4 bg-[#111]">
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
             <span className="text-xs uppercase tracking-widest font-bold text-white">Accepting New Clients</span>
          </div>
        </div>

        {/* RIGHT COLUMN: The Booking Terminal */}
        <div className="lg:col-span-7 bg-[var(--color-studio-slate)] border border-white/10 p-8 md:p-12 relative overflow-hidden shadow-2xl">
          
          {/* Progress Indicator */}
          {step < 4 && (
            <div className="flex justify-between mb-12 relative before:absolute before:top-1/2 before:left-0 before:w-full before:h-[1px] before:bg-white/10 before:-z-10">
              {[1, 2, 3].map((num) => (
                <div 
                  key={num} 
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold font-display transition-colors duration-500 ${
                    step >= num ? 'bg-[var(--color-studio-gold)] text-black' : 'bg-[#0D0D0D] text-[#888888] border border-white/20'
                  }`}
                >
                  {num}
                </div>
              ))}
            </div>
          )}

          {/* STEP 1: Date & Time */}
          {step === 1 && (
            <div className="animate-fade-in">
              <h3 className="text-2xl font-display uppercase tracking-wide mb-8">1. Select Availability</h3>
              
              <div className="mb-8">
                <label className="block text-xs uppercase tracking-widest text-[#888888] mb-4">Available Dates</label>
                <div className="flex gap-3 flex-wrap">
                  {availableDates.map((date) => (
                    <button 
                      key={date} onClick={() => setFormData({...formData, date})}
                      className={`px-8 py-4 text-sm font-bold tracking-wider transition-colors ${formData.date === date ? 'bg-white text-black' : 'border border-white/20 text-[#888888] hover:border-white hover:text-white'}`}
                    >
                      {date}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-10">
                <label className="block text-xs uppercase tracking-widest text-[#888888] mb-4">Time Slot</label>
                <div className="flex gap-3 flex-wrap">
                  {availableTimes.map((time) => (
                    <button 
                      key={time} onClick={() => setFormData({...formData, time})}
                      className={`px-8 py-4 text-sm font-bold tracking-wider transition-colors ${formData.time === time ? 'bg-white text-black' : 'border border-white/20 text-[#888888] hover:border-white hover:text-white'}`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleNext} disabled={!formData.date || !formData.time}
                className="w-full bg-[var(--color-studio-gold)] text-black py-5 font-bold uppercase tracking-widest disabled:opacity-50 hover:bg-white transition-colors"
              >
                Continue to Design
              </button>
            </div>
          )}

          {/* STEP 2: Tattoo Details */}
          {step === 2 && (
            <div className="animate-fade-in">
              <h3 className="text-2xl font-display uppercase tracking-wide mb-8">2. Design Concept</h3>
              
              <div className="mb-6">
                <label className="block text-xs uppercase tracking-widest text-[#888888] mb-4">Primary Style</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tattooStyles.map((style) => (
                    <button 
                      key={style} onClick={() => setFormData({...formData, style})}
                      className={`px-6 py-5 text-left text-sm font-bold tracking-wider transition-colors ${formData.style === style ? 'bg-white text-black' : 'border border-white/20 text-[#888888] hover:border-white hover:text-white'}`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-10">
                <label className="block text-xs uppercase tracking-widest text-[#888888] mb-4">Vision & Placement</label>
                <textarea 
                  rows="3" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Describe your idea, placement, or reference elements..."
                  className="w-full bg-[#0D0D0D] border border-white/20 p-5 text-white placeholder:text-[#444] focus:outline-none focus:border-[var(--color-studio-gold)] transition-colors resize-none"
                />
              </div>

              <div className="flex gap-4">
                <button onClick={() => setStep(1)} className="w-1/3 border border-white/20 py-5 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors">Back</button>
                <button onClick={handleNext} disabled={!formData.style && formData.description.trim().length < 3} className="w-2/3 bg-[var(--color-studio-gold)] text-black py-5 font-bold uppercase tracking-widest disabled:opacity-50 hover:bg-white transition-colors">Final Details</button>
              </div>
            </div>
          )}

          {/* STEP 3 & 4 (Unchanged, they just adapt to the new container) */}
          {/* ... Keep your existing Step 3 and Step 4 code here ... */}

          {step === 3 && (
            <form onSubmit={handleSubmit} className="animate-fade-in">
              <h3 className="text-2xl font-display uppercase tracking-wide mb-8">3. Client Details</h3>
              <div className="space-y-6 mb-10">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#888888] mb-3">Full Name</label>
                  <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-[#0D0D0D] border border-white/20 p-5 text-white focus:outline-none focus:border-[var(--color-studio-gold)]" placeholder="e.g. Rahul S." />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#888888] mb-3">WhatsApp Number</label>
                  <input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full bg-[#0D0D0D] border border-white/20 p-5 text-white focus:outline-none focus:border-[var(--color-studio-gold)]" placeholder="+91" />
                </div>
              </div>
              <div className="flex gap-4">
                <button type="button" onClick={() => setStep(2)} className="w-1/3 border border-white/20 py-5 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors">Back</button>
                <button type="submit" className="w-2/3 bg-[var(--color-studio-gold)] text-black py-5 font-bold uppercase tracking-widest hover:bg-white transition-colors">Submit Request</button>
              </div>
            </form>
          )}

          {step === 4 && (
            <div className="text-center py-12 animate-fade-in">
              <div className="w-20 h-20 bg-[var(--color-studio-gold)] text-black rounded-full flex items-center justify-center mx-auto mb-8 text-3xl">✓</div>
              <h3 className="text-4xl font-display uppercase tracking-wide mb-4 text-white">Request Logged</h3>
              <p className="text-[#888888] mb-8 max-w-md mx-auto text-lg">Your consultation for <strong className="text-white">{formData.date} at {formData.time}</strong> is secured.</p>
              <p className="text-sm text-[var(--color-studio-gold)] tracking-widest uppercase font-bold">Our artist will review your concept within 2 hours.</p>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}