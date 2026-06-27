/* eslint-disable no-unused-vars */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import minimalist from "../assets/minimalist.jpg";
import ind2 from "../assets/ind2.jpg";
import Neoclassical from "../assets/Neoclassical.jpg";
import modernclass from "../assets/modernclass.jpg";
import scand2 from "../assets/scand2.jpg";
import midce from "../assets/midce.jpg";

const stylesPreview = [
  { 
    name: "Minimalist", 
    trait: "Mental Decompression", 
    description: "Choose this if you have a high-stress lifestyle. By removing visual 'noise,' we lower your brain's cortisol levels.",
    longDesc: "Vellum Minimalism is a high-performance sanctuary. By using a monochromatic palette and hidden storage, we eliminate micro-distractions.",
    materials: ["Venetian Plaster", "Honed Travertine"],
    image: minimalist
  },
  { 
    name: "Industrial", 
    trait: "Creative Resilience", 
    description: "Perfect for the innovator. Raw textures ground your energy while high ceilings trigger 'outside-the-box' thinking.",
    longDesc: "The Industrial DNA celebrates structural honesty. Raw materials like steel and oak provide a tactile 'grounding' effect.",
    materials: ["Cold-Rolled Steel", "Exposed Brick"],
    image: ind2
  },
  { 
    name: "Neoclassical", 
    trait: "Success & Stability", 
    description: "For those who value legacy. We use mathematical symmetry to signal authority to your subconscious.",
    longDesc: "Neoclassicism uses the Golden Ratio to create a sense of permanence and unwavering success.",
    materials: ["Statuary Marble", "Gold Leafing"],
    image: Neoclassical
  },
  { 
    name: "Modern Classic", 
    trait: "Social Warmth", 
    description: "The choice for the host. Blends high-end craftsmanship with soft textures to create a 'social magnet'.",
    longDesc: "Engineered for human connection. We balance hard lines with soft textures to lower social anxiety.",
    materials: ["Walnut Wood", "Polished Brass"],
    image: modernclass
  },
  { 
    name: "Scandinavian", 
    trait: "Emotional Hygge", 
    description: "Best for low-light environments. We maximize natural light to trigger 'oxytocin'—the hormone of safety.",
    longDesc: "Focusing on happiness, this DNA uses light-reflecting surfaces to combat seasonal depression.",
    materials: ["Light Ash Wood", "Sheer Linen"],
    image: scand2
  },
  {
    name: "Mid-Century Modern",
    trait: "Optimistic Energy",
    description: "Ideal for the active mind. Functional furniture and pops of color create an environment of optimism.",
    longDesc: "MCM is about the harmony of Man and Nature, keeping your internal energy high and routines efficient.",
    materials: ["Teak Wood", "Twill Fabric"],
    image: midce
  }
];

