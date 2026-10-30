import React, { useState } from 'react';
import { FiDollarSign, FiInfo } from 'react-icons/fi';

const TIMBER_TYPES = [
  { name: "Burmese Teak", rate: 550, quality: "Outstanding durability, highly resistant to termites and moisture." },
  { name: "Black Walnut", rate: 650, quality: "Deep chocolate brown colors, beautiful prominent grains." },
  { name: "Reclaimed Pine", rate: 250, quality: "Lightweight, rustic appearance, great eco-friendly wood choice." },
  { name: "Premium Engineered MDF", rate: 120, quality: "Completely flat surface, excellent for custom color lacquer spraying." }
];

export default function MaterialEstimator() {
  const [selectedWood, setSelectedWood] = useState(TIMBER_TYPES[0]);
  const [length, setLength] = useState(6);
  const [width, setWidth] = useState(4);
  const [complexity, setComplexity] = useState("Standard"); // Standard, Complex, Intricate

  // Cost calculations
  const sqft = length * width;
  const woodCost = sqft * selectedWood.rate;
  
  let complexityMultiplier = 1.0;
  if (complexity === "Complex") complexityMultiplier = 1.25;
  if (complexity === "Intricate") complexityMultiplier = 1.5;

  const joineryCost = Math.round(1500 * complexityMultiplier);
  const polishCost = Math.round((sqft * 80) + 1000);
  const laborCost = Math.round((woodCost * 0.25) * complexityMultiplier);
  const totalCost = woodCost + joineryCost + polishCost + laborCost;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-solid border-slate-200 dark:border-slate-700 p-6 shadow-sm font-sans w-full max-w-lg mx-auto my-6">
      
      {/* Title */}
      <div className="flex items-center gap-2 mb-6 pb-4 border-b border-solid border-slate-100 dark:border-slate-700">
        <FiDollarSign className="text-amber-800 dark:text-amber-500" size={20} />
        <div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Material Cost Estimator</h4>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Calculate itemized budget estimates instantly</p>
        </div>
      </div>

      {/* Timber Selector */}
      <div className="space-y-2 mb-4">
        <span className="text-xs text-slate-500 font-bold block">1. Select Wood Base:</span>
        <div className="grid grid-cols-2 gap-2">
          {TIMBER_TYPES.map(wood => (
            <button
              key={wood.name}
              onClick={() => setSelectedWood(wood)}
              className={`p-3 text-left rounded-xl border border-solid cursor-pointer transition-colors ${
                selectedWood.name === wood.name 
                  ? 'border-amber-800 bg-amber-800/10 text-amber-800 dark:border-amber-500 dark:text-amber-500 dark:bg-amber-500/10 font-bold' 
                  : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900 text-slate-650 dark:text-slate-300'
              }`}
            >
              <span className="text-xs block">{wood.name}</span>
              <span className="text-[9px] font-mono text-slate-500 block mt-0.5">₹{wood.rate}/sq.ft</span>
            </button>
          ))}
        </div>
        <p className="text-[9px] text-slate-500 dark:text-slate-450 flex items-start gap-1 mt-1 leading-normal italic">
          <FiInfo className="mt-0.5 flex-shrink-0" size={10} /> {selectedWood.quality}
        </p>
      </div>

      {/* Dimensions inputs */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="space-y-1">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-500 font-bold">Length (feet):</span>
            <strong className="text-slate-700 dark:text-slate-350">{length} ft</strong>
          </div>
          <input
            type="range" min="1" max="15" value={length}
            onChange={e => setLength(parseInt(e.target.value))}
            className="w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-800"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-500 font-bold">Width (feet):</span>
            <strong className="text-slate-700 dark:text-slate-350">{width} ft</strong>
          </div>
          <input
            type="range" min="1" max="12" value={width}
            onChange={e => setWidth(parseInt(e.target.value))}
            className="w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-800"
          />
        </div>
      </div>

      {/* Design Complexity */}
      <div className="space-y-2 mb-6">
        <span className="text-xs text-slate-500 font-bold block">2. Carving & Joinery Complexity:</span>
        <div className="flex gap-2">
          {["Standard", "Complex", "Intricate"].map(comp => (
            <button
              key={comp}
              onClick={() => setComplexity(comp)}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg border border-solid cursor-pointer transition-colors ${
                complexity === comp 
                  ? 'bg-amber-800 text-white border-amber-800 dark:bg-amber-500 dark:border-amber-500' 
                  : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {comp}
            </button>
          ))}
        </div>
      </div>

      {/* Pricing breakdown */}
      <div className="border-t border-solid border-slate-100 dark:border-slate-700 pt-4 space-y-2.5">
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-500">Timber Cost ({sqft} sq.ft):</span>
          <span className="font-mono text-slate-800 dark:text-slate-200">₹{woodCost.toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-500">Premium Joinery & Hardware:</span>
          <span className="font-mono text-slate-800 dark:text-slate-200">₹{joineryCost.toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-500">Polishing & Lacquer finish:</span>
          <span className="font-mono text-slate-800 dark:text-slate-200">₹{polishCost.toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-500">Carpenter Labor Charges:</span>
          <span className="font-mono text-slate-800 dark:text-slate-200">₹{laborCost.toLocaleString()}</span>
        </div>
        
        {/* Total Cost */}
        <div className="flex justify-between items-center pt-3 border-t border-solid border-slate-100 dark:border-slate-700 text-slate-800 dark:text-slate-150 font-bold">
          <span className="text-sm">Total Estimated Budget:</span>
          <span className="text-lg font-black text-amber-850 dark:text-amber-500 font-mono">₹{totalCost.toLocaleString()}</span>
        </div>
      </div>

    </div>
  );
}
