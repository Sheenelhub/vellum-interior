/* eslint-disable no-unused-vars */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { quizQuestions, styleProfiles } from "../constants/quizData";

const Quiz = ({ onShowExamples }) => {
  const [gameState, setGameState] = useState("gate"); 
  const [currentStep, setCurrentStep] = useState(0);
  const [scores, setScores] = useState({});
  const [result, setResult] = useState(null);

  const handleAnswer = (weight) => {
    const newScores = { ...scores, [weight]: (scores[weight] || 0) + 1 };
    setScores(newScores);
    
    if (currentStep < quizQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Find the style with the highest score
      const topWeight = Object.keys(newScores).reduce((a, b) => 
        newScores[a] > newScores[b] ? a : b
      );
      setResult(styleProfiles[topWeight] || styleProfiles["minimalist"]);
      setGameState("result");
    }
  };

  return (
    <section id="quiz" className="relative min-h-[80vh] bg-white flex items-center justify-center py-32 overflow-hidden border-t border-charcoal/5">
      {/* Subtle Background Accent */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brass/20 to-transparent" />
      <div className="absolute -top-[40%] -right-[20%] w-[70%] h-[100%] bg-vellum rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full px-6 relative z-10">
        <AnimatePresence mode="wait">
          
          {/* 1. GATEWAY: The Call to Action */}
          {gameState === "gate" && (
            <motion.div 
              key="gate" 
              initial={{ opacity: 0, y: 30 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -30, transition: { duration: 0.5 } }} 
              className="text-center flex flex-col items-center"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-8 h-[1px] bg-brass" />
                <span className="text-brass tracking-[0.4em] text-[9px] font-bold uppercase">
                  The Final Step
                </span>
                <div className="w-8 h-[1px] bg-brass" />
              </div>
              
              <h2 className="text-5xl md:text-7xl font-serif mb-6 text-charcoal leading-tight">
                Discover Your <br />
                <span className="italic text-charcoal/40">Architectural DNA.</span>
              </h2>
              
              <p className="text-charcoal/60 text-sm md:text-base font-light max-w-lg mb-12 leading-relaxed">
                A 5-step diagnostic designed to translate your emotional preferences into a highly precise visual dictionary for your space.
              </p>

              <div className="flex flex-col md:flex-row gap-6 justify-center w-full max-w-md">
                <button 
                  onClick={() => setGameState("quiz")} 
                  className="w-full px-10 py-5 bg-brass text-white text-[10px] tracking-widest uppercase font-bold hover:bg-charcoal transition-all duration-500 shadow-xl hover:shadow-2xl"
                >
                  Start The Diagnosis
                </button>
              </div>
            </motion.div>
          )}

          {/* 2. THE QUIZ: Immersive Focus Mode */}
          {gameState === "quiz" && (
            <motion.div 
              key="quiz" 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.4 } }}
              className="max-w-4xl mx-auto w-full"
            >
              {/* Progress Header */}
              <div className="flex items-center justify-between mb-16 border-b border-charcoal/10 pb-6">
                <span className="text-brass tracking-[0.4em] text-[10px] font-bold uppercase">
                  Diagnosis In Progress
                </span>
                <span className="text-charcoal/30 font-serif text-xl italic">
                  0{currentStep + 1} <span className="text-sm opacity-50 mx-1">/</span> 0{quizQuestions.length}
                </span>
              </div>

              <h2 className="text-3xl md:text-5xl font-serif mb-12 text-charcoal leading-tight">
                {quizQuestions[currentStep].question}
              </h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                {quizQuestions[currentStep].options.map((option, i) => (
                  <motion.button 
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnswer(option.weight)}
                    className="p-8 border border-charcoal/5 bg-vellum/40 text-left hover:bg-white hover:border-brass/40 hover:shadow-xl transition-all duration-300 group relative overflow-hidden flex flex-col justify-between min-h-[160px]"
                  >
                    <p className="text-lg text-charcoal group-hover:text-brass transition-colors font-serif italic mb-4">
                      "{option.text}"
                    </p>
                    
                    {/* Science Fact Reveal */}
                    <div className="pt-4 border-t border-charcoal/10 group-hover:border-brass/30 transition-colors">
                      <p className="text-[9px] text-charcoal/40 uppercase tracking-[0.2em] mb-1 font-bold">The Science</p>
                      <p className="text-xs text-charcoal/60 font-light leading-relaxed">
                        {option.fact}
                      </p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* 3. THE RESULT: The Reveal */}
          {gameState === "result" && (
            <motion.div 
              key="result" 
              initial={{ opacity: 0, y: 40 }} 
              animate={{ opacity: 1, y: 0, transition: { delay: 0.2, duration: 0.8 } }} 
              className="text-center flex flex-col items-center"
            >
              <motion.div 
                initial={{ scale: 0 }} 
                animate={{ scale: 1 }} 
                transition={{ type: "spring", stiffness: 100, delay: 0.5 }}
                className="w-16 h-16 rounded-full border border-brass flex items-center justify-center mb-8 bg-vellum"
              >
                <span className="text-brass text-2xl">✓</span>
              </motion.div>

              <h3 className="text-brass tracking-[0.4em] text-[10px] font-bold uppercase mb-4">
                Analysis Complete
              </h3>
              
              <h2 className="text-5xl md:text-7xl font-serif text-charcoal mb-6">
                {result.title}
              </h2>
              
              <p className="text-charcoal/60 text-base md:text-lg max-w-2xl mx-auto mb-12 font-light leading-relaxed">
                {result.description}
              </p>
              
              <button 
                onClick={() => onShowExamples(result)} 
                className="px-12 py-5 bg-charcoal text-white text-[10px] tracking-[0.4em] uppercase font-bold hover:bg-brass transition-all duration-500 shadow-2xl"
              >
                Unlock Visual Dictionary
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Quiz;