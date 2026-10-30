import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiArrowRight, FiSmile, FiCompass } from 'react-icons/fi';

const ROOMS = ["Living Room", "Kitchen & Dining", "Bedroom", "Home Office"];
const STYLES = [
  { name: "Minimalist Scandinavian", desc: "Light wood colors, clean straight lines, and functional storage" },
  { name: "Industrial Modern", desc: "Dark stained walnut, raw timber edges, and blackened iron framing" },
  { name: "Rustic Traditional", desc: "Distressed pine finishes, classic molding profiles, and robust joinery" }
];
const TIMBER = ["Burmese Teak", "American White Oak", "Black Walnut", "Premium Engineered MDF"];

const RECOMMENDATIONS = [
  { room: "Living Room", style: "Minimalist Scandinavian", wood: "American White Oak", name: "Scandinavian Oak Credenza", price: 15500, time: "7 days" },
  { room: "Living Room", style: "Industrial Modern", wood: "Black Walnut", name: "Walnut Live-Edge Coffee Table", price: 12000, time: "5 days" },
  { room: "Kitchen & Dining", style: "Minimalist Scandinavian", wood: "Burmese Teak", name: "Teak Modular Storage Cabinet", price: 24000, time: "10 days" },
  { room: "Bedroom", style: "Minimalist Scandinavian", wood: "American White Oak", name: "Oak Floating Platform Bed", price: 18000, time: "9 days" },
  { room: "Home Office", style: "Industrial Modern", wood: "Black Walnut", name: "Walnut Executive Desk", price: 21500, time: "8 days" },
  { room: "Home Office", style: "Minimalist Scandinavian", wood: "Premium Engineered MDF", name: "Custom Space-Saving Wall Desk", price: 9500, time: "4 days" }
];

