import { motion } from "framer-motion";

const PartnerNetwork = () => {
  // We double the array to create a seamless infinite scrolling loop
  const partners = [
    "Baraton Design Co.",
    "Rift Valley Interiors",
    "Nairobi Architectural Group",
    "Savannah Studios",
    "Mara Concepts",
    "Lumiere Spaces"
  ];
  
  const duplicatedPartners = [...partners, ...partners];

  return (
    <section className="py-20 bg-white border-y border-charcoal/5 overflow-hidden flex flex-col items-center justify-center">
      <div className="max-w-7xl mx-auto px-6 lg:px-20 w-full text-center mb-10">
        <span className="text-brass tracking-[0.4em] text-[9px] font-bold uppercase">
          Trusted by Industry Leaders
        </span>
        <h3 className="text-2xl md:text-3xl font-serif text-charcoal mt-4 mb-2">
          The Professional Standard
        </h3>
        <p className="text-charcoal/50 text-xs tracking-widest uppercase font-light">
          Translating taste into blueprints for elite firms.
        </p>
      </div>

      {/* INFINITE SCROLLING MARQUEE */}
      <div className="relative w-full max-w-6xl mx-auto overflow-hidden fade-edges">
        {/* Subtle gradient overlays to fade the edges of the scrolling text */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <motion.div 
          className="flex whitespace-nowrap items-center w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            ease: "linear", 
            duration: 30, 
            repeat: Infinity 
          }}
        >
          {duplicatedPartners.map((partner, index) => (
            <div 
              key={index} 
              className="px-12 md:px-20 text-xl md:text-2xl font-serif text-charcoal/30 hover:text-brass transition-colors duration-500 cursor-pointer"
            >
              {partner}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PartnerNetwork;