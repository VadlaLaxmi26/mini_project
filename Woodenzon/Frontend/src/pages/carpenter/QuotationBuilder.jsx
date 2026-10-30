import React, { useState, useEffect } from 'react';
import { getArtisanStore, saveArtisanStore } from '../../data/artisanPortalData';
import {
  FiFileText, FiPlus, FiSave, FiDollarSign, FiTrash2, FiDownload,
  FiPrinter, FiCheckCircle, FiClock, FiUploadCloud, FiLayers, FiImage
} from 'react-icons/fi';

export default function QuotationBuilder({ onNavigate, darkMode }) {
  const [store, setStore] = useState(getArtisanStore());
  const [quotations, setQuotations] = useState(store.quotations || []);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [selectedQuotation, setSelectedQuotation] = useState(null);

  const [form, setForm] = useState({
    title: '',
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    woodSpecies: 'Grade-A Burma Teak (Kiln Dried 9% Moisture)',
    woodQuantity: '14 Cubic Feet',
    measurements: '240cm L × 100cm W × 78cm H',
    hardwareFittings: 'German Hafele Soft-Close Hardware & Concealed Runners',
    finishingType: 'Natural Matte Hardwax Oil & Polyurethane',
    timberCost: 45000,
    hardwareCost: 8500,
    laborCost: 22000,
    finishingCost: 7500,
    transportCost: 3500,
    gstPercent: 18,
    discount: 2500,
    productionDays: 20,
    terms: '1. 10-Year solid wood warranty included. 2. 40% advance required before timber sourcing. 3. Free maintenance polish after 12 months.'
  });

  useEffect(() => {
    const handleUpdate = () => {
      const s = getArtisanStore();
      setStore(s);
      setQuotations(s.quotations || []);
    };
    window.addEventListener('artisan_store_updated', handleUpdate);
    return () => window.removeEventListener('artisan_store_updated', handleUpdate);
  }, []);

  const rawSubtotal = (parseFloat(form.timberCost) || 0) +
    (parseFloat(form.hardwareCost) || 0) +
    (parseFloat(form.laborCost) || 0) +
    (parseFloat(form.finishingCost) || 0) +
    (parseFloat(form.transportCost) || 0) -
    (parseFloat(form.discount) || 0);

  const gstAmount = (rawSubtotal * (parseFloat(form.gstPercent) || 18)) / 100;
  const grandTotal = rawSubtotal + gstAmount;

  const handleSaveQuotation = (e) => {
    e.preventDefault();
    if (!form.title || !form.customerName) {
      alert('Please fill in Title and Customer Name.');
      return;
    }

    const newQuot = {
      id: `QUOT-${Math.floor(1000 + Math.random() * 9000)}`,
      commissionId: `CUST-COM-${Math.floor(100 + Math.random() * 900)}`,
      title: form.title,
      customerName: form.customerName,
      customerPhone: form.customerPhone,
      customerEmail: form.customerEmail,
      createdAt: new Date().toISOString().split('T')[0],
      validUntil: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
      woodSpecies: form.woodSpecies,
      woodQuantity: form.woodQuantity,
      measurements: form.measurements,
      hardwareFittings: form.hardwareFittings,
      finishingType: form.finishingType,
      costBreakdown: {
        rawTimberCost: form.timberCost,
        hardwareFittingsCost: form.hardwareCost,
        masterLaborCarving: form.laborCost,
        finishingPolishingCost: form.finishingCost,
        transportationWhiteGlove: form.transportCost,
        gstTax: gstAmount,
        discount: form.discount
      },
      totalAmount: grandTotal,
      paymentMilestones: [
        { milestone: '1. Advance on Blueprint Approval (40%)', amount: grandTotal * 0.4, status: 'Pending' },
        { milestone: '2. Mid-Production Raw Polish (40%)', amount: grandTotal * 0.4, status: 'Pending' },
        { milestone: '3. Final Delivery & Sign-off (20%)', amount: grandTotal * 0.2, status: 'Pending' }
      ],
      estimatedProductionDays: form.productionDays,
      estimatedDeliveryDate: new Date(Date.now() + form.productionDays * 86400000).toISOString().split('T')[0],
      blueprints: [
        { name: 'Architectural-Elevation-V1.dwg', url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80', type: 'CAD Drawing' }
      ],
      terms: form.terms,
      status: 'Sent to Customer'
    };

    const updatedStore = {
      ...store,
      quotations: [newQuot, ...quotations]
    };

    saveArtisanStore(updatedStore);
    setQuotations(updatedStore.quotations);
    setIsCreatingNew(false);
    alert('✅ Quotation generated & transmitted to client portal with digital approval link!');
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1440px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Top Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            📑 Quotation & Architectural Blueprint Builder
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Calculate timber cubic volume, hardware fittings, master craftsmanship labor, and structured milestone schedules
          </p>
        </div>

        <button
          onClick={() => setIsCreatingNew(!isCreatingNew)}
          style={{
            padding: '10px 20px', borderRadius: '12px', border: 'none',
            background: isCreatingNew ? (darkMode ? '#334155' : '#e2e8f0') : 'linear-gradient(135deg, #8B4513, #A0522D)',
            color: isCreatingNew ? 'inherit' : '#fff',
            fontWeight: 700, fontSize: '0.84rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px'
          }}
        >
          {isCreatingNew ? 'Cancel New Quotation' : '+ Create Custom Quotation'}
        </button>
      </div>

      {/* Mode 1: Create Form */}
      {isCreatingNew && (
        <form onSubmit={handleSaveQuotation} style={{
          background: darkMode ? '#1e293b' : '#fff',
          borderRadius: '20px', padding: '32px',
          border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          marginBottom: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
        }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 20px 0', borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, paddingBottom: '10px' }}>
            📝 Project Specifications & Client Information
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Project / Furniture Name *</label>
              <input
                type="text"
                placeholder="e.g. Bespoke 10-Seater Curved Dining Table"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: '10px',
                  border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Customer Name *</label>
              <input
                type="text"
                placeholder="e.g. Vikram & Radhika Singhania"
                value={form.customerName}
                onChange={e => setForm({ ...form, customerName: e.target.value })}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: '10px',
                  border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Customer Phone</label>
              <input
                type="text"
                placeholder="+91 98190 77410"
                value={form.customerPhone}
                onChange={e => setForm({ ...form, customerPhone: e.target.value })}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: '10px',
                  border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit'
                }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '24px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Wood Species & Grade</label>
              <input
                type="text"
                value={form.woodSpecies}
                onChange={e => setForm({ ...form, woodSpecies: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Timber Volume / Quantity</label>
              <input
                type="text"
                value={form.woodQuantity}
                onChange={e => setForm({ ...form, woodQuantity: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Architectural Measurements</label>
              <input
                type="text"
                value={form.measurements}
                onChange={e => setForm({ ...form, measurements: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Finishing / Polish Method</label>
              <input
                type="text"
                value={form.finishingType}
                onChange={e => setForm({ ...form, finishingType: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>
          </div>

          {/* Pricing Calculation Breakdown */}
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 16px 0', borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, paddingBottom: '10px' }}>
            💰 Cost Breakdown Calculator (₹)
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px', marginBottom: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '4px' }}>Raw Timber (₹)</label>
              <input
                type="number"
                value={form.timberCost}
                onChange={e => setForm({ ...form, timberCost: parseFloat(e.target.value) || 0 })}
                style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontWeight: 700 }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '4px' }}>Hardware Fittings (₹)</label>
              <input
                type="number"
                value={form.hardwareCost}
                onChange={e => setForm({ ...form, hardwareCost: parseFloat(e.target.value) || 0 })}
                style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontWeight: 700 }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '4px' }}>Master Labor & Carving (₹)</label>
              <input
                type="number"
                value={form.laborCost}
                onChange={e => setForm({ ...form, laborCost: parseFloat(e.target.value) || 0 })}
                style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontWeight: 700 }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '4px' }}>Polishing & Finish (₹)</label>
              <input
                type="number"
                value={form.finishingCost}
                onChange={e => setForm({ ...form, finishingCost: parseFloat(e.target.value) || 0 })}
                style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontWeight: 700 }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '4px' }}>White-Glove Transport (₹)</label>
              <input
                type="number"
                value={form.transportCost}
                onChange={e => setForm({ ...form, transportCost: parseFloat(e.target.value) || 0 })}
                style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontWeight: 700 }}
              />
            </div>
          </div>

          {/* Grand Total Bar */}
          <div style={{
            background: darkMode ? '#0f172a' : '#f8fafc', padding: '18px 24px', borderRadius: '14px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px',
            border: '2px solid #8B4513'
          }}>
            <div>
              <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Estimated Subtotal: ₹{rawSubtotal.toLocaleString()} + GST (18%): ₹{gstAmount.toLocaleString()}</span>
              <h3 style={{ margin: '4px 0 0 0', fontSize: '1.5rem', fontWeight: 800, color: '#8B4513' }}>
                Total Quotation Value: ₹{grandTotal.toLocaleString()}
              </h3>
            </div>
            <button
              type="submit"
              style={{
                padding: '12px 28px', background: '#8B4513', color: '#fff', border: 'none',
                borderRadius: '12px', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer'
              }}
            >
              Generate & Transmit Quotation
            </button>
          </div>
        </form>
      )}

      {/* Existing Quotations List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {quotations.map(quot => (
          <div
            key={quot.id}
            style={{
              background: darkMode ? '#1e293b' : '#fff',
              borderRadius: '20px', padding: '24px',
              border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '14px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800 }}>{quot.title}</span>
                  <span style={{ fontSize: '0.74rem', background: '#8B4513', color: '#fff', padding: '3px 8px', borderRadius: '8px', fontWeight: 700 }}>
                    {quot.id}
                  </span>
                  <span style={{
                    fontSize: '0.74rem', padding: '3px 10px', borderRadius: '12px', fontWeight: 700,
                    background: quot.status.includes('Approved') ? '#dcfce7' : '#fef3c7',
                    color: quot.status.includes('Approved') ? '#166534' : '#92400e'
                  }}>
                    {quot.status}
                  </span>
                </div>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
                  Client: <strong>{quot.customerName}</strong> ({quot.customerPhone}) • Created: {quot.createdAt} • Valid Until: {quot.validUntil}
                </p>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#8B4513' }}>
                  ₹{quot.totalAmount.toLocaleString()}
                </span>
                <p style={{ margin: '2px 0 0 0', fontSize: '0.74rem', color: '#64748b' }}>
                  {quot.estimatedProductionDays} Days Production
                </p>
              </div>
            </div>

            {/* Specifications Details */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px', fontSize: '0.78rem', background: darkMode ? '#0f172a' : '#f8fafc', padding: '14px', borderRadius: '12px', marginBottom: '16px' }}>
              <div><strong>Timber:</strong> {quot.woodSpecies}</div>
              <div><strong>Dimensions:</strong> {quot.measurements}</div>
              <div><strong>Hardware:</strong> {quot.hardwareFittings}</div>
              <div><strong>Polish:</strong> {quot.finishingType}</div>
            </div>

            {/* Payment Milestones Breakdown */}
            <h4 style={{ fontSize: '0.84rem', fontWeight: 700, margin: '0 0 8px 0' }}>Structured Milestones:</h4>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px' }}>
              {quot.paymentMilestones.map((m, idx) => (
                <div key={idx} style={{ padding: '8px 12px', borderRadius: '10px', background: darkMode ? '#334155' : '#f1f5f9', fontSize: '0.76rem' }}>
                  <strong>{m.milestone}</strong>: <span style={{ color: '#16a34a', fontWeight: 700 }}>₹{m.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              <button
                onClick={() => alert(`CAD blueprint downloaded: Architectural-Elevation-V1.dwg`)}
                style={{ padding: '8px 14px', background: darkMode ? '#334155' : '#f1f5f9', color: 'inherit', border: 'none', borderRadius: '10px', fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <FiDownload size={14} /> Download CAD & Sketch
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
