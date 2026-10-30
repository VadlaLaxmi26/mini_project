import { useState } from 'react';
import { FiSliders, FiCheckCircle, FiAlertCircle, FiLayers, FiMaximize2 } from 'react-icons/fi';

const FURNITURE_PRESETS = [
  {
    id: 'sofa3',
    name: '3-Seater Heritage Teak Sofa',
    widthFt: 7.2,
    depthFt: 3.2,
    minRoomArea: 100,
    idealFor: 'Living Rooms (10x10 ft or larger)'
  },
  {
    id: 'bedKing',
    name: 'Hydraulic King Bed (78" x 72")',
    widthFt: 6.8,
    depthFt: 7.0,
    minRoomArea: 130,
    idealFor: 'Master Bedrooms (12x12 ft or larger)'
  },
  {
    id: 'dining6',
    name: '6-Seater Solid Sheesham Dining Suite',
    widthFt: 6.0,
    depthFt: 5.5,
    minRoomArea: 110,
    idealFor: 'Dining Halls (11x11 ft or larger)'
  },
  {
    id: 'deskLoft',
    name: 'Industrial Iron & Oak Executive Desk',
    widthFt: 5.0,
    depthFt: 2.5,
    minRoomArea: 70,
    idealFor: 'Study & WFH Spaces (8x8 ft or larger)'
  }
];

