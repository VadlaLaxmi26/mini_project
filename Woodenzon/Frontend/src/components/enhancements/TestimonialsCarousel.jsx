import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';

const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Homeowner",
    avatar: "S",
    avatarBg: "bg-teal-500",
    quote: "Woodenzon connected me with David, who built our custom walnut dining table. The craftsmanship is breathtaking. Every guest asks where we got it! The timeline was spot on and payment was secure.",
    rating: 5,
    project: "Teak Dining Table"
  },
  {
    id: 2,
    name: "Marcus Aurelius",
    role: "Architect",
    avatar: "M",
    avatarBg: "bg-indigo-500",
    quote: "As an architect, finding carpenters who understand blueprints and timber structural integrity is difficult. The carpenters on Woodenzon are certified professionals. Superb joints and polishing quality.",
    rating: 5,
    project: "Floating Study Desk"
  },
  {
    id: 3,
    name: "Elena Rostova",
    role: "Interior Designer",
    avatar: "E",
    avatarBg: "bg-pink-500",
    quote: "The room dimension checker and direct chat features saved me days of back-and-forth alignment. We got 6 custom cabinets completed in record time. Highly recommend this platform for anyone!",
    rating: 5,
    project: "Kitchen Cabinetry"
  }
];

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [index]);

  const handlePrev = () => {
    setIndex(prev => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex(prev => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[index];

  return (
    <section className="py-16 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800 text-slate-800 dark:text-slate-200">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-black mb-2 text-slate-850 dark:text-slate-100 tracking-tight">Loved by Homeowners & Architects</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-12">Hear stories from our custom woodworking projects</p>
        
        <div className="relative min-h-[250px] flex items-center justify-center">
          {/* Navigation buttons */}
          <button 
            onClick={handlePrev}
            className="absolute left-0 z-10 w-10 h-10 rounded-full bg-white dark:bg-slate-800 border border-solid border-slate-200 dark:border-slate-700 shadow-md flex items-center justify-center cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            <FiChevronLeft size={20} />
          </button>
          
          <button 
            onClick={handleNext}
            className="absolute right-0 z-10 w-10 h-10 rounded-full bg-white dark:bg-slate-800 border border-solid border-slate-200 dark:border-slate-700 shadow-md flex items-center justify-center cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            <FiChevronRight size={20} />
          </button>

          {/* Carousel Slide */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="px-12 max-w-2xl"
            >
              <div className="flex justify-center gap-1 mb-4 text-amber-500">
                {[...Array(current.rating)].map((_, i) => (
                  <FiStar key={i} className="fill-amber-500" size={18} />
                ))}
              </div>

              <blockquote className="text-lg font-medium italic text-slate-700 dark:text-slate-350 leading-relaxed mb-6">
                "{current.quote}"
              </blockquote>

              <div className="flex items-center justify-center gap-3">
                <div className={`w-12 h-12 rounded-full ${current.avatarBg} text-white flex items-center justify-center font-bold text-lg shadow-sm`}>
                  {current.avatar}
                </div>
                <div className="text-left">
                  <cite className="not-italic font-bold text-slate-800 dark:text-slate-100 block text-sm">{current.name}</cite>
                  <span className="text-slate-500 dark:text-slate-400 text-xs block">{current.role} &bull; Project: <strong className="text-amber-800 dark:text-amber-500">{current.project}</strong></span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setIndex(i)}
              className={`w-2.5 h-2.5 rounded-full border-none cursor-pointer transition-all duration-355 ${
                index === i 
                  ? 'bg-amber-800 dark:bg-amber-500 w-6' 
                  : 'bg-slate-300 dark:bg-slate-650'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
