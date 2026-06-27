/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center backdrop-blur-sm bg-vellum/10"
    >
      <div className="text-xl font-serif tracking-[0.2em] text-charcoal uppercase">
        Vellum
      </div>
      
      <div className="hidden md:flex gap-10 text-[10px] tracking-[0.3em] uppercase font-bold text-charcoal/60">
        <a href="#philosophy" className="hover:text-brass transition-colors">Philosophy</a>
        <a href="#dictionary" className="hover:text-brass transition-colors">Dictionary</a>
        <a href="#quiz" className="hover:text-brass transition-colors">Find Your Style</a>
      </div>

      <button className="px-6 py-2 border border-charcoal/20 text-[10px] tracking-widest uppercase hover:bg-charcoal hover:text-white transition-all">
        Consultation
      </button>
    </motion.nav>
  );
};

export default Navbar;