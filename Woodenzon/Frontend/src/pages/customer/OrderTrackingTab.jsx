import React, { useState } from 'react';
import {
  FiTruck, FiCheckCircle, FiClock, FiPackage, FiMapPin,
  FiPhone, FiShield, FiSearch, FiArrowRight, FiCheck
} from 'react-icons/fi';

const TRACKING_DATABASE = {
  'WDZ-98421': {
    orderId: 'WDZ-98421',
    trackingNumber: 'TRK-98421-BLUEDART',
    productName: 'Solid Burma Teak Royal 3-Seater Sofa',
    productImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&q=80',
    woodType: 'Burma Teak Wood',
    currentStepIndex: 4, // 0 to 6
    status: 'Shipped & In Transit',
    estimatedDelivery: '28 Sep 2026, by 05:00 PM',
    courierPartner: 'BlueDart Timber Logistics',
    driverName: 'Ramesh Kumar (Freight Pilot)',
    driverPhone: '+91 98450 11223',
    currentCity: 'Hosur Tollway Hub → Entering Bengaluru',
    shippingAddress: 'Flat 402, Oakwood Residences, Indiranagar, Bengaluru - 560038',
    timeline: [
      { title: 'Order Placed', time: '24 Sep 2026, 10:30 AM', location: 'Woodenzon Platform', done: true },
      { title: 'Confirmed', time: '24 Sep 2026, 11:15 AM', location: 'Artisan Workshop Studio', done: true },
      { title: 'Processing & Crafting', time: '25 Sep 2026, 03:45 PM', location: 'Kiln Seasoning & Joinery Assembly', done: true },
      { title: 'Quality Inspection & Packed', time: '26 Sep 2026, 06:00 PM', location: 'Passed 32-Point Wood Moisture Check', done: true },
      { title: 'Shipped', time: '27 Sep 2026, 08:30 AM', location: 'Dispatched via Heavy Freight Fleet', done: true, active: true },
      { title: 'Out for Delivery', time: 'Estimated 28 Sep 2026', location: 'Local White-Glove Team', done: false },
      { title: 'Delivered', time: 'Estimated 28 Sep 2026', location: 'Customer Doorstep & Assembly', done: false }
    ]
  },
  'WDZ-97210': {
    orderId: 'WDZ-97210',
    trackingNumber: 'TRK-97210-DELHIVERY',
    productName: 'American Walnut Executive Study Desk',
    productImage: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=300&q=80',
    woodType: 'American Walnut',
    currentStepIndex: 6,
    status: 'Delivered & Assembled',
    estimatedDelivery: '22 Sep 2026 (Delivered)',
    courierPartner: 'Delhivery Heavy Cargo',
    driverName: 'Suresh Patil',
    driverPhone: '+91 98450 88990',
    currentCity: 'Bengaluru, Delivered',
    shippingAddress: 'Suite 304, Timber Tower, Bellandur, Bengaluru - 560103',
    timeline: [
      { title: 'Order Placed', time: '18 Sep 2026, 09:00 AM', location: 'Woodenzon Platform', done: true },
      { title: 'Confirmed', time: '18 Sep 2026, 10:00 AM', location: 'Artisan Workshop', done: true },
      { title: 'Processing & Crafting', time: '19 Sep 2026, 02:00 PM', location: 'Walnut Hand Polishing', done: true },
      { title: 'Quality Inspection & Packed', time: '20 Sep 2026, 05:30 PM', location: 'Shock-Proof Wooden Crating', done: true },
      { title: 'Shipped', time: '21 Sep 2026, 07:00 AM', location: 'In Transit', done: true },
      { title: 'Out for Delivery', time: '22 Sep 2026, 09:15 AM', location: 'Local Delivery Van', done: true },
      { title: 'Delivered', time: '22 Sep 2026, 02:40 PM', location: 'Customer Office & Assembled', done: true, active: true }
    ]
  }
};

