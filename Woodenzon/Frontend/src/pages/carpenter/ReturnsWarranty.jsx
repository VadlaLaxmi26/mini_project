import React, { useState, useEffect } from 'react';
import { getArtisanStore, saveArtisanStore } from '../../data/artisanPortalData';
import {
  FiShield, FiCheckCircle, FiClock, FiTool, FiAlertTriangle, FiFileText
} from 'react-icons/fi';

export default function ReturnsWarranty({ darkMode }) {
  const [store, setStore] = useState(getArtisanStore());
  const [warrantyClaims, setWarrantyClaims] = useState(store.returnsWarranty || []);

  useEffect(() => {
    const handleUpdate = () => {
      const s = getArtisanStore();
      setStore(s);
      setWarrantyClaims(s.returnsWarranty || []);
    };
    window.addEventListener('artisan_store_updated', handleUpdate);
    return () => window.removeEventListener('artisan_store_updated', handleUpdate);
  }, []);

  const handleApproveWarranty = (claimId) => {
    const updated = warrantyClaims.map(w => {
      if (w.id === claimId) {
        return {
          ...w,
          status: 'Completed',
          resolutionOutcome: 'Complimentary maintenance completed under Woodenzon Master Warranty'
        };
      }
      return w;
    });

    const updatedStore = { ...store, returnsWarranty: updated };
    saveArtisanStore(updatedStore);
    setWarrantyClaims(updated);
    alert('✅ Warranty service marked as completed!');
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1440px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          🛡️ Returns, Refunds & 10-Year Timber Warranty Hub
        </h2>
        <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
          Honor your heirloom timber guarantee, process annual complimentary rejuvenation polish, and manage return claims
        </p>
      </div>

      {/* Warranty Claims List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {warrantyClaims.map(w => (
          <div
            key={w.id}
            style={{
              background: darkMode ? '#1e293b' : '#fff',
              borderRadius: '20px', padding: '24px',
              border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '1.05rem', fontWeight: 800 }}>{w.claimType}</span>
                  <span style={{ fontSize: '0.74rem', background: '#8B4513', color: '#fff', padding: '2px 8px', borderRadius: '8px', fontWeight: 700 }}>
                    {w.id}
                  </span>
                  <span style={{
                    fontSize: '0.74rem', padding: '3px 10px', borderRadius: '12px', fontWeight: 700,
                    background: w.status === 'Completed' ? '#dcfce7' : '#fef3c7',
                    color: w.status === 'Completed' ? '#166534' : '#92400e'
                  }}>
                    {w.status}
                  </span>
                </div>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.82rem', color: '#64748b' }}>
                  Client: <strong>{w.customerName}</strong> • Product: <strong>{w.productName}</strong> (Order: {w.orderId})
                </p>
              </div>

              <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
                Filed Date: {w.claimDate}
              </span>
            </div>

            <div style={{ background: darkMode ? '#0f172a' : '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.82rem', marginBottom: '16px' }}>
              <p style={{ margin: '0 0 4px 0' }}><strong>Customer Request:</strong> {w.reason}</p>
              <p style={{ margin: '0 0 4px 0' }}><strong>Required Action:</strong> {w.actionRequired}</p>
              <p style={{ margin: 0, color: '#16a34a', fontWeight: 700 }}><strong>Outcome:</strong> {w.resolutionOutcome}</p>
            </div>

            {w.status !== 'Completed' && (
              <button
                onClick={() => handleApproveWarranty(w.id)}
                style={{
                  padding: '9px 18px', background: '#16a34a', color: '#fff',
                  border: 'none', borderRadius: '10px', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer'
                }}
              >
                Mark Warranty Service Fulfilled
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
