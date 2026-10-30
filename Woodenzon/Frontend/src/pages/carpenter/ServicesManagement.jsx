import React, { useState, useEffect } from 'react';
import { getArtisanStore, saveArtisanStore } from '../../data/artisanPortalData';
import {
  FiTool, FiPlus, FiTrash2, FiEdit2, FiCheckCircle, FiClock,
  FiMapPin, FiDollarSign, FiAlertCircle, FiShield, FiStar
} from 'react-icons/fi';

const PRICING_MODELS = [
  'Custom Quotation / Milestone Based',
  'Per Piece / Inspection Estimate',
  'Fixed Visit + Repair Labor',
  'Per Running Foot / Square Foot',
  'Hourly Rate (₹800/hr)',
  'Inspection Fee + Material Actuals'
];

export default function ServicesManagement({ onNavigate, darkMode }) {
  const [store, setStore] = useState(getArtisanStore());
  const [services, setServices] = useState(store.services || []);
  const [isAddingService, setIsAddingService] = useState(false);

  const [form, setForm] = useState({
    name: '',
    category: 'Custom Woodworking',
    pricingModel: 'Custom Quotation / Milestone Based',
    basePrice: 2500,
    priceUnit: 'Starting from ₹2,500/job',
    duration: '2 - 5 Days',
    serviceArea: 'Hyderabad & 50km Radius',
    emergencyAvailable: false,
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80',
    description: 'Expert on-site craftsmanship and precision carpentry with 100% satisfaction guarantee.',
    includes: ['Doorstep Inspection', 'Precision Joinery & Hardware', 'Clean Post-Work Cleanup']
  });

  useEffect(() => {
    const handleUpdate = () => {
      const s = getArtisanStore();
      setStore(s);
      setServices(s.services || []);
    };
    window.addEventListener('artisan_store_updated', handleUpdate);
    return () => window.removeEventListener('artisan_store_updated', handleUpdate);
  }, []);

  const handleToggleEmergency = (serviceId) => {
    const updated = services.map(s => {
      if (s.id === serviceId) {
        return { ...s, emergencyAvailable: !s.emergencyAvailable };
      }
      return s;
    });
    const updatedStore = { ...store, services: updated };
    saveArtisanStore(updatedStore);
    setServices(updated);
  };

  const handleCreateService = (e) => {
    e.preventDefault();
    if (!form.name) {
      alert('Please enter a service name.');
      return;
    }

    const newService = {
      ...form,
      id: `srv-${Date.now().toString().slice(-4)}`,
      rating: 5.0,
      completedJobs: 0
    };

    const updatedStore = { ...store, services: [newService, ...services] };
    saveArtisanStore(updatedStore);
    setServices(updatedStore.services);
    setIsAddingService(false);
    alert('✅ New woodworking service listed on your public profile!');
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1440px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            🛠️ Woodworking Services & Skill Marketplace
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Offer specialized services separately from physical catalog products, including antique restoration, polishing, repair, and modular installations
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => onNavigate && onNavigate('service-pipeline')}
            style={{
              padding: '10px 18px', borderRadius: '12px', border: `1px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
              background: darkMode ? '#1e293b' : '#fff', color: darkMode ? '#f8fafc' : '#334155',
              fontWeight: 700, fontSize: '0.84rem', cursor: 'pointer'
            }}
          >
            📋 View Active Job Pipeline
          </button>
          <button
            onClick={() => setIsAddingService(!isAddingService)}
            style={{
              padding: '10px 20px', borderRadius: '12px', border: 'none',
              background: 'linear-gradient(135deg, #8B4513, #A0522D)', color: '#fff',
              fontWeight: 700, fontSize: '0.84rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px'
            }}
          >
            <FiPlus size={16} /> Add New Service
          </button>
        </div>
      </div>

      {/* Add Service Modal/Form */}
      {isAddingService && (
        <form onSubmit={handleCreateService} style={{
          background: darkMode ? '#1e293b' : '#fff',
          borderRadius: '20px', padding: '32px',
          border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          marginBottom: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
        }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 16px 0' }}>Add Woodworking Service</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Service Name</label>
              <input
                type="text"
                placeholder="e.g. Live-Edge Slab Finishing & Flattening"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Pricing Model</label>
              <select
                value={form.pricingModel}
                onChange={e => setForm({ ...form, pricingModel: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              >
                {PRICING_MODELS.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Price Display Unit</label>
              <input
                type="text"
                value={form.priceUnit}
                onChange={e => setForm({ ...form, priceUnit: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Description</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              onClick={() => setIsAddingService(false)}
              style={{ padding: '10px 20px', borderRadius: '10px', background: darkMode ? '#334155' : '#e2e8f0', color: 'inherit', border: 'none', fontWeight: 600, cursor: 'pointer' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{ padding: '10px 24px', borderRadius: '10px', background: '#8B4513', color: '#fff', border: 'none', fontWeight: 700, cursor: 'pointer' }}
            >
              Save & List Service
            </button>
          </div>
        </form>
      )}

      {/* Services Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '22px' }}>
        {services.map(srv => (
          <div
            key={srv.id}
            style={{
              background: darkMode ? '#1e293b' : '#fff',
              borderRadius: '20px', overflow: 'hidden',
              border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ height: '170px', position: 'relative' }}>
                <img src={srv.image} alt={srv.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <span style={{
                  position: 'absolute', top: '10px', left: '10px',
                  background: '#8B4513', color: '#fff', padding: '3px 10px', borderRadius: '8px',
                  fontSize: '0.72rem', fontWeight: 700
                }}>
                  {srv.category}
                </span>

                {srv.emergencyAvailable && (
                  <span style={{
                    position: 'absolute', top: '10px', right: '10px',
                    background: '#ef4444', color: '#fff', padding: '3px 10px', borderRadius: '8px',
                    fontSize: '0.72rem', fontWeight: 700
                  }}>
                    🚨 2h Emergency Service
                  </span>
                )}
              </div>

              <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '6px' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, margin: 0 }}>{srv.name}</h3>
                  <span style={{ fontSize: '0.8rem', color: '#f59e0b', fontWeight: 700 }}>⭐ {srv.rating}</span>
                </div>
                <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '0 0 14px 0', lineHeight: '1.4' }}>
                  {srv.description}
                </p>

                <div style={{ background: darkMode ? '#0f172a' : '#f8fafc', padding: '12px 14px', borderRadius: '12px', fontSize: '0.8rem', marginBottom: '14px' }}>
                  <p style={{ margin: '0 0 4px 0', fontWeight: 700, color: '#8B4513' }}>💰 {srv.priceUnit}</p>
                  <p style={{ margin: '0 0 4px 0', color: '#64748b' }}>⏱️ Duration: <strong>{srv.duration}</strong></p>
                  <p style={{ margin: 0, color: '#64748b' }}>📍 Service Area: {srv.serviceArea}</p>
                </div>

                {srv.includes && (
                  <div style={{ fontSize: '0.74rem', color: '#64748b' }}>
                    <strong>Includes:</strong> {srv.includes.join(' • ')}
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Actions */}
            <div style={{
              padding: '14px 20px', background: darkMode ? '#0f172a' : '#f8fafc',
              borderTop: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`,
              display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}>
              <span style={{ fontSize: '0.76rem', color: '#64748b' }}>
                {srv.completedJobs} Verified Bookings
              </span>
              <button
                onClick={() => handleToggleEmergency(srv.id)}
                style={{
                  padding: '6px 12px', borderRadius: '8px', border: 'none',
                  background: srv.emergencyAvailable ? '#fee2e2' : (darkMode ? '#334155' : '#e2e8f0'),
                  color: srv.emergencyAvailable ? '#991b1b' : 'inherit',
                  fontWeight: 700, fontSize: '0.72rem', cursor: 'pointer'
                }}
              >
                {srv.emergencyAvailable ? 'Emergency Enabled' : 'Enable Emergency'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
