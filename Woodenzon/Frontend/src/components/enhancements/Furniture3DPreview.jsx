import React, { useState } from 'react';
import { FiRotateCcw, FiLayers, FiMaximize, FiInfo } from 'react-icons/fi';

const MATERIALS = [
  { id: 'teak', name: 'Burmese Teak', color: 'bg-amber-700', texture: 'linear-gradient(45deg, #a16207 25%, #854d0e 25%, #854d0e 50%, #a16207 50%, #a16207 75%, #854d0e 75%)' },
  { id: 'walnut', name: 'Black Walnut', color: 'bg-amber-950', texture: 'linear-gradient(45deg, #451a03 25%, #220f06 25%, #220f06 50%, #451a03 50%, #451a03 75%, #220f06 75%)' },
  { id: 'maple', name: 'Hard Maple', color: 'bg-orange-100', texture: 'linear-gradient(45deg, #ffedd5 25%, #fed7aa 25%, #fed7aa 50%, #ffedd5 50%, #ffedd5 75%, #fed7aa 75%)' }
];

export default function Furniture3DPreview() {
  const [rotation, setRotation] = useState(45);
  const [selectedMaterial, setSelectedMaterial] = useState(MATERIALS[0]);
  const [showWireframe, setShowWireframe] = useState(false);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-solid border-slate-200 dark:border-slate-700 p-6 shadow-sm font-sans w-full max-w-lg mx-auto my-6">
      
      {/* Title */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Interactive 3D Previewer</h4>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Customize wood finishings & rotate perspective</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowWireframe(!showWireframe)}
            className={`p-1.5 rounded-lg border border-solid cursor-pointer transition-colors ${
              showWireframe 
                ? 'bg-amber-800 border-amber-800 text-white dark:bg-amber-500 dark:border-amber-500' 
                : 'bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-655 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
            }`}
            title="Toggle Wireframe Blueprint"
          >
            <FiLayers size={14} />
          </button>
        </div>
      </div>

      {/* 3D Canvas Box */}
      <div className="relative h-64 bg-slate-50 dark:bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center border border-solid border-slate-100 dark:border-slate-800 perspective-1000">
        
        {/* Dimension overlays if wireframe is active */}
        {showWireframe && (
          <div className="absolute inset-4 border border-dashed border-amber-500/40 rounded flex flex-col justify-between p-2 text-[9px] text-amber-600 font-mono pointer-events-none select-none z-10">
            <div className="flex justify-between">
              <span>W: 120cm</span>
              <span>D: 60cm</span>
            </div>
            <div className="text-center font-bold">GRID CLEARANCE: SAFE</div>
            <div className="flex justify-between items-end">
              <span>H: 75cm</span>
              <span>ANGLE: {rotation}°</span>
            </div>
          </div>
        )}

        {/* Rotatable Box Model representing furniture */}
        <div 
          className="w-36 h-36 relative transition-transform duration-100 ease-out preserve-3d"
          style={{ 
            transform: `rotateX(-15deg) rotateY(${rotation}deg)`,
          }}
        >
          {/* Box Sides */}
          {/* Front */}
          <div 
            className="absolute inset-0 border border-solid border-white/20 shadow-md flex items-center justify-center font-black text-white/50 text-3xl rounded-lg"
            style={{ 
              transform: 'translateZ(72px)', 
              background: selectedMaterial.texture,
              backgroundSize: '20px 20px',
              opacity: showWireframe ? 0.3 : 1,
              border: showWireframe ? '2px dashed #d97706' : '1px solid rgba(255,255,255,0.2)'
            }}
          >
            {showWireframe ? '' : '🪑'}
          </div>
          {/* Back */}
          <div 
            className="absolute inset-0 border border-solid border-white/20 rounded-lg"
            style={{ 
              transform: 'rotateY(180deg) translateZ(72px)', 
              background: selectedMaterial.texture,
              backgroundSize: '20px 20px',
              opacity: showWireframe ? 0.2 : 0.9,
              border: showWireframe ? '1px dashed #d97706' : '1px solid rgba(255,255,255,0.1)'
            }}
          />
          {/* Top */}
          <div 
            className="absolute left-0 right-0 h-36 border border-solid border-white/25 rounded-lg"
            style={{ 
              top: 0,
              transform: 'rotateX(90deg) translateZ(72px)', 
              background: selectedMaterial.texture,
              backgroundSize: '20px 20px',
              opacity: showWireframe ? 0.3 : 1,
              border: showWireframe ? '2px dashed #d97706' : '1px solid rgba(255,255,255,0.2)'
            }}
          />
          {/* Bottom */}
          <div 
            className="absolute left-0 right-0 h-36 border border-solid border-white/10 rounded-lg"
            style={{ 
              top: 0,
              transform: 'rotateX(-90deg) translateZ(72px)', 
              background: '#000',
              opacity: showWireframe ? 0.2 : 0.6 
            }}
          />
          {/* Right */}
          <div 
            className="absolute top-0 bottom-0 w-36 border border-solid border-white/20 rounded-lg"
            style={{ 
              left: 0,
              transform: 'rotateY(90deg) translateZ(72px)', 
              background: selectedMaterial.texture,
              backgroundSize: '20px 20px',
              opacity: showWireframe ? 0.3 : 0.95,
              border: showWireframe ? '1px dashed #d97706' : '1px solid rgba(255,255,255,0.2)'
            }}
          />
          {/* Left */}
          <div 
            className="absolute top-0 bottom-0 w-36 border border-solid border-white/20 rounded-lg"
            style={{ 
              left: 0,
              transform: 'rotateY(-90deg) translateZ(72px)', 
              background: selectedMaterial.texture,
              backgroundSize: '20px 20px',
              opacity: showWireframe ? 0.3 : 0.95,
              border: showWireframe ? '1px dashed #d97706' : '1px solid rgba(255,255,255,0.2)'
            }}
          />
        </div>

        {/* Perspective helper */}
        <div className="absolute bottom-3 left-3 text-[10px] text-slate-400 font-medium flex items-center gap-1">
          <FiInfo size={12} /> Drag slider below to rotate
        </div>
      </div>

      {/* Rotation Slider Control */}
      <div className="my-6 space-y-2">
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-500 font-bold">Rotate Angle:</span>
          <span className="text-slate-700 dark:text-slate-350 font-mono font-bold">{rotation}°</span>
        </div>
        <input
          type="range"
          min="0"
          max="360"
          value={rotation}
          onChange={e => setRotation(parseInt(e.target.value))}
          className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-800"
        />
      </div>

      {/* Material Selector buttons */}
      <div className="space-y-2">
        <span className="text-xs text-slate-500 font-bold block">Apply Finish Layer:</span>
        <div className="flex gap-2">
          {MATERIALS.map(mat => (
            <button
              key={mat.id}
              onClick={() => setSelectedMaterial(mat)}
              className={`flex-1 p-2.5 rounded-xl border border-solid cursor-pointer flex items-center gap-2 transition-all ${
                selectedMaterial.id === mat.id 
                  ? 'border-amber-800 bg-amber-800/10 text-amber-800 dark:border-amber-500 dark:text-amber-500 dark:bg-amber-500/10 font-bold' 
                  : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800 text-slate-650 dark:text-slate-300'
              }`}
            >
              <span className={`w-3.5 h-3.5 rounded-full ${mat.color} border border-solid border-white/20`} />
              <span className="text-[10px]">{mat.name}</span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
