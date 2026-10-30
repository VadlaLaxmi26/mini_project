import React, { useState, useRef } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleTouchMove = (e) => {
    if (!e.touches[0]) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e) => {
    if (e.buttons !== 1) return; // Only trigger if mouse button is held down
    handleMove(e.clientX);
  };

  return (
    <section className="py-16 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-black mb-2 text-slate-850 dark:text-slate-100 tracking-tight">Expert Restorations</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-10">Slide to compare raw wood/old cabinets with our premium finishings</p>

        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          onClick={(e) => handleMove(e.clientX)}
          className="relative w-full h-[400px] rounded-2xl overflow-hidden shadow-lg select-none cursor-ew-resize border border-solid border-slate-200 dark:border-slate-800"
        >
          {/* AFTER (Right Image) */}
          <div className="absolute inset-0 w-full h-full bg-slate-800 flex items-center justify-center">
            {/* Mocked Premium Wood/Finished Piece representation using styling/gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-amber-900/90 to-amber-950/90 flex flex-col items-center justify-center p-6 text-center">
              <span className="text-6xl mb-4">🪑</span>
              <h3 className="text-2xl font-bold text-amber-200">Finished Premium Teak Finish</h3>
              <p className="text-amber-100 text-xs max-w-sm mt-1">Multi-layered wood polish, reinforced joint brackets, and bespoke brass hardware handle details.</p>
              <div className="absolute bottom-4 right-4 bg-black/40 text-white text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded">
                Finished
              </div>
            </div>
          </div>

          {/* BEFORE (Left Image, width controlled by sliderPosition) */}
          <div 
            className="absolute inset-0 h-full overflow-hidden bg-slate-400 z-10"
            style={{ width: `${sliderPosition}%` }}
          >
            {/* Same dimensions, absolute positioned mock for before */}
            <div 
              className="absolute inset-0 bg-gradient-to-r from-zinc-700/90 to-zinc-800/90 flex flex-col items-center justify-center p-6 text-center text-zinc-100"
              style={{ width: containerRef.current?.getBoundingClientRect().width || 800 }}
            >
              <span className="text-6xl mb-4 opacity-50 grayscale">🪑</span>
              <h3 className="text-2xl font-bold text-zinc-300">Raw Wood / Broken Joints</h3>
              <p className="text-zinc-400 text-xs max-w-sm mt-1">Cracked logs, old faded paint layering, splitting edges, and rusted joints needing restoration.</p>
              <div className="absolute bottom-4 left-4 bg-black/40 text-white text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded">
                Before
              </div>
            </div>
          </div>

          {/* SLIDER BAR HANDLE */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-white hover:bg-amber-400 z-20 shadow cursor-ew-resize flex items-center justify-center"
            style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
          >
            <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 border-2 border-solid border-slate-350 dark:border-slate-650 flex items-center justify-center shadow-lg text-slate-600 dark:text-slate-300 hover:scale-105 active:scale-95 transition-all">
              <FiChevronLeft size={16} />
              <FiChevronRight size={16} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