export default function OrderTrackingTab({ darkMode, initialTrackingId }) {
  // Check if user has orders in storage
  const userOrders = (() => {
    try {
      const saved = localStorage.getItem('woodenzon_customer_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  })();

  const defaultId = initialTrackingId || (userOrders.length > 0 ? userOrders[0].id : 'WDZ-98421');
  const [searchInput, setSearchInput] = useState(defaultId);
  const [currentTracking, setCurrentTracking] = useState(() => {
    if (TRACKING_DATABASE[defaultId]) return TRACKING_DATABASE[defaultId];
    if (userOrders.length > 0) {
      const ord = userOrders[0];
      return {
        orderId: ord.id,
        trackingNumber: `TRK-${ord.id}-WOODENZON`,
        productName: ord.items?.[0]?.title || 'Custom Handcrafted Furniture Piece',
        productImage: ord.items?.[0]?.image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&q=80',
        woodType: ord.items?.[0]?.woodType || 'Solid Seasoned Timber',
        currentStepIndex: 3,
        status: ord.status || 'Processing in Workshop',
        estimatedDelivery: ord.deliveryEstimate || 'Estimated 3-5 business days',
        courierPartner: 'Woodenzon Express Freight',
        driverName: 'Manjunath Gowda (Master Delivery Pilot)',
        driverPhone: '+91 98450 33445',
        currentCity: 'Bengaluru Central Fulfillment Hub',
        shippingAddress: ord.shippingAddress ? `${ord.shippingAddress.flat}, ${ord.shippingAddress.street}, ${ord.shippingAddress.city} - ${ord.shippingAddress.pincode}` : 'Bengaluru, Karnataka - 560038',
        timeline: [
          { title: 'Order Placed', time: ord.date || 'Today, Just now', location: 'Woodenzon Platform', done: true },
          { title: 'Confirmed & Payment Verified', time: 'Payment Received', location: 'Woodenzon Order Desk', done: true },
          { title: 'Workshop Seasoning & Joinery', time: 'In Progress', location: 'Kiln Seasoning & Joinery Assembly', done: true, active: true },
          { title: 'Quality Inspection & Crating', time: 'Upcoming', location: 'Wood Moisture Quality Gate', done: false },
          { title: 'Shipped via Express Freight', time: 'Upcoming', location: 'Logistics Center', done: false },
          { title: 'Out for Doorstep Delivery', time: 'Upcoming', location: 'Local White-Glove Team', done: false },
          { title: 'Delivered & Assembled', time: 'Upcoming', location: 'Customer Doorstep', done: false }
        ]
      };
    }
    return TRACKING_DATABASE['WDZ-98421'];
  });
  const [notFound, setNotFound] = useState(false);

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    const clean = searchInput.trim().toUpperCase();

    // Check pre-built tracking db
    if (TRACKING_DATABASE[clean]) {
      setCurrentTracking(TRACKING_DATABASE[clean]);
      setNotFound(false);
      return;
    }

    // Check user placed orders
    const matchedOrder = userOrders.find(o => o.id === clean);
    if (matchedOrder) {
      setCurrentTracking({
        orderId: matchedOrder.id,
        trackingNumber: `TRK-${matchedOrder.id}-WOODENZON`,
        productName: matchedOrder.items?.[0]?.title || 'Handcrafted Furniture Piece',
        productImage: matchedOrder.items?.[0]?.image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&q=80',
        woodType: matchedOrder.items?.[0]?.woodType || 'Solid Seasoned Timber',
        currentStepIndex: 3,
        status: matchedOrder.status || 'Processing in Artisan Workshop',
        estimatedDelivery: matchedOrder.deliveryEstimate || 'Estimated 3-5 business days',
        courierPartner: 'Woodenzon Express Freight',
        driverName: 'Manjunath Gowda (Master Delivery Pilot)',
        driverPhone: '+91 98450 33445',
        currentCity: 'Bengaluru Central Fulfillment Hub',
        shippingAddress: matchedOrder.shippingAddress ? `${matchedOrder.shippingAddress.flat}, ${matchedOrder.shippingAddress.street}, ${matchedOrder.shippingAddress.city} - ${matchedOrder.shippingAddress.pincode}` : 'Customer Address',
        timeline: [
          { title: 'Order Placed', time: matchedOrder.date || 'Today', location: 'Woodenzon Platform', done: true },
          { title: 'Confirmed & Payment Verified', time: 'Confirmed', location: 'Woodenzon Order Desk', done: true },
          { title: 'Workshop Seasoning & Joinery', time: 'In Progress', location: 'Kiln Seasoning & Joinery Assembly', done: true, active: true },
          { title: 'Quality Inspection & Crating', time: 'Upcoming', location: 'Wood Moisture Quality Gate', done: false },
          { title: 'Shipped via Express Freight', time: 'Upcoming', location: 'Logistics Center', done: false },
          { title: 'Out for Doorstep Delivery', time: 'Upcoming', location: 'Local White-Glove Team', done: false },
          { title: 'Delivered & Assembled', time: 'Upcoming', location: 'Customer Doorstep', done: false }
        ]
      });
      setNotFound(false);
      return;
    }

    setNotFound(true);
  };

  const cardBg = darkMode ? '#1e293b' : '#ffffff';
  const borderCol = darkMode ? '#334155' : '#e2e8f0';
  const textMain = darkMode ? '#f8fafc' : '#1e293b';
  const textMuted = darkMode ? '#94a3b8' : '#64748b';

  return (
    <div style={{ padding: '24px', maxWidth: '1100px', margin: '0 auto' }}>
      {/* Search Order Tracking Bar */}
      <div style={{
        background: cardBg, border: `1px solid ${borderCol}`,
        borderRadius: '16px', padding: '24px', marginBottom: '24px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h2 style={{ margin: '0 0 4px 0', color: textMain, fontSize: '1.4rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FiTruck color="#8B4513" /> Real-Time Order & Freight Tracking
            </h2>
            <p style={{ margin: 0, color: textMuted, fontSize: '0.85rem' }}>
              Track master craftsmanship progress, kiln seasoning, freight dispatch, and white-glove doorstep delivery.
            </p>
          </div>

          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px', width: '100%', maxWidth: '420px' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Enter Order ID (e.g. WDZ-98421)"
                style={{
                  width: '100%', padding: '10px 14px 10px 36px', borderRadius: '10px',
                  border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                  color: textMain, fontSize: '0.88rem', outline: 'none'
                }}
              />
              <FiSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: textMuted }} />
            </div>
            <button
              type="submit"
              style={{
                background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                border: 'none', padding: '10px 20px', borderRadius: '10px',
                color: '#fff', fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(139,69,19,0.3)'
              }}
            >
              Track
            </button>
          </form>
        </div>

        {notFound && (
          <p style={{ margin: '14px 0 0 0', color: '#ef4444', fontSize: '0.85rem', fontWeight: 600 }}>
            ⚠️ Tracking ID not found. Try searching with sample ID <strong>WDZ-98421</strong> or <strong>WDZ-97210</strong>.
          </p>
        )}
      </div>

      {currentTracking && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          {/* Main Visual Stepper Card */}
          <div style={{
            background: cardBg, border: `1px solid ${borderCol}`,
            borderRadius: '20px', padding: '28px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.04)'
          }}>
            {/* Top Order Item Summary */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', borderBottom: `1px solid ${borderCol}`, paddingBottom: '20px' }}>
              <img
                src={currentTracking.productImage} alt={currentTracking.productName}
                style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }}
              />
              <div>
                <span style={{
                  background: 'rgba(139,69,19,0.1)', color: '#8B4513',
                  padding: '3px 10px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 800
                }}>
                  🪵 {currentTracking.woodType}
                </span>
                <h3 style={{ margin: '6px 0 4px 0', color: textMain, fontSize: '1.1rem', fontWeight: 800 }}>
                  {currentTracking.productName}
                </h3>
                <p style={{ margin: 0, color: textMuted, fontSize: '0.8rem' }}>
                  Order ID: <strong>#{currentTracking.orderId}</strong> • Waybill: <strong>{currentTracking.trackingNumber}</strong>
                </p>
              </div>
            </div>

            {/* Estimated Delivery Highlight */}
            <div style={{
              background: darkMode ? '#0f172a' : '#f0fdf4',
              border: `1px solid ${darkMode ? '#334155' : '#bbf7d0'}`,
              borderRadius: '12px', padding: '16px', marginBottom: '28px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px'
            }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: '#166534', fontWeight: 700, textTransform: 'uppercase' }}>Current Cargo Status</span>
                <h4 style={{ margin: '2px 0 0 0', color: '#16a34a', fontSize: '1.1rem', fontWeight: 800 }}>
                  🚚 {currentTracking.status}
                </h4>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.75rem', color: textMuted, fontWeight: 700 }}>Estimated Arrival</span>
                <p style={{ margin: '2px 0 0 0', color: textMain, fontWeight: 800, fontSize: '0.95rem' }}>
                  {currentTracking.estimatedDelivery}
                </p>
              </div>
            </div>

            {/* 7-Step Visual Timeline Stepper */}
            <div style={{ position: 'relative', paddingLeft: '10px' }}>
              {currentTracking.timeline.map((step, idx) => {
                const isCompleted = step.done;
                const isActive = step.active;
                return (
                  <div key={idx} style={{ display: 'flex', gap: '16px', position: 'relative', marginBottom: idx === currentTracking.timeline.length - 1 ? 0 : '24px' }}>
                    {/* Vertical Connecting Line */}
                    {idx < currentTracking.timeline.length - 1 && (
                      <div style={{
                        position: 'absolute', left: '15px', top: '30px', bottom: '-24px', width: '3px',
                        background: isCompleted ? '#22c55e' : borderCol
                      }} />
                    )}

                    {/* Step Icon Node */}
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '50%',
                      background: isCompleted ? '#22c55e' : isActive ? '#8B4513' : darkMode ? '#334155' : '#e2e8f0',
                      color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 800, fontSize: '0.85rem', zIndex: 2, flexShrink: 0,
                      boxShadow: isActive ? '0 0 0 4px rgba(139,69,19,0.2)' : 'none'
                    }}>
                      {isCompleted ? <FiCheck size={16} /> : idx + 1}
                    </div>

                    {/* Step Description */}
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
                        <h5 style={{
                          margin: 0, fontSize: '0.95rem',
                          fontWeight: isActive ? 800 : isCompleted ? 700 : 500,
                          color: isActive ? '#8B4513' : isCompleted ? textMain : textMuted
                        }}>
                          {step.title}
                        </h5>
                        <span style={{ fontSize: '0.75rem', color: textMuted, fontWeight: 600 }}>
                          {step.time}
                        </span>
                      </div>
                      <p style={{ margin: '4px 0 0 0', color: textMuted, fontSize: '0.8rem' }}>
                        📍 {step.location}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Courier & Live Location Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Courier Driver Card */}
            <div style={{
              background: cardBg, border: `1px solid ${borderCol}`,
              borderRadius: '20px', padding: '24px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
            }}>
              <h4 style={{ margin: '0 0 16px 0', color: textMain, fontSize: '1.05rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FiShield color="#8B4513" /> Verified Freight Logistics
              </h4>

              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                <div style={{
                  width: '50px', height: '50px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, #0284c7, #0369a1)',
                  color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.4rem', fontWeight: 700
                }}>
                  🚚
                </div>
                <div>
                  <h5 style={{ margin: '0 0 2px 0', color: textMain, fontSize: '0.95rem', fontWeight: 700 }}>
                    {currentTracking.courierPartner}
                  </h5>
                  <p style={{ margin: 0, color: textMuted, fontSize: '0.8rem' }}>
                    Driver: <strong>{currentTracking.driverName}</strong>
                  </p>
                </div>
              </div>

              <div style={{
                background: darkMode ? '#0f172a' : '#f8fafc',
                padding: '12px', borderRadius: '10px', fontSize: '0.82rem',
                color: textMain, marginBottom: '16px'
              }}>
                <div style={{ marginBottom: '6px' }}>
                  <span style={{ color: textMuted }}>Current Location:</span><br />
                  <strong>📍 {currentTracking.currentCity}</strong>
                </div>
                <div>
                  <span style={{ color: textMuted }}>Destination:</span><br />
                  <span>{currentTracking.shippingAddress}</span>
                </div>
              </div>

              <a
                href={`tel:${currentTracking.driverPhone}`}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  background: 'linear-gradient(135deg, #16a34a, #15803d)',
                  color: '#fff', textDecoration: 'none', padding: '10px',
                  borderRadius: '10px', fontWeight: 700, fontSize: '0.85rem'
                }}
              >
                <FiPhone size={15} /> Call Logistics Partner ({currentTracking.driverPhone})
              </a>
            </div>

            {/* Simulated Live Route Canvas Card */}
            <div style={{
              background: cardBg, border: `1px solid ${borderCol}`,
              borderRadius: '20px', padding: '24px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
            }}>
              <h4 style={{ margin: '0 0 12px 0', color: textMain, fontSize: '1rem', fontWeight: 700 }}>
                Live GPS Transit Radar
              </h4>

              <div style={{
                height: '180px', borderRadius: '12px',
                background: 'linear-gradient(135deg, #334155 0%, #1e293b 100%)',
                position: 'relative', overflow: 'hidden',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                {/* Stylized Grid */}
                <div style={{
                  position: 'absolute', inset: 0,
                  backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)',
                  backgroundSize: '16px 16px', opacity: 0.5
                }} />

                {/* Animated Truck Route Path */}
                <svg width="240" height="120" style={{ position: 'relative', zIndex: 1 }}>
                  <path
                    d="M 20 90 Q 120 10 220 50"
                    fill="none" stroke="#64748b" strokeWidth="4" strokeDasharray="6 6"
                  />
                  <path
                    d="M 20 90 Q 80 40 135 34"
                    fill="none" stroke="#22c55e" strokeWidth="4"
                  />
                  {/* Origin Dot */}
                  <circle cx="20" cy="90" r="6" fill="#8B4513" />
                  {/* Destination Dot */}
                  <circle cx="220" cy="50" r="6" fill="#0284c7" />
                  {/* Moving Truck Pin */}
                  <circle cx="135" cy="34" r="9" fill="#22c55e" />
                </svg>

                <div style={{
                  position: 'absolute', bottom: '10px', left: '10px', right: '10px',
                  background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(6px)',
                  padding: '6px 12px', borderRadius: '8px', color: '#fff', fontSize: '0.72rem',
                  display: 'flex', justifyContent: 'space-between'
                }}>
                  <span>Timber Hub</span>
                  <span style={{ color: '#22c55e', fontWeight: 700 }}>In Transit (72% complete)</span>
                  <span>Doorstep</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
