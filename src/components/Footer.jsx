/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-vellum border-t border-charcoal/5 py-20 px-8 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
        
        {/* BRAND COLUMN */}
        <div className="space-y-6">
          <h3 className="font-serif text-2xl tracking-[0.1em] text-charcoal uppercase">Vellum</h3>
          <p className="text-[10px] text-charcoal/50 leading-relaxed max-w-xs font-light">
            Bridging the gap between high-end taste and architectural vocabulary. Precision design for the modern mind.
          </p>
        </div>

        {/* NAVIGATION COLUMN */}
        <div className="space-y-6">
          <h4 className="text-[9px] tracking-[0.3em] uppercase font-bold text-brass">Navigate</h4>
          <ul className="space-y-4 text-[11px] uppercase tracking-widest text-charcoal/70 font-light">
            <li><a href="#about" className="hover:text-brass transition-colors">The Philosophy</a></li>
            <li><a href="#quiz" className="hover:text-brass transition-colors">Find Your DNA</a></li>
            <li><a href="#dictionary" className="hover:text-brass transition-colors">Visual Dictionary</a></li>
          </ul>
        </div>

        {/* CONTACT COLUMN */}
        <div className="space-y-6">
          <h4 className="text-[9px] tracking-[0.3em] uppercase font-bold text-brass">Inquiries</h4>
          <div className="space-y-4 text-[11px] tracking-widest text-charcoal/70 font-light">
            <p>hello@vellumstudio.com</p>
            <p>Nairobi, Kenya</p>
          </div>
        </div>

        {/* SOCIAL/LEGAL */}
        <div className="space-y-6">
          <h4 className="text-[9px] tracking-[0.3em] uppercase font-bold text-brass">Follow</h4>
          <div className="flex gap-6 text-[11px] uppercase tracking-widest text-charcoal/70 font-light">
            <a href="#" className="hover:text-brass transition-colors">Instagram</a>
            <a href="#" className="hover:text-brass transition-colors">Pinterest</a>
          </div>
        </div>
      </div>

      {/* COPYRIGHT BAR */}
      <div className="max-w-7xl mx-auto px-8 lg:px-20 mt-20 pt-8 border-t border-charcoal/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[9px] text-charcoal/30 uppercase tracking-widest">
          © 2026 Vellum Architecture & Design. All rights reserved.
        </p>
        <p className="text-[9px] text-charcoal/30 uppercase tracking-widest">
          Engineered in Kenya.
        </p>
      </div>
    </footer>
  );
};

export default Footer;