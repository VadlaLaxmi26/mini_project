import { useState, useEffect } from 'react';
import { bookingsAPI, trackingAPI } from '../../services/api';
import { FiMapPin, FiTruck, FiNavigation, FiCalendar, FiBox, FiCheckCircle, FiSearch } from 'react-icons/fi';

function LiveTracking({ darkMode }) {
  const [trackingIdInput, setTrackingIdInput] = useState('');
  const [activeBookings, setActiveBookings] = useState([]);
  const [trackingData, setTrackingData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMyBookings = async () => {
      try {
        const res = await bookingsAPI.getMyBookings();
        // filter bookings that have tracking info or are in progress/confirmed/pending
        const list = res.data?.results || [];
        setActiveBookings(list);
      } catch (err) {
        console.error('Error fetching bookings:', err);
      }
    };
    fetchMyBookings();
  }, []);

  const handleTrackSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!trackingIdInput.trim()) return;

    setLoading(true);
    setError(null);
    setTrackingData(null);

    try {
      const res = await trackingAPI.trackOrder(trackingIdInput.trim());
      setTrackingData(res.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Unable to track this ID. Please check the ID and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickTrack = (trkId) => {
    setTrackingIdInput(trkId);
    // Trigger tracking directly
    setLoading(true);
    setError(null);
    setTrackingData(null);
    trackingAPI.trackOrder(trkId)
      .then(res => {
        setTrackingData(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(err.response?.data?.error || 'Unable to track order.');
        setLoading(false);
      });
  };

  // Determine truck position along SVG path based on status
  const getMarkerPosition = (status) => {
    switch (status) {
      case 'pending':
        return { percent: 10, label: 'Workshop (Hitech City)' };
      case 'confirmed':
        return { percent: 30, label: 'Materials Ready' };
      case 'in_progress':
        return { percent: 55, label: 'Production Hub (Madhapur)' };
      case 'completed':
        return { percent: 100, label: 'Delivered (Your Address)' };
      default:
        return { percent: 75, label: 'In Transit (Jubilee Hills)' }; // in transit / other
    }
  };

  const position = trackingData ? getMarkerPosition(trackingData.status) : { percent: 0, label: '' };

  return (
    <div style={{ padding: '24px', fontFamily: "'Inter', sans-serif" }}>
      
      {/* Title */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: darkMode ? '#f1f5f9' : '#1e293b', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FiNavigation style={{ color: '#8B4513' }} /> Live Order Tracking
        </h2>
        <p style={{ color: '#64748b', fontSize: '0.875rem', marginTop: '4px' }}>
          Monitor your carpentry projects, custom furniture manufacturing, and delivery routes in real-time.
        </p>
      </div>

      {/* Main Grid Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
        
        {/* Left Panel: Search & Active Tracking IDs */}
        <div style={{
          background: darkMode ? '#1e293b' : '#fff',
          border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          borderRadius: '16px', padding: '24px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.02)',
          alignSelf: 'start'
        }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '16px' }}>
            Track Your Delivery
          </h3>
          
          <form onSubmit={handleTrackSubmit} style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <input
                type="text"
                value={trackingIdInput}
                onChange={(e) => setTrackingIdInput(e.target.value)}
                placeholder="e.g. TRK-98231-WD"
                style={{
                  width: '100%', padding: '10px 12px 10px 38px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc',
                  color: darkMode ? '#f1f5f9' : '#1e293b',
                  fontSize: '0.875rem', outline: 'none', transition: 'border-color 0.2s'
                }}
              />
              <FiSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            </div>
            <button
              type="submit"
              style={{
                background: '#8B4513', color: '#fff', border: 'none',
                borderRadius: '10px', padding: '0 20px', fontWeight: 700,
                fontSize: '0.875rem', cursor: 'pointer', transition: 'background 0.2s'
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#A0522D'}
              onMouseLeave={e => e.currentTarget.style.background = '#8B4513'}
            >
              Track
            </button>
          </form>

          {/* Quick List */}
          <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '10px', letterSpacing: '0.5px' }}>
            Your Active Orders
          </h4>
          
          {activeBookings.length === 0 ? (
            <p style={{ color: '#94a3b8', fontSize: '0.8rem' }}>No orders found.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {activeBookings.map(b => {
                const trkId = b.tracking_id || `TRK-${String(b.id).padStart(5, '0')}-WD`;
                return (
                  <div
                    key={b.id}
                    onClick={() => handleQuickTrack(trkId)}
                    style={{
                      padding: '12px', borderRadius: '10px',
                      background: darkMode ? '#151f32' : '#f8fafc',
                      border: `1px solid ${trackingIdInput === trkId ? '#8B4513' : (darkMode ? '#334155' : '#e2e8f0')}`,
                      cursor: 'pointer', transition: 'all 0.18s',
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                    }}
                    onMouseEnter={e => { if (trackingIdInput !== trkId) e.currentTarget.style.background = darkMode ? '#202f49' : '#f1f5f9'; }}
                    onMouseLeave={e => { if (trackingIdInput !== trkId) e.currentTarget.style.background = darkMode ? '#151f32' : '#f8fafc'; }}
                  >
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: darkMode ? '#f1f5f9' : '#374151' }}>
                        {b.service_name}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#8B4513', fontWeight: 700, marginTop: '2px' }}>
                        🆔 {trkId}
                      </div>
                    </div>
                    <span style={{
                      fontSize: '0.68rem', fontWeight: 800, padding: '3px 8px', borderRadius: '6px',
                      background: b.status === 'completed' ? 'rgba(34,197,94,0.1)' : 'rgba(245,158,11,0.1)',
                      color: b.status === 'completed' ? '#22c55e' : '#f59e0b',
                      textTransform: 'uppercase'
                    }}>
                      {b.status}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Panel: Track Details & Interactive SVG Map */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {loading && (
            <div style={{
              background: darkMode ? '#1e293b' : '#fff', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              borderRadius: '16px', padding: '40px', textAlign: 'center', color: '#64748b'
            }}>
              <div style={{
                width: '36px', height: '36px', border: '3px solid #f1f5f9', borderTop: '3px solid #8B4513',
                borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 12px'
              }} />
              <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
              <p style={{ fontWeight: 600 }}>Locating delivery vehicle...</p>
            </div>
          )}

          {error && (
            <div style={{
              background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)',
              borderRadius: '16px', padding: '16px 20px', color: '#ef4444', fontSize: '0.85rem'
            }}>
              ⚠️ {error}
            </div>
          )}

          {!loading && !error && !trackingData && (
            <div style={{
              background: darkMode ? '#1e293b' : '#fff', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              borderRadius: '16px', padding: '60px 24px', textAlign: 'center', color: '#94a3b8'
            }}>
              <FiMapPin size={40} style={{ color: '#8B4513', marginBottom: '16px' }} />
              <h4 style={{ color: darkMode ? '#cbd5e1' : '#475569', fontWeight: 700, margin: '0 0 4px' }}>Awaiting Tracking ID</h4>
              <p style={{ fontSize: '0.8rem', maxWidth: '300px', margin: '0 auto' }}>Select one of your active orders on the left or enter a tracking ID to display the live path.</p>
            </div>
          )}

          {trackingData && (
            <>
              {/* Order Status Header */}
              <div style={{
                background: darkMode ? '#1e293b' : '#fff',
                border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                borderRadius: '16px', padding: '20px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.02)',
              }}>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center', marginBottom: '14px' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(139,69,19,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8B4513' }}>
                    <FiBox size={24} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: '#8B4513', fontWeight: 800, textTransform: 'uppercase' }}>Tracking ID: {trackingData.tracking_id}</span>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: darkMode ? '#f1f5f9' : '#1e293b', margin: '2px 0 0' }}>
                      {trackingData.service_name}
                    </h3>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', borderTop: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, paddingTop: '14px', fontSize: '0.8rem' }}>
                  <div>
                    <span style={{ color: '#94a3b8', display: 'block', marginBottom: '2px' }}>Current Station</span>
                    <strong style={{ color: darkMode ? '#f1f5f9' : '#374151' }}>📍 {trackingData.current_city}</strong>
                  </div>
                  <div>
                    <span style={{ color: '#94a3b8', display: 'block', marginBottom: '2px' }}>Est. Delivery</span>
                    <strong style={{ color: darkMode ? '#f1f5f9' : '#374151' }}>📅 {trackingData.estimated_delivery}</strong>
                  </div>
                </div>
              </div>

              {/* Animated SVG Map */}
              <div style={{
                background: darkMode ? '#1e293b' : '#fff',
                border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                borderRadius: '16px', padding: '24px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.02)',
              }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FiTruck /> Live Transit Route
                </h4>

                <div style={{ position: 'relative', background: darkMode ? '#0f172a' : '#f8fafc', borderRadius: '12px', padding: '20px', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}` }}>
                  
                  {/* SVG Route Map */}
                  <svg viewBox="0 0 500 200" style={{ width: '100%', height: 'auto', display: 'block' }}>
                    <defs>
                      <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#8B4513" />
                        <stop offset="50%" stopColor="#DEB887" />
                        <stop offset="100%" stopColor="#22c55e" />
                      </linearGradient>
                    </defs>

                    {/* Path Grid/Landmarks */}
                    <circle cx="50" cy="150" r="40" fill={darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'} />
                    <circle cx="250" cy="60" r="40" fill={darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'} />
                    <circle cx="450" cy="120" r="40" fill={darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'} />

                    {/* The Transit Road Path */}
                    <path
                      id="transitPath"
                      d="M 50 150 C 150 150, 150 60, 250 60 C 350 60, 350 120, 450 120"
                      fill="none"
                      stroke={darkMode ? '#334155' : '#e2e8f0'}
                      strokeWidth="8"
                      strokeLinecap="round"
                    />

                    {/* Colored Active Route */}
                    <path
                      d="M 50 150 C 150 150, 150 60, 250 60 C 350 60, 350 120, 450 120"
                      fill="none"
                      stroke="url(#routeGrad)"
                      strokeWidth="6"
                      strokeDasharray="500"
                      strokeDashoffset={500 - (500 * (position.percent / 100))}
                      strokeLinecap="round"
                      style={{ transition: 'stroke-dashoffset 1s ease' }}
                    />

                    {/* Nodes / Stations */}
                    {/* Node 1: Workshop */}
                    <circle cx="50" cy="150" r="8" fill="#8B4513" stroke="#fff" strokeWidth="2" />
                    <text x="50" y="180" fontSize="9" fontWeight="700" fill={darkMode ? '#cbd5e1' : '#475569'} textAnchor="middle">Workshop</text>

                    {/* Node 2: Hub */}
                    <circle cx="250" cy="60" r="8" fill="#DEB887" stroke="#fff" strokeWidth="2" />
                    <text x="250" y="40" fontSize="9" fontWeight="700" fill={darkMode ? '#cbd5e1' : '#475569'} textAnchor="middle">Madhapur Hub</text>

                    {/* Node 3: Home */}
                    <circle cx="450" cy="120" r="8" fill="#22c55e" stroke="#fff" strokeWidth="2" />
                    <text x="450" y="145" fontSize="9" fontWeight="700" fill={darkMode ? '#cbd5e1' : '#475569'} textAnchor="middle">Your House</text>

                    {/* Glowing ping marker at current location */}
                    <path
                      d="M 50 150 C 150 150, 150 60, 250 60 C 350 60, 350 120, 450 120"
                      fill="none"
                      stroke="transparent"
                      strokeWidth="1"
                    >
                      {/* Truck indicator position helper using text or path projection */}
                    </path>
                  </svg>

                  {/* HTML overlay for the animated truck marker */}
                  <div style={{
                    position: 'absolute',
                    top: position.percent < 45 ? `${140 - (position.percent * 1.8)}px` : (position.percent < 75 ? `${50 + ((position.percent - 45) * 1.5)}px` : `${100}px`),
                    left: `${position.percent * 4}px`,
                    transform: 'translate(-50%, -100%)',
                    transition: 'all 1s ease',
                    display: 'flex', flexDirection: 'column', alignItems: 'center'
                  }}>
                    <div style={{
                      background: '#8B4513', color: '#fff', fontSize: '0.62rem', fontWeight: 800,
                      padding: '3px 8px', borderRadius: '4px', whiteSpace: 'nowrap', marginBottom: '4px',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.15)'
                    }}>
                      🚚 {position.label}
                    </div>
                    {/* Glowing pulse ring */}
                    <div style={{
                      width: '12px', height: '12px', borderRadius: '50%', background: '#8B4513',
                      border: '2px solid #fff', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      <span style={{
                        position: 'absolute', width: '100%', height: '100%',
                        borderRadius: '50%', background: '#8B4513', opacity: 0.6,
                        animation: 'ping 1.5s infinite'
                      }} />
                      <style>{`@keyframes ping { 0% { transform: scale(1); opacity: 0.8; } 100% { transform: scale(2.5); opacity: 0; } }`}</style>
                    </div>
                  </div>

                </div>
              </div>

              {/* Order Status Timeline details */}
              <div style={{
                background: darkMode ? '#1e293b' : '#fff',
                border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                borderRadius: '16px', padding: '24px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.02)',
              }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FiCheckCircle /> Tracking Timeline
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative', paddingLeft: '20px' }}>
                  {/* Timeline vertical bar */}
                  <div style={{
                    position: 'absolute', left: '4px', top: '5px', bottom: '5px', width: '2px',
                    background: darkMode ? '#334155' : '#e2e8f0'
                  }} />

                  {trackingData.timeline.map((step, idx) => {
                    const isCompleted = step.status === 'completed';
                    const isActive = step.status === 'active';
                    return (
                      <div key={idx} style={{ position: 'relative', display: 'flex', gap: '12px' }}>
                        
                        {/* Timeline dot */}
                        <div style={{
                          position: 'absolute', left: '-20px', top: '4px',
                          width: '10px', height: '10px', borderRadius: '50%',
                          background: isCompleted ? '#22c55e' : (isActive ? '#f59e0b' : '#94a3b8'),
                          boxShadow: isActive ? '0 0 8px #f59e0b' : 'none',
                          zIndex: 2
                        }} />

                        <div>
                          <h5 style={{
                            margin: 0, fontSize: '0.85rem', fontWeight: 700,
                            color: isActive ? '#f59e0b' : (isCompleted ? (darkMode ? '#f1f5f9' : '#374151') : '#94a3b8')
                          }}>
                            {step.step_name} {isCompleted && '✓'}
                          </h5>
                          <p style={{ margin: '2px 0 0', fontSize: '0.78rem', color: '#64748b' }}>
                            {step.remarks}
                          </p>
                          {step.updated_at && (
                            <span style={{ fontSize: '0.68rem', color: '#94a3b8', display: 'block', marginTop: '4px' }}>
                              ⏱ {step.updated_at}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

        </div>

      </div>

    </div>
  );
}

export default LiveTracking;
