import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiShield, FiStar, FiActivity } from 'react-icons/fi';

const STATS = [
  { val: "500+", label: "Verified Carpenters", icon: <FiShield className="text-emerald-500" /> },
  { val: "10k+", label: "Happy Customers", icon: <FiStar className="text-amber-500 fill-amber-500/20" /> },
  { val: "5k+", label: "Projects Completed", icon: <FiActivity className="text-blue-500" /> },
];

export default function AnimatedHero() {
  return (
    <div className="relative min-h-[640px] flex items-center justify-center overflow-hidden bg-slate-950 font-sans pt-28">
      
      {/* Decorative wood grain background gradients */}
      <div className="absolute top-0 left-0 w-full h-full opacity-35 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-900 via-slate-950 to-slate-950" />
      <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-amber-800/10 rounded-full blur-3xl" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10 w-full text-center md:text-left flex flex-col md:flex-row items-center gap-12">
        {/* Left text column */}
        <div className="flex-1 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-amber-950/40 text-amber-500 border border-solid border-amber-900/60 rounded-full px-4 py-1.5 text-xs font-bold"
          >
            🪵 Connected Carpentry Platform
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-4xl sm:text-6xl font-black text-white leading-tight tracking-tight"
          >
            Your Trusted Digital <br />
            <span className="bg-gradient-to-r from-amber-400 via-amber-200 to-yellow-100 bg-clip-text text-transparent">
              Carpentry Platform
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-slate-400 text-sm sm:text-md max-w-lg leading-relaxed"
          >
            Connect with skilled professional carpenters for customized furniture, modular repairings, structural timber joinery, and exquisite polishing finishes. Book slots and pay securely.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-3 pt-2"
          >
            <Link
              to="/signup"
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-750 hover:to-amber-650 text-white rounded-xl font-bold text-sm border-none shadow-lg shadow-amber-500/10 cursor-pointer transition-all duration-200"
            >
              Get Started
              <FiArrowRight />
            </Link>
            <a
              href="#services"
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white/5 hover:bg-white/10 text-white rounded-xl font-bold text-sm border border-solid border-white/10 hover:border-white/20 transition-all cursor-pointer"
            >
              Explore Services
            </a>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-3 gap-4 pt-8 border-t border-solid border-white/5"
          >
            {STATS.map((s, idx) => (
              <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="flex items-center gap-1.5 mb-1.5">
                  {s.icon}
                  <span className="text-xl font-black text-white">{s.val}</span>
                </div>
                <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right mockup visual card column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 120, delay: 0.3 }}
          className="flex-1 hidden md:flex justify-center"
        >
          <div className="relative w-80 h-[380px] bg-slate-900 border border-solid border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col justify-between overflow-hidden">
            {/* Glossy glass element */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl" />
            
            <div className="flex justify-between items-center z-10">
              <span className="text-xs text-amber-500 font-bold tracking-widest uppercase">Premium Design</span>
              <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
            </div>

            <div className="space-y-4 my-8 z-10">
              <span className="text-5xl">🪵</span>
              <h3 className="text-xl font-bold text-white leading-tight">Master Craftsmanship on Demand</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Connect directly, customize your wood specifications (Teak, Pine, Oak), estimate pricing, and monitor progress in real-time.
              </p>
            </div>

            <div className="z-10 bg-slate-950/60 border border-solid border-white/5 rounded-2xl p-4 flex items-center justify-between backdrop-blur-xs">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-xs font-bold text-amber-500">M</div>
                <div>
                  <h4 className="text-[11px] font-bold text-white leading-none">Marcus Woodworks</h4>
                  <span className="text-[9px] text-slate-500">Gold Tier Carpenter</span>
                </div>
              </div>
              <div className="flex items-center gap-0.5 text-amber-500">
                <FiStar size={11} className="fill-amber-500" />
                <span className="text-[10px] font-bold">4.9</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
