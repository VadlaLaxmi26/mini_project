import React, { useState, useEffect } from 'react';
import { getArtisanStore, saveArtisanStore } from '../../data/artisanPortalData';
import {
  FiAlertCircle, FiCheckCircle, FiClock, FiUploadCloud,
  FiMessageSquare, FiShield, FiFileText
} from 'react-icons/fi';

export default function ComplaintsDisputes({ darkMode }) {
  const [store, setStore] = useState(getArtisanStore());
  const [complaints, setComplaints] = useState(store.complaints || []);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [responseEvidence, setResponseEvidence] = useState('');

  useEffect(() => {
    const handleUpdate = () => {
      const s = getArtisanStore();
      setStore(s);
      setComplaints(s.complaints || []);
    };
    window.addEventListener('artisan_store_updated', handleUpdate);
    return () => window.removeEventListener('artisan_store_updated', handleUpdate);
  }, []);

  const handleAddResponse = (complaintId) => {
    if (!responseEvidence.trim()) return;

    const updated = complaints.map(c => {
      if (c.id === complaintId) {
        return {
          ...c,
          status: 'Resolved',
          resolutionTimeline: [
            ...c.resolutionTimeline,
            { date: 'Today', note: responseEvidence.trim() }
          ]
        };
      }
      return c;
    });

    const updatedStore = { ...store, complaints: updated };
    saveArtisanStore(updatedStore);
    setComplaints(updated);
    setResponseEvidence('');
    setSelectedComplaint(null);
    alert('✅ Evidence submitted to Woodenzon Resolution Desk & client notified!');
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1440px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          🛡️ Complaints, Disputes & Resolution Center
        </h2>
        <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
          Resolve customer claims, transit damage reports, and technical wood inquiries with transparent evidence logs
        </p>
      </div>

      {/* Complaints Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {complaints.map(disp => (
          <div
            key={disp.id}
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
                  <span style={{ fontSize: '1.05rem', fontWeight: 800 }}>{disp.category}</span>
                  <span style={{ fontSize: '0.74rem', background: '#8B4513', color: '#fff', padding: '2px 8px', borderRadius: '8px', fontWeight: 700 }}>
                    {disp.id}
                  </span>
                  <span style={{
                    fontSize: '0.74rem', padding: '3px 10px', borderRadius: '12px', fontWeight: 700,
                    background: disp.status === 'Resolved' ? '#dcfce7' : '#fee2e2',
                    color: disp.status === 'Resolved' ? '#166534' : '#991b1b'
                  }}>
                    {disp.status}
                  </span>
                </div>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.82rem', color: '#64748b' }}>
                  Client: <strong>{disp.customerName}</strong> • Order ID: <strong>{disp.orderId}</strong> • Date Filed: {disp.dateFiled}
                </p>
              </div>

              <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
                Assigned Support: <strong>{disp.assignedAgent}</strong>
              </span>
            </div>

            <p style={{ fontSize: '0.86rem', lineHeight: '1.5', margin: '0 0 16px 0' }}>
              "{disp.description}"
            </p>

            {/* Resolution History */}
            <h4 style={{ fontSize: '0.84rem', fontWeight: 700, margin: '0 0 8px 0' }}>Resolution Milestones:</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', background: darkMode ? '#0f172a' : '#f8fafc', padding: '14px', borderRadius: '12px', marginBottom: '16px', fontSize: '0.8rem' }}>
              {disp.resolutionTimeline.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '10px' }}>
                  <span style={{ color: '#8B4513', fontWeight: 700 }}>{item.date}:</span>
                  <span>{item.note}</span>
                </div>
              ))}
            </div>

            {disp.status !== 'Resolved' && (
              <button
                onClick={() => setSelectedComplaint(disp)}
                style={{
                  padding: '9px 18px', background: '#8B4513', color: '#fff',
                  border: 'none', borderRadius: '10px', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer'
                }}
              >
                Submit Artisan Evidence & Resolve
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Submit Evidence Modal */}
      {selectedComplaint && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)',
          backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000, padding: '20px'
        }}>
          <div style={{
            background: darkMode ? '#1e293b' : '#fff',
            borderRadius: '24px', padding: '32px', maxWidth: '500px', width: '100%',
            border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`
          }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 8px 0' }}>
              Submit Craftsmanship Evidence
            </h3>
            <p style={{ fontSize: '0.84rem', color: '#64748b', margin: '0 0 16px 0' }}>
              Dispute: {selectedComplaint.category} (Order: {selectedComplaint.orderId})
            </p>

            <textarea
              rows={4}
              placeholder="Describe resolution (e.g. dispatched on-site touchup kit, replaced part, provided timber certificate)..."
              value={responseEvidence}
              onChange={e => setResponseEvidence(e.target.value)}
              style={{
                width: '100%', padding: '12px', borderRadius: '12px',
                border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc',
                color: 'inherit', fontSize: '0.84rem', marginBottom: '20px'
              }}
            />

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => setSelectedComplaint(null)}
                style={{ flex: 1, padding: '11px', borderRadius: '10px', background: darkMode ? '#334155' : '#e2e8f0', color: 'inherit', border: 'none', fontWeight: 600, cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button
                onClick={() => handleAddResponse(selectedComplaint.id)}
                style={{ flex: 1, padding: '11px', borderRadius: '10px', background: '#8B4513', color: '#fff', border: 'none', fontWeight: 700, cursor: 'pointer' }}
              >
                Resolve Claim
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
