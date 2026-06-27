/* eslint-disable no-unused-vars */
import { motion, AnimatePresence } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import modern from "../assets/modern.jpg";

const About = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  const stats = [
    { label: "Design Experience", value: 8, suffix: "Y+" },
    { label: "Projects Delivered", value: 120, suffix: "+" },
    { label: "Biological Accuracy", value: 100, suffix: "%" },
  ];

  const titleWords = ["The", "Mind", "Behind", "the", "Sanctuary."];

  const titleVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
    }),
  };

  return (
    <section ref={ref} id="about" className="relative py-12 bg-white overflow-visible">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* IMAGE */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative w-full aspect-[3/4] overflow-hidden rounded-md shadow-xl"
            >
              <img
                src={modern}
                alt="Vellum Aesthetic"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </motion.div>

            {/* Floating quote */}
            <AnimatePresence>
              {inView && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="absolute -bottom-6 left-0 bg-brass text-white p-4 rounded shadow-lg w-64 text-[10px] font-medium"
                >
                  “Design is not just what it looks like — it’s how it works and feels in your space.”
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CONTENT */}
          <div className="flex flex-col">
            <motion.span
              initial={{ y: "100%" }}
              animate={inView ? { y: 0 } : {}}
              className="text-brass tracking-[0.5em] text-[10px] font-bold uppercase mb-2"
            >
              Rooted in Science, Driven by Art
            </motion.span>

            <h2 className="text-4xl md:text-5xl font-serif text-charcoal leading-tight mb-4">
              {titleWords.map((word, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  initial="hidden"
                  animate={inView ? "visible" : "hidden"}
                  variants={titleVariant}
                  className="inline-block mr-2"
                >
                  {word}
                </motion.span>
              ))}
            </h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="text-charcoal/70 text-sm md:text-base leading-relaxed max-w-md mb-6"
            >
              Vellum focuses on how your space makes you <span className="text-brass italic">feel</span> at a cellular level. Not just design — it's biological precision.
            </motion.p>

            {/* COUNTER STATS */}
            <div className="grid grid-cols-3 gap-6 border-t border-charcoal/10 pt-6">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-2xl font-serif text-charcoal flex items-baseline">
                    {inView ? stat.value : 0}
                    <span className="text-xs text-brass ml-1">{stat.suffix}</span>
                  </span>
                  <span className="text-[9px] tracking-widest uppercase text-charcoal/40 font-bold mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="mt-4"
            >
              <p className="font-serif text-charcoal italic opacity-60">— The Vellum Studio</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;