/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Assets
import modernliving from "../assets/modernliving.jpg";
import kitchen1 from "../assets/kitchen1.jpg";
import herocard from "../assets/herocard.jpeg";

// Overlap Assets
import beforeImg from "../assets/before.png"; 
import afterImg from "../assets/after.jpg";

const slides = [
  { img: modernliving, sub: "Designed for " },
  { img: kitchen1, sub: "Refining the " },
  { img: herocard, sub: "Elevating " }
];

const designStyles = ["Minimalist", "Industrial", "Neoclassical", "Mid-Century", "Scandinavian", "Modern Classic"];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [styleIndex, setStyleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const currentStyle = designStyles[styleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentStyle.substring(0, displayText.length + 1));
        if (displayText === currentStyle) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentStyle.substring(0, displayText.length - 1));
        if (displayText === "") {
          setIsDeleting(false);
          setStyleIndex((prev) => (prev + 1) % designStyles.length);
        }
      }
    }, isDeleting ? 50 : 150);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, styleIndex]);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-charcoal">
      
      {/* 1. BACKGROUND SLIDER */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.4, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 w-full h-full"
        >
          <img src={slides[current].img} className="w-full h-full object-cover" alt="Vellum Interior" />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-transparent to-charcoal/80" />
        </motion.div>
      </AnimatePresence>

      {/* 2. CENTER CONTENT */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.p 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="text-brass tracking-[0.6em] text-[10px] font-bold uppercase mb-4"
        >
          Vellum Architecture & Design
        </motion.p>

        <h1 className="text-5xl md:text-7xl font-serif text-vellum leading-tight mb-6">
          {slides[current].sub} <br />
          <span className="text-white italic">{displayText}</span>
          <span className="animate-pulse ml-1 text-brass">|</span>
        </h1>

        <motion.p 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} 
          className="text-vellum/60 text-[10px] tracking-widest uppercase mb-12 max-w-md mx-auto leading-loose"
        >
          Bridging the gap between <br/> taste and architectural language.
        </motion.p>

        <motion.button
          onClick={() => window.location.href='#philosophy'}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-12 py-5 bg-brass text-white text-[10px] tracking-[0.4em] uppercase font-bold shadow-2xl hover:bg-white hover:text-charcoal transition-all duration-500"
        >
          Explore the DNA
        </motion.button>
      </div>

      {/* 3. OVERLAPPING OFFSET CARDS */}
      <div className="absolute bottom-16 right-16 z-30 hidden lg:block group">
        <div className="relative w-64 h-80">
          
          {/* BACK CARD (BEFORE) */}
          <motion.div 
            initial={{ rotate: -5, x: -20, y: 10 }}
            whileHover={{ rotate: 0, x: -140, y: -20, scale: 1.05 }}
            className="absolute inset-0 bg-white p-1.5 shadow-xl z-10 cursor-pointer overflow-hidden border border-charcoal/5"
          >
            <img src={beforeImg} className="w-full h-full object-cover grayscale opacity-80" alt="Before" />
            <div className="absolute top-4 left-4">
              <span className="bg-charcoal/80 text-white text-[7px] tracking-[0.3em] px-2 py-1 uppercase font-bold">Before</span>
            </div>
          </motion.div>

          {/* FRONT CARD (AFTER) */}
          <motion.div 
            initial={{ rotate: 3, x: 0, y: 0 }}
            whileHover={{ rotate: 0, scale: 1.1, zIndex: 20 }}
            className="absolute inset-0 bg-white p-1.5 shadow-2xl z-20 cursor-pointer overflow-hidden border border-charcoal/5"
          >
            <img src={afterImg} className="w-full h-full object-cover" alt="After" />
            <div className="absolute bottom-4 right-4 text-right">
              <p className="text-brass text-[7px] font-bold uppercase tracking-widest bg-white/90 px-2 py-1 inline-block"> AFTER Optimized DNA</p>
            </div>
          </motion.div>
          
          {/* STATIC LABEL */}
          <div className="absolute -bottom-10 left-0 right-0 text-center">
             <p className="text-[9px] tracking-[0.4em] font-bold uppercase text-white/40 group-hover:text-brass transition-colors">
               Renovating your space
             </p>
          </div>
        </div>
      </div>

      {/* 4. SIDE INDICATORS */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 flex flex-col gap-4">
        {slides.map((_, i) => (
          <div 
            key={i} 
            className={`w-1 h-8 transition-all duration-500 ${i === current ? "bg-brass" : "bg-white/20"}`} 
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;