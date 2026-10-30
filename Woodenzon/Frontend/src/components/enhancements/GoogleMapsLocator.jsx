import React, { useState } from 'react';
import { FiMapPin, FiNavigation, FiPhone, FiStar } from 'react-icons/fi';

const LOCATIONS = [
  { id: 1, name: "John Smith", distance: "1.2 km away", coordinates: "x: 40%, y: 35%", rating: 4.9, location: "Bengaluru Sector 4" },
  { id: 2, name: "Mike Johnson", distance: "2.5 km away", coordinates: "x: 65%, y: 55%", rating: 4.8, location: "Indiranagar Metro Rd" },
  { id: 3, name: "David Brown", distance: "3.1 km away", coordinates: "x: 25%, y: 70%", rating: 5.0, location: "Koramangala 5th Block" },
];

export default function GoogleMapsLocator() {
  const [selected, setSelected] = useState(LOCATIONS[0]);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-solid border-slate-200 dark:border-slate-700 p-6 shadow-sm font-sans w-full max-w-3xl mx-auto my-6 flex flex-col md:flex-row gap-6">
      
      {/* List Panel */}
      <div className="md:w-1/3 space-y-4">
        <div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm flex items-center gap-1">
            <FiMapPin size={16} className="text-amber-800 dark:text-amber-505" /> Nearby Specialists
          </h4>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Find registered carpenters near you</p>
        </div>

        <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
          {LOCATIONS.map(loc => (
            <button
              key={loc.id}
              onClick={() => setSelected(loc)}
              className={`w-full p-3 text-left rounded-xl border border-solid cursor-pointer transition-colors block ${
                selected.id === loc.id 
                  ? 'border-amber-800 bg-amber-800/10 text-amber-800 dark:border-amber-500 dark:text-amber-500 dark:bg-amber-500/10' 
                  : 'border-slate-250 bg-slate-50 dark:border-slate-700 dark:bg-slate-900 text-slate-650 dark:text-slate-350 hover:bg-slate-100'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold block">{loc.name}</span>
                <span className="text-[9px] bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-1.5 py-0.5 rounded font-mono font-medium">{loc.distance}</span>
              </div>
              <span className="text-[10px] text-slate-500 dark:text-slate-450 block mt-1">{loc.location}</span>
              
              <div className="flex items-center gap-1.5 mt-2 text-[9px] text-slate-600 dark:text-slate-400">
                <FiStar className="text-amber-500 fill-amber-500" size={10} />
                <span className="font-bold">{loc.rating}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Map visual canvas panel */}
      <div className="flex-1 h-[320px] bg-slate-100 dark:bg-slate-900 rounded-xl relative overflow-hidden border border-solid border-slate-200 dark:border-slate-800 select-none">
        
        {/* Mock Map Grid lines */}
        <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-20 pointer-events-none">
          {[...Array(36)].map((_, i) => (
            <div key={i} className="border border-solid border-slate-400 dark:border-slate-700" />
          ))}
        </div>

        {/* Mock Map Streets */}
        <div className="absolute top-1/3 left-0 right-0 h-4 bg-slate-200 dark:bg-slate-800/50 -rotate-6 transform origin-center" />
        <div className="absolute left-1/3 top-0 bottom-0 w-4 bg-slate-200 dark:bg-slate-800/50 rotate-12 transform origin-center" />
        <div className="absolute right-1/4 top-0 bottom-0 w-6 bg-slate-200 dark:bg-slate-800/50 -rotate-12 transform origin-center" />

        {/* Active Coordinates Markers */}
        {LOCATIONS.map(loc => {
          const isSelected = selected.id === loc.id;
          
          // Parse values from string coord placeholder
          const [xStr, yStr] = loc.coordinates.split(', ');
          const xVal = xStr.split(': ')[1];
          const yVal = yStr.split(': ')[1];

          return (
            <button
              key={loc.id}
              onClick={() => setSelected(loc)}
              style={{ left: xVal, top: yVal }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10 bg-transparent border-none cursor-pointer flex flex-col items-center group"
            >
              {/* Marker pin */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-transform ${
                isSelected 
                  ? 'bg-amber-800 text-white scale-110 z-20' 
                  : 'bg-white dark:bg-slate-800 text-amber-850 dark:text-amber-500 hover:scale-105'
              }`}>
                <FiMapPin size={16} className={isSelected ? 'animate-bounce' : ''} />
              </div>
              
              {/* Tooltip label */}
              <div className="bg-slate-950/80 text-white text-[9px] font-bold px-2 py-0.5 rounded shadow mt-1 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                {loc.name}
              </div>
            </button>
          );
        })}

        {/* Selected info card overlay at bottom of map */}
        <div className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-slate-800/90 border border-solid border-slate-200 dark:border-slate-700 p-3 rounded-xl shadow-lg backdrop-blur-sm flex justify-between items-center z-15">
          <div>
            <h5 className="text-xs font-bold text-slate-800 dark:text-white leading-tight">{selected.name}</h5>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 block">{selected.location} &bull; {selected.distance}</span>
          </div>

          <button
            onClick={() => alert(`Navigating route maps coordinates details to: "${selected.name}"'s workshop...`)}
            className="p-2 bg-amber-800 hover:bg-amber-700 text-white rounded-lg border-none cursor-pointer shadow-xs transition-colors flex items-center gap-1.5 font-bold text-[10px]"
          >
            <FiNavigation size={12} /> Get Directions
          </button>
        </div>

      </div>

    </div>
  );
}