const Philosophy = () => {
  const [hoveredStyle, setHoveredStyle] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState(null);

  // Triple the list to make the infinite reel look continuous
  const duplicatedStyles = [...stylesPreview, ...stylesPreview, ...stylesPreview];

  return (
    
    <section id="philosophy" className="bg-vellum h-screen min-h-[700px] flex items-center overflow-hidden px-8 md:px-24 border-t border-charcoal/5 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
        
        {/* LEFT SIDE: THE WHY */}
        <div className="space-y-10 z-10">
          <div className="space-y-6">
            <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-brass tracking-[0.5em] text-[10px] font-bold uppercase block">
              The Philosophy
            </motion.span>
            <h2 className="text-5xl md:text-6xl font-serif text-charcoal leading-[1.1]">
              Design is <br /> 
              <span className="italic opacity-50 font-light text-4xl md:text-5xl">Biological.</span>
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm font-light">
              We bridge the gap between high-end taste and architectural vocabulary by 
              optimizing every light source for your mental well-being.
            </p>
          </div>

          {/* Stats Bar */}
          <div className="flex gap-12 border-y border-charcoal/5 py-6">
            <div>
              <p className="text-2xl font-serif text-charcoal">90%</p>
              <p className="text-[9px] uppercase tracking-widest text-gray-400">Env. Impact</p>
            </div>
            <div>
              <p className="text-2xl font-serif text-charcoal">0.5s</p>
              <p className="text-[9px] uppercase tracking-widest text-gray-400">Response Time</p>
            </div>
          </div>
          
          <div className="min-h-[100px]">
            <AnimatePresence mode="wait">
              {hoveredStyle ? (
                <motion.div key={hoveredStyle.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="space-y-2">
                  <p className="text-brass text-[9px] tracking-[0.3em] font-bold uppercase">The {hoveredStyle.name} DNA</p>
                  <p className="text-charcoal text-sm font-serif italic leading-relaxed">"{hoveredStyle.description}"</p>
                </motion.div>
              ) : (
                <p className="text-gray-400 text-[10px] tracking-widest uppercase opacity-50">Hover to identify style DNA</p>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT SIDE: COMPACT INFINITE REEL */}
        <div className="relative h-[500px] overflow-hidden">
          {/* Subtle Fades */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-vellum via-vellum/80 to-transparent z-20 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-vellum via-vellum/80 to-transparent z-20 pointer-events-none" />

          <motion.div 
            className="space-y-3"
            animate={{ y: [0, -650] }} // Reduced number because cards are smaller now
            transition={{ 
              duration: 25, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            whileHover={{ animationPlayState: "paused" }}
          >
            {duplicatedStyles.map((style, i) => (
              <div 
                key={i} 
                onClick={() => setSelectedStyle(style)}
                onMouseEnter={() => setHoveredStyle(style)}
                onMouseLeave={() => setHoveredStyle(null)}
                className="group relative p-5 bg-white border border-charcoal/5 flex justify-between items-center hover:border-brass/40 transition-all duration-500 cursor-pointer mx-1 shadow-sm hover:shadow-md"
              >
                <div className="relative z-10">
                  <h4 className="text-lg font-serif text-charcoal group-hover:text-brass transition-colors">{style.name}</h4>
                  <p className="text-[7px] tracking-[0.3em] uppercase text-gray-400 font-bold group-hover:text-charcoal">{style.trait}</p>
                </div>
                
                <div className="relative z-10 flex items-center gap-3">
                    <span className="text-[7px] tracking-widest uppercase text-charcoal/30 group-hover:text-brass font-bold transition-colors">Deep Dive</span>
                    <div className="w-6 h-[1px] bg-charcoal/10 group-hover:w-10 group-hover:bg-brass transition-all duration-500" />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* MODAL - Unchanged */}
      <AnimatePresence>
        {selectedStyle && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-charcoal/90 backdrop-blur-md">
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="bg-white max-w-4xl w-full max-h-[80vh] overflow-hidden relative grid md:grid-cols-2 shadow-2xl">
              <button onClick={() => setSelectedStyle(null)} className="absolute top-6 right-6 z-50 text-charcoal/40 hover:text-charcoal">✕</button>
              <img src={selectedStyle.image} className="h-full w-full object-cover" alt={selectedStyle.name} />
              <div className="p-10 space-y-6 overflow-y-auto bg-vellum">
                <h3 className="text-3xl font-serif text-charcoal">{selectedStyle.name}</h3>
                <p className="text-charcoal/80 text-sm italic leading-relaxed">"{selectedStyle.longDesc}"</p>
                <div className="pt-4 border-t border-charcoal/10">
                   <p className="text-[9px] uppercase tracking-widest font-bold mb-3">Key Materials</p>
                   <div className="flex flex-wrap gap-2">
                      {selectedStyle.materials.map((m, idx) => (
                        <span key={idx} className="text-[8px] border border-charcoal/10 px-2 py-1 uppercase tracking-tighter bg-white">{m}</span>
                      ))}
                   </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Philosophy;