import React, { useState, useEffect } from 'react';
import { getArtisanStore, saveArtisanStore } from '../../data/artisanPortalData';
import {
  FiLayers, FiSearch, FiCalendar, FiFileText, FiDollarSign,
  FiMapPin, FiPhone, FiCheckCircle, FiClock, FiPlus, FiChevronRight,
  FiImage, FiMessageSquare
} from 'react-icons/fi';

export default function CustomOrders({ onNavigate, darkMode }) {
  const [store, setStore] = useState(getArtisanStore());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCommission, setSelectedCommission] = useState(null);
  const [scheduleDateInput, setScheduleDateInput] = useState('');
  const [scheduleTimeInput, setScheduleTimeInput] = useState('');

  useEffect(() => {
    const handleUpdate = () => setStore(getArtisanStore());
    window.addEventListener('artisan_store_updated', handleUpdate);
    return () => window.removeEventListener('artisan_store_updated', handleUpdate);
  }, []);

  const customCommissions = store.customCommissions || [];

  const filteredCommissions = customCommissions.filter(c =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleScheduleMeasurement = (commissionId) => {
    if (!scheduleDateInput || !scheduleTimeInput) {
      alert('Please select both date and time for doorstep measurement.');
      return;
    }
    const updated = customCommissions.map(c => {
      if (c.id === commissionId) {
        return {
          ...c,
          status: 'Measurement Scheduled',
          scheduledMeasurement: `${scheduleDateInput} ${scheduleTimeInput}`
        };
      }
      return c;
    });

    const updatedStore = { ...store, customCommissions: updated };
    saveArtisanStore(updatedStore);
    setStore(updatedStore);
    setSelectedCommission(null);
    alert('✅ On-site measurement appointment confirmed and synced to customer app!');
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1440px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            📐 Custom Commissions & Bespoke Requests
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Collaborate with clients on unique one-of-a-kind architectural furniture, schedule on-site laser measurements, and track milestone agreements
          </p>
        </div>

        <button
          onClick={() => onNavigate && onNavigate('quotations')}
          style={{
            padding: '10px 20px', borderRadius: '12px', border: 'none',
            background: 'linear-gradient(135deg, #8B4513, #A0522D)', color: '#fff',
            fontWeight: 700, fontSize: '0.84rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px',
            boxShadow: '0 4px 14px rgba(139, 69, 19, 0.3)'
          }}
        >
          <FiFileText size={16} /> Open Quotation & CAD Builder
        </button>
      </div>

      {/* Commissions Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '22px' }}>
        {filteredCommissions.map(comm => (
          <div
            key={comm.id}
            style={{
              background: darkMode ? '#1e293b' : '#fff',
              borderRadius: '20px', padding: '24px',
              border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
            }}
          >
            <div>
              {/* Status Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#8B4513', background: '#fef3c7', padding: '3px 8px', borderRadius: '8px' }}>
                  {comm.id}
                </span>
                <span style={{
                  fontSize: '0.74rem', fontWeight: 700, padding: '3px 10px', borderRadius: '12px',
                  background: comm.status.includes('Paid') ? '#dcfce7' : '#e0e7ff',
                  color: comm.status.includes('Paid') ? '#166534' : '#3730a3'
                }}>
                  {comm.status}
                </span>
              </div>

              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 8px 0', lineHeight: '1.3' }}>
                {comm.title}
              </h3>

              <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '0 0 14px 0' }}>
                👤 <strong>{comm.customerName}</strong> ({comm.customerPhone}) • 📍 {comm.deliveryLocation}
              </p>

              {/* Requirement Summary Box */}
              <div style={{ background: darkMode ? '#0f172a' : '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.8rem', marginBottom: '16px' }}>
                <p style={{ margin: '0 0 6px 0' }}><strong>Preferred Timber:</strong> {comm.preferredWood}</p>
                <p style={{ margin: '0 0 6px 0' }}><strong>Budget Range:</strong> {comm.budgetRange}</p>
                <p style={{ margin: '0 0 6px 0' }}><strong>Room Space:</strong> {comm.roomDimensions}</p>
                <p style={{ margin: 0, color: '#475569', fontStyle: 'italic' }}>"{comm.description}"</p>
              </div>

              {/* Reference Images */}
              {comm.referenceImages && comm.referenceImages.length > 0 && (
                <div style={{ marginBottom: '16px' }}>
                  <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                    CLIENT REFERENCE PHOTOS ({comm.referenceImages.length})
                  </span>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {comm.referenceImages.map((img, idx) => (
                      <img
                        key={idx}
                        src={img}
                        alt="Reference"
                        style={{ width: '64px', height: '64px', borderRadius: '10px', objectFit: 'cover', border: '1px solid #cbd5e1' }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Actions Bar */}
            <div style={{ borderTop: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, paddingTop: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                onClick={() => setSelectedCommission(comm)}
                style={{
                  flex: 1, padding: '9px 12px', background: darkMode ? '#334155' : '#f1f5f9',
                  color: darkMode ? '#f8fafc' : '#334155', border: 'none', borderRadius: '10px',
                  fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                }}
              >
                <FiCalendar size={14} /> Schedule Visit
              </button>

              <button
                onClick={() => onNavigate && onNavigate('quotations')}
                style={{
                  flex: 1, padding: '9px 12px', background: '#8B4513', color: '#fff',
                  border: 'none', borderRadius: '10px', fontWeight: 700, fontSize: '0.78rem',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                }}
              >
                <FiFileText size={14} /> {comm.proposedQuotationId ? 'View Quotation' : 'Create Quotation'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Schedule Doorstep Measurement Modal */}
      {selectedCommission && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)',
          backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000, padding: '20px'
        }}>
          <div style={{
            background: darkMode ? '#1e293b' : '#fff',
            borderRadius: '24px', padding: '32px', maxWidth: '480px', width: '100%',
            border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
          }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 8px 0' }}>
              📐 Schedule Doorstep Laser Measurement
            </h3>
            <p style={{ fontSize: '0.84rem', color: '#64748b', margin: '0 0 20px 0' }}>
              Set appointment with <strong>{selectedCommission.customerName}</strong> for architectural site survey at:
              <br />
              <strong>{selectedCommission.deliveryLocation}</strong>
            </p>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Date</label>
              <input
                type="date"
                value={scheduleDateInput}
                onChange={e => setScheduleDateInput(e.target.value)}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: '10px',
                  border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit'
                }}
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Time Window</label>
              <select
                value={scheduleTimeInput}
                onChange={e => setScheduleTimeInput(e.target.value)}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: '10px',
                  border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit'
                }}
              >
                <option value="">Select Time Window</option>
                <option value="10:00 AM - 12:00 PM">Morning (10:00 AM - 12:00 PM)</option>
                <option value="02:00 PM - 04:00 PM">Afternoon (02:00 PM - 04:00 PM)</option>
                <option value="04:30 PM - 06:30 PM">Evening (04:30 PM - 06:30 PM)</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => setSelectedCommission(null)}
                style={{ flex: 1, padding: '12px', borderRadius: '10px', border: 'none', background: darkMode ? '#334155' : '#e2e8f0', color: 'inherit', fontWeight: 600, cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button
                onClick={() => handleScheduleMeasurement(selectedCommission.id)}
                style={{ flex: 1, padding: '12px', borderRadius: '10px', border: 'none', background: '#8B4513', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
              >
                Confirm Appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
