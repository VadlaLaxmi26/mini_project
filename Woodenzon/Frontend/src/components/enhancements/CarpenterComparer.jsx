import React, { useState } from 'react';
import { FiX, FiCheck, FiStar, FiAlertCircle } from 'react-icons/fi';

const CARPENTERS_DEMO = [
  { id: 1, name: "John Smith", exp: "10 Years", rate: 500, rating: 4.9, reviews: 150, avail: "Available Today", specialty: "Custom Furniture", joinery: "Premium Box Joints" },
  { id: 2, name: "Mike Johnson", exp: "8 Years", rate: 450, rating: 4.8, reviews: 120, avail: "Next Week", specialty: "Modern Restorations", joinery: "Mortise & Tenon" },
  { id: 3, name: "David Brown", exp: "15 Years", rate: 600, rating: 5.0, reviews: 200, avail: "Available Today", specialty: "Cabinetry & Carvings", joinery: "Traditional Dovetail" }
];

export default function CarpenterComparer() {
  const [selected, setSelected] = useState(CARPENTERS_DEMO);

  const handleRemove = (id) => {
    setSelected(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-solid border-slate-200 dark:border-slate-700 p-6 shadow-sm font-sans w-full max-w-3xl mx-auto my-6 overflow-x-auto">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-solid border-slate-100 dark:border-slate-700 min-w-[500px]">
        <div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Professional Comparison Matrix</h4>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Compare credentials side-by-side to book the right specialist</p>
        </div>
        {selected.length < CARPENTERS_DEMO.length && (
          <button
            onClick={() => setSelected(CARPENTERS_DEMO)}
            className="text-xs text-amber-800 dark:text-amber-500 font-bold bg-transparent border-none cursor-pointer"
          >
            Reset List
          </button>
        )}
      </div>

      {selected.length === 0 ? (
        <div className="text-center py-8 text-slate-500 text-xs">
          No carpenters selected for comparison. Click reset to seed standard list.
        </div>
      ) : (
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-solid border-slate-200 dark:border-slate-700">
              <th className="py-3 text-xs font-black text-slate-400 uppercase w-1/4">Credentials</th>
              {selected.map(c => (
                <th key={c.id} className="py-3 px-4 text-xs font-bold text-slate-800 dark:text-slate-100 relative">
                  <div className="flex justify-between items-center">
                    <span>{c.name}</span>
                    <button
                      onClick={() => handleRemove(c.id)}
                      className="p-1 bg-transparent hover:bg-slate-100 dark:hover:bg-slate-700 rounded text-slate-400 hover:text-rose-500 border-none cursor-pointer flex items-center"
                    >
                      <FiX size={12} />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-xs">
            {/* Experience */}
            <tr className="border-b border-solid border-slate-100 dark:border-slate-750">
              <td className="py-3 font-bold text-slate-500">Experience:</td>
              {selected.map(c => (
                <td key={c.id} className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{c.exp}</td>
              ))}
            </tr>

            {/* Hourly Rate */}
            <tr className="border-b border-solid border-slate-100 dark:border-slate-750">
              <td className="py-3 font-bold text-slate-500">Hourly Rate:</td>
              {selected.map(c => (
                <td key={c.id} className="py-3 px-4 font-mono font-bold text-slate-850 dark:text-slate-205">₹{c.rate}/hr</td>
              ))}
            </tr>

            {/* Rating */}
            <tr className="border-b border-solid border-slate-100 dark:border-slate-750">
              <td className="py-3 font-bold text-slate-500">Rating & Reviews:</td>
              {selected.map(c => (
                <td key={c.id} className="py-3 px-4">
                  <div className="flex items-center gap-1">
                    <FiStar className="text-amber-500 fill-amber-500" size={13} />
                    <span className="font-bold">{c.rating}</span>
                    <span className="text-[10px] text-slate-500">({c.reviews} reviews)</span>
                  </div>
                </td>
              ))}
            </tr>

            {/* Availability */}
            <tr className="border-b border-solid border-slate-100 dark:border-slate-750">
              <td className="py-3 font-bold text-slate-500">Next Slot Available:</td>
              {selected.map(c => {
                const isAvail = c.avail.includes("Today");
                return (
                  <td key={c.id} className="py-3 px-4">
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                      isAvail 
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400' 
                        : 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400'
                    }`}>
                      {c.avail}
                    </span>
                  </td>
                );
              })}
            </tr>

            {/* Specialty */}
            <tr className="border-b border-solid border-slate-100 dark:border-slate-750">
              <td className="py-3 font-bold text-slate-500">Primary Specialty:</td>
              {selected.map(c => (
                <td key={c.id} className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{c.specialty}</td>
              ))}
            </tr>

            {/* Preferred Joinery Style */}
            <tr className="border-b border-solid border-slate-150 dark:border-slate-700">
              <td className="py-3 font-bold text-slate-500">Preferred Joinery:</td>
              {selected.map(c => (
                <td key={c.id} className="py-3 px-4 text-amber-800 dark:text-amber-500 font-bold">{c.joinery}</td>
              ))}
            </tr>
          </tbody>
        </table>
      )}

    </div>
  );
}