export default function AIFurnitureRecommendation() {
  const [step, setStep] = useState(1);
  const [room, setRoom] = useState('');
  const [style, setStyle] = useState('');
  const [wood, setWood] = useState('');
  const [result, setResult] = useState(null);

  const handleNext = () => {
    if (step === 1 && !room) return;
    if (step === 2 && !style) return;
    if (step === 3) {
      if (!wood) return;
      // Calculate best recommendation
      const match = RECOMMENDATIONS.find(r => r.room === room && r.style === style && r.wood === wood) || 
                    RECOMMENDATIONS.find(r => r.room === room) || 
                    RECOMMENDATIONS.find(r => r.style === style) || 
                    RECOMMENDATIONS[0];
      setResult(match);
      setStep(4);
      return;
    }
    setStep(prev => prev + 1);
  };

  const handleRestart = () => {
    setRoom('');
    setStyle('');
    setWood('');
    setResult(null);
    setStep(1);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-solid border-slate-200 dark:border-slate-700 p-6 shadow-sm font-sans w-full max-w-lg mx-auto my-6">
      
      {/* Title block */}
      <div className="flex items-center gap-2 mb-6 pb-4 border-b border-solid border-slate-100 dark:border-slate-700">
        <FiCompass className="text-amber-800 dark:text-amber-500" size={20} />
        <div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">AI Woodwork Style Assistant</h4>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Let algorithm find the perfect timber type & dimension</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
            <h5 className="text-xs font-bold text-slate-750 dark:text-slate-300">Step 1: Which room are you planning for?</h5>
            <div className="grid grid-cols-2 gap-3">
              {ROOMS.map(r => (
                <button
                  key={r}
                  onClick={() => setRoom(r)}
                  className={`p-4 text-xs font-bold rounded-xl border border-solid cursor-pointer text-center transition-all ${
                    room === r 
                      ? 'bg-amber-800/10 border-amber-800 text-amber-800 dark:border-amber-500 dark:text-amber-500 dark:bg-amber-500/10' 
                      : 'bg-slate-50 border-slate-200 dark:bg-slate-900 dark:border-slate-700 text-slate-600 dark:text-slate-350 hover:bg-slate-100'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <button
              onClick={handleNext}
              disabled={!room}
              className="w-full mt-4 py-2.5 bg-amber-800 disabled:bg-slate-300 hover:bg-amber-700 text-white font-bold rounded-lg text-xs border-none flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              Continue <FiArrowRight />
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
            <h5 className="text-xs font-bold text-slate-750 dark:text-slate-300">Step 2: Choose your architectural style preference</h5>
            <div className="space-y-2">
              {STYLES.map(s => (
                <button
                  key={s.name}
                  onClick={() => setStyle(s.name)}
                  className={`w-full p-4 text-left text-xs rounded-xl border border-solid cursor-pointer transition-all ${
                    style === s.name 
                      ? 'bg-amber-800/10 border-amber-800 text-amber-800 dark:border-amber-500 dark:text-amber-500 dark:bg-amber-500/10' 
                      : 'bg-slate-50 border-slate-200 dark:bg-slate-900 dark:border-slate-700 text-slate-600 dark:text-slate-350 hover:bg-slate-100'
                  }`}
                >
                  <strong className="block mb-0.5">{s.name}</strong>
                  <span className="text-[10px] text-slate-550 dark:text-slate-400 font-medium leading-relaxed">{s.desc}</span>
                </button>
              ))}
            </div>
            <button
              onClick={handleNext}
              disabled={!style}
              className="w-full mt-4 py-2.5 bg-amber-800 disabled:bg-slate-300 hover:bg-amber-700 text-white font-bold rounded-lg text-xs border-none flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              Continue <FiArrowRight />
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
            <h5 className="text-xs font-bold text-slate-750 dark:text-slate-300">Step 3: What is your preferred timber source?</h5>
            <div className="grid grid-cols-2 gap-3">
              {TIMBER.map(t => (
                <button
                  key={t}
                  onClick={() => setWood(t)}
                  className={`p-4 text-xs font-bold rounded-xl border border-solid cursor-pointer text-center transition-all ${
                    wood === t 
                      ? 'bg-amber-800/10 border-amber-800 text-amber-800 dark:border-amber-500 dark:text-amber-500 dark:bg-amber-500/10' 
                      : 'bg-slate-50 border-slate-200 dark:bg-slate-900 dark:border-slate-700 text-slate-600 dark:text-slate-350 hover:bg-slate-100'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <button
              onClick={handleNext}
              disabled={!wood}
              className="w-full mt-4 py-2.5 bg-amber-800 disabled:bg-slate-300 hover:bg-amber-700 text-white font-bold rounded-lg text-xs border-none flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              Generate Recommendation <FiCheck />
            </button>
          </motion.div>
        )}

        {step === 4 && result && (
          <motion.div key="step4" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-500 flex items-center justify-center mx-auto">
              <FiSmile size={24} />
            </div>
            <h5 className="text-md font-black text-slate-800 dark:text-slate-100">Your Tailored Match!</h5>
            
            <div className="bg-slate-50 dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-800 rounded-xl p-4 text-left space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">Design Concept:</span>
                <strong className="text-slate-850 dark:text-slate-200">{result.name}</strong>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">Suggested Timber:</span>
                <strong className="text-amber-850 dark:text-amber-500">{result.wood}</strong>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">Estimate Price:</span>
                <strong className="text-slate-850 dark:text-slate-200">₹{result.price.toLocaleString()}</strong>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">Build Timeline:</span>
                <strong className="text-slate-850 dark:text-slate-200">{result.time}</strong>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => alert(`Saved match "${result.name}" to your workspace services request!`)}
                className="flex-1 py-2 bg-amber-800 hover:bg-amber-700 text-white rounded-lg font-bold text-xs border-none cursor-pointer shadow-xs transition-colors"
              >
                Inquire Quote
              </button>
              <button
                onClick={handleRestart}
                className="flex-1 py-2 bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-bold text-xs border border-solid border-slate-300 dark:border-slate-700 cursor-pointer shadow-xs transition-colors"
              >
                Restart Guide
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
