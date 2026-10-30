import React, { useState, useEffect } from 'react';
import { getArtisanStore, saveArtisanStore } from '../../data/artisanPortalData';
import {
  FiClock, FiCheckCircle, FiUploadCloud, FiImage, FiTool,
  FiBell, FiLayers, FiAlertCircle, FiChevronRight, FiPlus
} from 'react-icons/fi';

const MANUFACTURING_17_STAGES = [
  '1. Design & 3D Approved',
  '2. Timber Log Selected',
  '3. Timber Preparation & Planing',
  '4. Kiln Dry Seasoning (8% Moisture)',
  '5. Precision Cutting',
  '6. Structural Joinery Fitting',
  '7. Mortise & Tenon Assembly',
  '8. Clamp Glue-up & Curing',
  '9. 4-Stage Progressive Sanding',
  '10. Motifs & Master Hand Carving',
  '11. Base Sealant & Grain Fill',
  '12. Multi-Coat Polish & Hardwax Oil',
  '13. Master Guild Quality Audit',
  '14. Foam & Corner Cushion Packing',
  '15. Dispatch to Woodenzon Express',
  '16. Doorstep Assembly & Laser Level',
  '17. OTP Verified & Project Completed'
];

export default function WorkshopProduction({ onNavigate, darkMode }) {
  const [store, setStore] = useState(getArtisanStore());
  const [orders, setOrders] = useState(store.orders || []);
  const [selectedOrder, setSelectedOrder] = useState(orders[0] || null);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [stageNote, setStageNote] = useState('');
  const [notificationSent, setNotificationSent] = useState(false);

  useEffect(() => {
    const handleUpdate = () => {
      const s = getArtisanStore();
      setStore(s);
      setOrders(s.orders || []);
      if (!selectedOrder && s.orders?.length > 0) {
        setSelectedOrder(s.orders[0]);
      }
    };
    window.addEventListener('artisan_store_updated', handleUpdate);
    return () => window.removeEventListener('artisan_store_updated', handleUpdate);
  }, []);

  const handleUpdateStage = (newStageIndex) => {
    if (!selectedOrder) return;
    const stageName = MANUFACTURING_17_STAGES[newStageIndex];
    const progressPercent = Math.round(((newStageIndex + 1) / MANUFACTURING_17_STAGES.length) * 100);

    const updatedOrders = orders.map(o => {
      if (o.id === selectedOrder.id) {
        return {
          ...o,
          productionStatus: stageName,
          progressPercent: progressPercent,
          timeline: [
            ...o.timeline,
            { step: stageName, date: new Date().toLocaleDateString(), completed: true }
          ]
        };
      }
      return o;
    });

    const updatedStore = { ...store, orders: updatedOrders };
    saveArtisanStore(updatedStore);
    setOrders(updatedOrders);
    setSelectedOrder({ ...selectedOrder, productionStatus: stageName, progressPercent });
    setNotificationSent(true);
    setTimeout(() => setNotificationSent(false), 3000);
  };

  const handleAddProgressPhoto = () => {
    if (!newPhotoUrl.trim() || !selectedOrder) return;
    const updatedOrders = orders.map(o => {
      if (o.id === selectedOrder.id) {
        return {
          ...o,
          progressImages: [...(o.progressImages || []), newPhotoUrl.trim()]
        };
      }
      return o;
    });

    const updatedStore = { ...store, orders: updatedOrders };
    saveArtisanStore(updatedStore);
    setOrders(updatedOrders);
    setSelectedOrder({
      ...selectedOrder,
      progressImages: [...(selectedOrder.progressImages || []), newPhotoUrl.trim()]
    });
    setNewPhotoUrl('');
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1440px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            🔨 17-Stage Digital Workshop Manufacturing OS
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Track every ongoing bespoke project through raw log selection, kiln seasoning, mortise & tenon joinery, to final white-glove installation
          </p>
        </div>
      </div>

      {notificationSent && (
        <div style={{
          background: '#dcfce7', border: '1px solid #86efac', color: '#166534',
          padding: '12px 18px', borderRadius: '12px', marginBottom: '20px',
          fontWeight: 700, fontSize: '0.86rem', display: 'flex', alignItems: 'center', gap: '8px'
        }}>
          <FiBell size={18} /> Milestone updated! Live SMS & Woodenzon App Push notification dispatched to customer!
        </div>
      )}

      {/* Main Split Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '24px' }}>
        {/* Left Column: Projects Selector */}
        <div style={{
          background: darkMode ? '#1e293b' : '#fff',
          borderRadius: '20px', padding: '20px',
          border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          height: 'fit-content'
        }}>
          <h3 style={{ fontSize: '0.98rem', fontWeight: 800, margin: '0 0 14px 0' }}>Active Workshop Pieces</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {orders.map(order => (
              <div
                key={order.id}
                onClick={() => setSelectedOrder(order)}
                style={{
                  padding: '14px', borderRadius: '14px', cursor: 'pointer',
                  background: selectedOrder?.id === order.id ? (darkMode ? '#0f172a' : '#fef3c7') : 'transparent',
                  border: selectedOrder?.id === order.id ? '2px solid #8B4513' : `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                  transition: 'all 0.15s'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontWeight: 800, fontSize: '0.84rem', color: '#8B4513' }}>{order.id}</span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#16a34a' }}>{order.progressPercent}%</span>
                </div>
                <p style={{ margin: '0 0 4px 0', fontWeight: 700, fontSize: '0.86rem' }}>{order.productName}</p>
                <p style={{ margin: 0, fontSize: '0.74rem', color: '#64748b' }}>Client: {order.customerName}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: 17-Stage Tracker for Selected Order */}
        {selectedOrder ? (
          <div style={{
            background: darkMode ? '#1e293b' : '#fff',
            borderRadius: '20px', padding: '28px',
            border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
            boxShadow: '0 4px 20px rgba(0,0,0,0.04)'
          }}>
            {/* Order Title Banner */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px', borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, paddingBottom: '16px' }}>
              <div>
                <span style={{ fontSize: '0.76rem', color: '#8B4513', fontWeight: 700 }}>WORKSHOP TIMELINE TRACKER</span>
                <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '4px 0' }}>{selectedOrder.productName}</h2>
                <p style={{ margin: 0, fontSize: '0.82rem', color: '#64748b' }}>
                  Client: <strong>{selectedOrder.customerName}</strong> • Delivery Due: <strong>{selectedOrder.expectedDeliveryDate}</strong>
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '1.8rem', fontWeight: 800, color: '#8B4513' }}>{selectedOrder.progressPercent}%</span>
                <p style={{ margin: 0, fontSize: '0.74rem', color: '#64748b' }}>Stage Completion</p>
              </div>
            </div>

            {/* 17 Stages Stepper */}
            <h4 style={{ fontSize: '0.96rem', fontWeight: 800, margin: '0 0 14px 0' }}>17-Stage Craftsmanship Progress Steps</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '10px', marginBottom: '28px' }}>
              {MANUFACTURING_17_STAGES.map((stage, idx) => {
                const currentStageIndex = Math.floor((selectedOrder.progressPercent / 100) * MANUFACTURING_17_STAGES.length) - 1;
                const isPassed = idx <= currentStageIndex;
                const isCurrent = idx === currentStageIndex + 1;

                return (
                  <div
                    key={idx}
                    onClick={() => handleUpdateStage(idx)}
                    style={{
                      padding: '10px 14px', borderRadius: '12px', cursor: 'pointer',
                      background: isPassed ? '#dcfce7' : (isCurrent ? '#fef3c7' : (darkMode ? '#0f172a' : '#f8fafc')),
                      border: `1.5px solid ${isPassed ? '#86efac' : (isCurrent ? '#f59e0b' : (darkMode ? '#334155' : '#e2e8f0'))}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                    }}
                  >
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: isPassed ? '#166534' : (isCurrent ? '#92400e' : 'inherit') }}>
                      {stage}
                    </span>
                    {isPassed && <span style={{ color: '#166534', fontWeight: 800 }}>✓</span>}
                    {isCurrent && <span style={{ fontSize: '0.68rem', background: '#f59e0b', color: '#fff', padding: '2px 6px', borderRadius: '6px' }}>Current</span>}
                  </div>
                );
              })}
            </div>

            {/* Progress Photos Upload & Gallery */}
            <h4 style={{ fontSize: '0.96rem', fontWeight: 800, margin: '0 0 12px 0' }}>Workshop Progress Photos for Client</h4>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
              <input
                type="text"
                placeholder="Paste workshop progress photo URL..."
                value={newPhotoUrl}
                onChange={e => setNewPhotoUrl(e.target.value)}
                style={{
                  flex: 1, padding: '10px 14px', borderRadius: '10px',
                  border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
                }}
              />
              <button
                onClick={handleAddProgressPhoto}
                style={{
                  padding: '10px 20px', background: '#8B4513', color: '#fff',
                  border: 'none', borderRadius: '10px', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer'
                }}
              >
                Upload Photo
              </button>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {(selectedOrder.progressImages || []).map((img, idx) => (
                <div key={idx} style={{ width: '130px', height: '130px', borderRadius: '14px', overflow: 'hidden', border: '2px solid #8B4513' }}>
                  <img src={img} alt="Progress" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px' }}>
            <p>Select a project from the left panel to manage its 17-stage manufacturing cycle.</p>
          </div>
        )}
      </div>
    </div>
  );
}
