/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

// Importing images from your assets folder
// Swap these out with your custom renders as you build them
import minimalist from "../assets/minimalist.jpg";
import kitchen1 from "../assets/kitchen1.jpg";
import modernclass from "../assets/modernclass.jpg";
import ind2 from "../assets/ind2.jpg";

const VisualDictionaryPreview = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section ref={ref} className="py-32 bg-vellum text-charcoal overflow-hidden border-t border-charcoal/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        
        {/* HEADER */}
        <motion.div 
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <div className="max-w-2xl">
            <motion.div variants={itemVariants} className="flex items-center gap-4 mb-6">
              <div className="w-8 h-[1px] bg-brass" />
              <span className="text-brass tracking-[0.4em] text-[9px] font-bold uppercase">
                The Visual Dictionary
              </span>
            </motion.div>
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-serif leading-tight">
              A precise vocabulary for <br />
              <span className="text-charcoal/40 italic font-light">materials, light, and form.</span>
            </motion.h2>
          </div>
          
          <motion.div variants={itemVariants}>
            <p className="text-charcoal/60 text-sm max-w-sm font-light leading-relaxed mb-4">
              Stop guessing. We break down the exact finishes, casework styles, and lighting temperatures that trigger the emotions you want in your space.
            </p>
          </motion.div>
        </motion.div>

        {/* EDITORIAL GRID */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-12 grid-rows-[auto] gap-6"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {/* Featured Large Card */}
          <motion.div 
            variants={itemVariants} 
            className="md:col-span-8 md:row-span-2 relative group overflow-hidden bg-charcoal/5 aspect-[4/3] md:aspect-auto md:min-h-[600px] border border-charcoal/5"
          >
            <img 
              src={minimalist} 
              alt="Architectural Lighting" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-700" />
            
            <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full flex justify-between items-end">
              <div>
                <p className="text-brass tracking-[0.3em] text-[9px] uppercase font-bold mb-3">Lighting Language</p>
                <h3 className="text-3xl font-serif text-white">Ambient Cove Illumination</h3>
              </div>
              <span className="text-white/50 text-[10px] tracking-widest uppercase hidden md:block">01 // Dictionary</span>
            </div>
          </motion.div>

          {/* Small Top Right Card */}
          <motion.div 
            variants={itemVariants} 
            className="md:col-span-4 relative group overflow-hidden bg-charcoal/5 aspect-square md:aspect-auto md:h-[288px] border border-charcoal/5"
          >
            <img 
              src={kitchen1} 
              alt="Tactile Surfaces" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-charcoal/40 transition-colors duration-700" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
               <p className="text-white/80 tracking-[0.3em] text-[8px] uppercase font-bold mb-2">Tactile Surfaces</p>
               <h3 className="text-xl font-serif text-white">Honed Travertine</h3>
            </div>
          </motion.div>

          {/* Small Bottom Right Card */}
          <motion.div 
            variants={itemVariants} 
            className="md:col-span-4 relative group overflow-hidden bg-charcoal/5 aspect-square md:aspect-auto md:h-[288px] border border-charcoal/5"
          >
            <img 
              src={ind2} 
              alt="Spatial Flow" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            />
             <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-charcoal/40 transition-colors duration-700" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
               <p className="text-white/80 tracking-[0.3em] text-[8px] uppercase font-bold mb-2">Architectural Forms</p>
               <h3 className="text-xl font-serif text-white">Cold-Rolled Steel</h3>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default VisualDictionaryPreview;