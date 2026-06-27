/* eslint-disable no-unused-vars */
import { useState } from "react";
import { motion } from "framer-motion";

const ExamplesGallery = ({ styleData, onBack }) => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Map the details object into an array for easy rendering
  const specs = [
    { label: "Form & Furniture", value: styleData.details.furniture, number: "01" },
    { label: "Materiality & Walls", value: styleData.details.walls, number: "02" },
    { label: "Lighting Language", value: styleData.details.lighting, number: "03" },
    { label: "Sensory & Scent", value: styleData.details.scent, number: "04" }
  ];

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    // Here is where you will eventually send the lead data (email + styleData.id) to your backend
    setSubmitted(true);
  };

  return (
    <motion.section 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-white pt-32 pb-20 px-6 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={containerVariants}
          className="mb-20"
        >
          <motion.button 
            variants={itemVariants}
            onClick={onBack} 
            className="group flex items-center gap-3 mb-12 text-[9px] tracking-widest uppercase font-bold text-charcoal/40 hover:text-brass transition-colors"
          >
            <span className="transform group-hover:-translate-x-1 transition-transform">←</span>
            Return to Diagnosis
          </motion.button>
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div>
              <motion.p variants={itemVariants} className="text-brass tracking-[0.4em] text-[10px] uppercase font-bold mb-4">
                Your Architectural DNA
              </motion.p>
              <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-serif text-charcoal mb-6 leading-tight">
                {styleData.title}
              </motion.h1>
            </div>
            <motion.p variants={itemVariants} className="text-charcoal/60 text-sm md:text-base font-light max-w-md leading-relaxed lg:pb-2">
              {styleData.description}
            </motion.p>
          </div>
        </motion.div>

        {/* THE DNA SPECS (ARCHITECTURAL CALLOUTS) */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 mb-32"
        >
          {specs.map((spec, i) => (
            <motion.div 
              key={i}
              variants={itemVariants}
              className="relative pl-6 border-l border-charcoal/10 hover:border-brass transition-colors duration-500 group"
            >
              <span className="absolute -left-[1px] top-0 w-[2px] h-0 bg-brass group-hover:h-full transition-all duration-700 ease-out" />
              <p className="text-[10px] text-charcoal/30 font-serif italic mb-2">{spec.number} // Spec</p>
              <h4 className="text-[9px] tracking-[0.3em] uppercase text-charcoal font-bold mb-3">{spec.label}</h4>
              <p className="text-lg font-serif text-charcoal/80 group-hover:text-brass transition-colors duration-300">
                {spec.value}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* VISUAL BOARD SNEAK PEEK */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="mb-32"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-4 mb-8">
            <div className="w-8 h-[1px] bg-brass" />
            <span className="text-brass tracking-[0.4em] text-[9px] font-bold uppercase">
              Visual Reference
            </span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {/* 
                Replace these placeholder divs with actual images (e.g., your Blender renders).
                Use <img src={...} className="w-full h-full object-cover" /> inside the divs.
             */}
             <motion.div variants={itemVariants} className="aspect-[3/4] bg-vellum border border-charcoal/5 flex items-center justify-center overflow-hidden relative group">
                <p className="text-[9px] tracking-widest uppercase opacity-30 group-hover:opacity-0 transition-opacity">Render Space A</p>
                <div className="absolute inset-0 bg-charcoal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
             </motion.div>
             <motion.div variants={itemVariants} className="aspect-[3/4] bg-vellum border border-charcoal/5 flex items-center justify-center overflow-hidden relative group md:mt-12">
                <p className="text-[9px] tracking-widest uppercase opacity-30 group-hover:opacity-0 transition-opacity">Render Space B</p>
                <div className="absolute inset-0 bg-charcoal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
             </motion.div>
             <motion.div variants={itemVariants} className="aspect-[3/4] bg-vellum border border-charcoal/5 flex items-center justify-center overflow-hidden relative group">
                <p className="text-[9px] tracking-widest uppercase opacity-30 group-hover:opacity-0 transition-opacity">Render Space C</p>
                <div className="absolute inset-0 bg-charcoal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
             </motion.div>
          </div>
        </motion.div>

        {/* LEAD CAPTURE ENGINE (MONETIZATION) */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }}
          variants={containerVariants}
          className="bg-vellum p-10 md:p-20 text-center flex flex-col items-center border border-charcoal/5"
        >
          {!submitted ? (
            <>
              <motion.span variants={itemVariants} className="text-brass tracking-[0.4em] text-[9px] font-bold uppercase mb-4 block">
                Executive Concierge
              </motion.span>
              <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-serif text-charcoal mb-6">
                Bring this to life.
              </motion.h2>
              <motion.p variants={itemVariants} className="text-charcoal/60 text-sm max-w-xl mx-auto mb-12 font-light leading-relaxed">
                We partner with elite architectural and interior design firms who specialize in the <span className="text-brass italic font-serif">"{styleData.title}"</span> DNA. Send your profile directly to our network to begin your consultation.
              </motion.p>
              
              <motion.form 
                variants={itemVariants}
                onSubmit={handleLeadSubmit} 
                className="flex flex-col md:flex-row gap-6 w-full max-w-xl mx-auto"
              >
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address" 
                  className="flex-1 bg-transparent border-b border-charcoal/20 pb-3 text-charcoal text-sm focus:outline-none focus:border-brass placeholder:text-charcoal/30 transition-colors rounded-none"
                />
                <button 
                  type="submit"
                  className="px-10 py-4 bg-charcoal text-white text-[9px] tracking-widest uppercase font-bold hover:bg-brass transition-all duration-500 shadow-xl"
                >
                  Forward My Profile
                </button>
              </motion.form>
              <motion.p variants={itemVariants} className="text-[8px] text-charcoal/30 mt-6 uppercase tracking-[0.2em]">
                100% Free. No commitment required. Your data is secure.
              </motion.p>
            </>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-10"
            >
              <div className="w-16 h-16 rounded-full border border-brass flex items-center justify-center mx-auto mb-6 bg-white">
                <span className="text-brass text-2xl">✓</span>
              </div>
              <h2 className="text-3xl font-serif text-charcoal mb-4">Profile Dispatched</h2>
              <p className="text-charcoal/60 text-sm font-light">
                A specialist in the {styleData.title} aesthetic will review your DNA and reach out shortly to {email}.
              </p>
            </motion.div>
          )}
        </motion.div>

      </div>
    </motion.section>
  );
};

export default ExamplesGallery;