function LiveRoomScaleCalculator() {
  const [roomWidth, setRoomWidth] = useState(14); // in ft
  const [roomLength, setRoomLength] = useState(16); // in ft
  const [selectedPresetId, setSelectedPresetId] = useState('sofa3');

  const selectedPreset = FURNITURE_PRESETS.find(p => p.id === selectedPresetId) || FURNITURE_PRESETS[0];

  const totalRoomAreaSqFt = roomWidth * roomLength;
  const furnitureAreaSqFt = (selectedPreset.widthFt * selectedPreset.depthFt).toFixed(1);
  const remainingFloorPercent = Math.round(((totalRoomAreaSqFt - furnitureAreaSqFt) / totalRoomAreaSqFt) * 100);

  // Clearance rating
  const isOptimalFit = totalRoomAreaSqFt >= selectedPreset.minRoomArea;
  const clearanceWalkingWidth = ((roomWidth - selectedPreset.widthFt) / 2).toFixed(1);

  return (
    <section style={{ padding: '0 0 40px' }}>
      <div className="container">
        <div
          style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #fdf8f4 100%)',
            borderRadius: '24px',
            padding: '32px',
            border: '1.5px solid #fed7aa',
            boxShadow: '0 8px 25px rgba(254, 215, 170, 0.3)'
          }}
        >
          {/* Header */}
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 24px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#fdf6f0', color: '#8B4513', padding: '4px 12px', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 800, marginBottom: '6px' }}>
              <FiMaximize2 size={13} /> REAL-TIME ROOM FIT CALCULATOR
            </div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0f172a', margin: '0 0 6px' }}>
              Live 2D Room Dimension & Walking Clearance Simulator
            </h2>
            <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>
              Adjust your room dimensions in real-time to check walking corridors and floor space before buying.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '32px', alignItems: 'center' }}>
            {/* Interactive Sliders & Presets */}
            <div>
              {/* Furniture Preset Switcher */}
              <label style={{ fontSize: '0.8rem', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '8px' }}>
                1. Select Furniture Piece:
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '20px' }}>
                {FURNITURE_PRESETS.map((p) => {
                  const isSelected = selectedPresetId === p.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPresetId(p.id)}
                      style={{
                        padding: '10px 12px',
                        borderRadius: '12px',
                        border: isSelected ? '2px solid #8B4513' : '1px solid #cbd5e1',
                        background: isSelected ? '#8B4513' : '#ffffff',
                        color: isSelected ? '#ffffff' : '#1e293b',
                        fontWeight: 800,
                        fontSize: '0.78rem',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      {p.name}
                    </button>
                  );
                })}
              </div>

              {/* Sliders */}
              <div style={{ background: '#ffffff', padding: '18px', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', fontWeight: 800, marginBottom: '6px' }}>
                    <span style={{ color: '#0f172a' }}>Room Width (Wall to Wall):</span>
                    <span style={{ color: '#8B4513', fontWeight: 900 }}>{roomWidth} Feet ({Math.round(roomWidth * 12)} inches)</span>
                  </div>
                  <input
                    type="range"
                    min="8"
                    max="26"
                    step="1"
                    value={roomWidth}
                    onChange={(e) => setRoomWidth(Number(e.target.value))}
                    style={{ width: '100%', accentColor: '#8B4513', cursor: 'pointer' }}
                  />
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', fontWeight: 800, marginBottom: '6px' }}>
                    <span style={{ color: '#0f172a' }}>Room Length (Wall to Wall):</span>
                    <span style={{ color: '#8B4513', fontWeight: 900 }}>{roomLength} Feet ({Math.round(roomLength * 12)} inches)</span>
                  </div>
                  <input
                    type="range"
                    min="8"
                    max="30"
                    step="1"
                    value={roomLength}
                    onChange={(e) => setRoomLength(Number(e.target.value))}
                    style={{ width: '100%', accentColor: '#8B4513', cursor: 'pointer' }}
                  />
                </div>
              </div>

              {/* Real-time Metric Indicators */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginTop: '16px' }}>
                <div style={{ background: '#ffffff', padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 700 }}>Total Floor Area</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0f172a' }}>{totalRoomAreaSqFt} sq.ft</div>
                </div>

                <div style={{ background: '#ffffff', padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 700 }}>Walking Clearance</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#16a34a' }}>~{clearanceWalkingWidth} ft sides</div>
                </div>

                <div style={{ background: '#ffffff', padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 700 }}>Free Open Floor</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#8B4513' }}>{remainingFloorPercent}%</div>
                </div>
              </div>
            </div>

            {/* Live 2D Visual Blueprint Render Box */}
            <div
              style={{
                background: '#0f172a',
                borderRadius: '20px',
                padding: '24px',
                color: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                minHeight: '340px',
                position: 'relative'
              }}
            >
              <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8' }}>LIVE 2D TOP-DOWN BLUEPRINT</span>
                <span style={{ fontSize: '0.72rem', color: isOptimalFit ? '#4ade80' : '#f87171', fontWeight: 900 }}>
                  {isOptimalFit ? '✓ PERFECT AIRY FIT' : '⚠️ COMPACT FIT'}
                </span>
              </div>

              {/* 2D Room Box */}
              <div
                style={{
                  width: '85%',
                  height: '200px',
                  border: '2px dashed #475569',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  background: 'rgba(255,255,255,0.02)'
                }}
              >
                {/* Simulated Furniture in room */}
                <div
                  style={{
                    width: `${Math.min(75, Math.max(30, (selectedPreset.widthFt / roomWidth) * 100))}%`,
                    height: `${Math.min(75, Math.max(30, (selectedPreset.depthFt / roomLength) * 100))}%`,
                    background: 'linear-gradient(135deg, #8B4513 0%, #f59e0b 100%)',
                    borderRadius: '8px',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '6px',
                    textAlign: 'center',
                    border: '1.5px solid rgba(255,255,255,0.4)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <span style={{ fontSize: '0.75rem', fontWeight: 900, color: '#fff', lineHeight: 1.1 }}>
                    {selectedPreset.name.split(' ')[0]}
                  </span>
                  <span style={{ fontSize: '0.65rem', color: '#fef08a' }}>
                    {selectedPreset.widthFt}' x {selectedPreset.depthFt}'
                  </span>
                </div>

                {/* Dimension callouts */}
                <span style={{ position: 'absolute', top: '-18px', fontSize: '0.7rem', color: '#94a3b8' }}>
                  {roomWidth} ft width
                </span>
                <span style={{ position: 'absolute', right: '-10px', top: '45%', transform: 'rotate(90deg)', fontSize: '0.7rem', color: '#94a3b8' }}>
                  {roomLength} ft
                </span>
              </div>

              {/* Recommendation Footer */}
              <div style={{ fontSize: '0.78rem', color: '#cbd5e1', textAlign: 'center', marginTop: '12px' }}>
                💡 <strong>Carpenter Verdict:</strong> {selectedPreset.idealFor}. Leaves plenty of room for walking flow!
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LiveRoomScaleCalculator;
