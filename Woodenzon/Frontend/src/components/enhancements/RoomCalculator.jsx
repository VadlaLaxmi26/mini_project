import React, { useState } from 'react';
import { FiGrid, FiAlertTriangle, FiCheckCircle } from 'react-icons/fi';

export default function RoomCalculator() {
  const [length, setLength] = useState(12);
  const [width, setWidth] = useState(10);
  const [height, setHeight] = useState(9);

  const sqft = length * width;
  
  // Calculate suggestions
  let maxBed = "King Size Bed (fits comfortably)";
  let maxTable = "6-Seater Dining Set (fits comfortably)";
  let clearWarning = false;

  if (sqft < 80) {
    maxBed = "Single / Twin Bed (highly recommended for space)";
    maxTable = "2-Seater Café Table";
    clearWarning = true;
  } else if (sqft < 120) {
    maxBed = "Queen Size Bed (fits tight)";
    maxTable = "4-Seater Dining Set";
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-solid border-slate-200 dark:border-slate-700 p-6 shadow-sm font-sans w-full max-w-lg mx-auto my-6">
      
      {/* Title */}
      <div className="flex items-center gap-2 mb-6 pb-4 border-b border-solid border-slate-100 dark:border-slate-700">
        <FiGrid className="text-amber-800 dark:text-amber-500" size={20} />
        <div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Room Clearance & Fit Estimator</h4>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Determine maximum furniture dimensions safely</p>
        </div>
      </div>

      {/* Input Sliders */}
      <div className="space-y-4 mb-6">
        <div className="space-y-1">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-500 font-bold">Room Length (feet):</span>
            <strong className="text-slate-700 dark:text-slate-350">{length} ft</strong>
          </div>
          <input
            type="range" min="6" max="30" value={length}
            onChange={e => setLength(parseInt(e.target.value))}
            className="w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-800"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-500 font-bold">Room Width (feet):</span>
            <strong className="text-slate-700 dark:text-slate-350">{width} ft</strong>
          </div>
          <input
            type="range" min="6" max="30" value={width}
            onChange={e => setWidth(parseInt(e.target.value))}
            className="w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-800"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-500 font-bold">Ceiling Height (feet):</span>
            <strong className="text-slate-700 dark:text-slate-350">{height} ft</strong>
          </div>
          <input
            type="range" min="7" max="15" value={height}
            onChange={e => setHeight(parseInt(e.target.value))}
            className="w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-800"
          />
        </div>
      </div>

      {/* Math Metrics Grid */}
      <div className="bg-slate-50 dark:bg-slate-900 border border-solid border-slate-200 dark:border-slate-800 rounded-xl p-4 mb-6 grid grid-cols-2 gap-4 text-center">
        <div>
          <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wider block">Floor Area</span>
          <strong className="text-xl font-black text-slate-800 dark:text-white mt-1 block">{sqft} sq.ft</strong>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wider block">Room Volume</span>
          <strong className="text-xl font-black text-slate-800 dark:text-white mt-1 block">{sqft * height} cu.ft</strong>
        </div>
      </div>

      {/* Suggestions Output */}
      <div className="space-y-3">
        <h5 className="text-xs font-bold text-slate-750 dark:text-slate-350">Space Planning Recommendations:</h5>
        
        <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-solid border-emerald-250 dark:border-emerald-800 rounded-xl p-3 flex gap-2.5 items-start text-xs text-emerald-800 dark:text-emerald-400">
          <FiCheckCircle size={16} className="mt-0.5 flex-shrink-0" />
          <div>
            <strong className="block mb-0.5">Recommended Bed:</strong>
            {maxBed}
          </div>
        </div>

        <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-solid border-emerald-250 dark:border-emerald-800 rounded-xl p-3 flex gap-2.5 items-start text-xs text-emerald-800 dark:text-emerald-400">
          <FiCheckCircle size={16} className="mt-0.5 flex-shrink-0" />
          <div>
            <strong className="block mb-0.5">Recommended Dining Table:</strong>
            {maxTable}
          </div>
        </div>

        {clearWarning && (
          <div className="bg-amber-50 dark:bg-amber-950/20 border border-solid border-amber-250 dark:border-amber-800 rounded-xl p-3 flex gap-2.5 items-start text-xs text-amber-800 dark:text-amber-400">
            <FiAlertTriangle size={16} className="mt-0.5 flex-shrink-0 text-amber-600" />
            <div>
              <strong className="block mb-0.5">Clearance Warning!</strong>
              Your floor area is tight. Ensure at least 3 feet of passage clearance around cabinet door swings or bed edges.
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
