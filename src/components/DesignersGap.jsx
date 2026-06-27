/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const DesignersGap = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  // TYPING EFFECT LOGIC
  const typingWords = ["Architectural Vocabulary.", "Spatial Harmony.", "Biological Precision."];
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!inView) return; // Only start typing when in view
    
    const currentWord = typingWords[wordIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentWord.substring(0, displayText.length + 1));
        if (displayText === currentWord) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentWord.substring(0, displayText.length - 1));
        if (displayText === "") {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % typingWords.length);
        }
      }
    }, isDeleting ? 40 : 120);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, wordIndex, inView]);

  const translations = [
    {
      client: "“I just want it to feel calm and clean.”",
      vellum: "Monochromatic Limewash, Hidden Casework, & 3000K Cove Lighting.",
      concept: "Sensory Reduction"
    },
    {
      client: "“I want it to look expensive and grand.”",
      vellum: "Neoclassical Symmetry, Bookmatched Marble, & Fluted Brass.",
      concept: "Authority & Legacy"
    },
    {
      client: "“Make it cozy, but not cluttered.”",
      vellum: "Acoustic Dampening, Matte Ash Wood, & Bouclé Textures.",
      concept: "Emotional Hygge"
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section ref={ref} className="relative py-32 bg-vellum text-charcoal overflow-hidden border-t border-charcoal/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* LEFT COLUMN: THE PROBLEM */}
          <motion.div 
            className="lg:col-span-5"
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="flex items-center gap-4 mb-8">
              <div className="w-8 h-[1px] bg-brass" />
              <span className="text-brass tracking-[0.4em] text-[9px] font-bold uppercase">
                The Designer's Gap
              </span>
            </motion.div>

            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl lg:text-5xl font-serif leading-tight mb-8">
              You have exceptional taste. We provide the <br />
              <span className="text-brass italic font-light typing-cursor min-h-[60px] block mt-2">
                {displayText}
              </span>
            </motion.h2>

            <motion.p variants={itemVariants} className="text-charcoal/60 text-sm md:text-base leading-relaxed mb-10 max-w-md font-light">
              The most expensive design mistakes happen in translation. You ask a contractor for "modern and cozy," and they deliver "stark and generic." We bridge the gap between what you feel and how it is built.
            </motion.p>

            <motion.button 
              variants={itemVariants}
              onClick={() => window.location.href='#quiz'}
              className="group relative inline-flex items-center gap-4 pb-2 border-b border-charcoal/20 hover:border-brass transition-colors duration-300"
            >
              <span className="text-[10px] tracking-widest uppercase font-bold text-charcoal group-hover:text-brass transition-colors">
                Translate Your Taste
              </span>
              <span className="text-brass group-hover:translate-x-2 transition-transform duration-300">→</span>
            </motion.button>
          </motion.div>

          {/* RIGHT COLUMN: THE TRANSLATION (CARDS) */}
          <motion.div 
            className="lg:col-span-7 flex flex-col gap-6"
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={containerVariants}
          >
            {translations.map((item, i) => (
              <motion.div 
                key={i}
                variants={itemVariants}
                className="group p-8 md:p-10 border border-charcoal/5 bg-white hover:border-brass/40 hover:shadow-xl transition-all duration-500 relative overflow-hidden"
              >
                {/* Hover Line effect */}
                <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-brass scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />

                <div className="flex flex-col md:flex-row gap-8 md:items-center justify-between">
                  {/* What the client says */}
                  <div className="flex-1">
                    <p className="text-[9px] text-charcoal/40 tracking-[0.3em] uppercase mb-3 font-bold">The Feeling</p>
                    <p className="text-lg font-serif text-charcoal italic">
                      {item.client}
                    </p>
                  </div>

                  {/* Icon/Arrow separator */}
                  <div className="hidden md:flex text-charcoal/20 group-hover:text-brass transition-colors">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </div>

                  {/* What Vellum Translates */}
                  <div className="flex-1">
                    <p className="text-[9px] text-brass tracking-[0.3em] uppercase mb-3 font-bold">The Architecture: {item.concept}</p>
                    <p className="text-sm text-charcoal/70 leading-relaxed font-light">
                      {item.vellum}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default DesignersGap;