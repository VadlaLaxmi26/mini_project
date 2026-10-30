import React, { useState, useEffect } from 'react';
import { getArtisanStore, saveArtisanStore } from '../../data/artisanPortalData';
import {
  FiBox, FiPlus, FiAlertTriangle, FiCheckCircle, FiSearch,
  FiTrendingDown, FiTrash2, FiLayers, FiDollarSign, FiClock
} from 'react-icons/fi';

export default function Inventory({ onNavigate, darkMode }) {
  const [store, setStore] = useState(getArtisanStore());
  const [inventory, setInventory] = useState(store.inventory || []);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isAddingItem, setIsAddingItem] = useState(false);
  const [consumeItemModal, setConsumeItemModal] = useState(null);
  const [consumeQuantity, setConsumeQuantity] = useState('');
  const [consumeProject, setConsumeProject] = useState('');

  const [form, setForm] = useState({
    name: '',
    woodSpecies: 'Burma Teak Wood',
    category: 'Solid Hardwood Timber',
    dimensions: '8ft × 12in × 2in',
    batchNumber: `TK-${Date.now().toString().slice(-4)}`,
    moistureLevelPercent: 8.5,
    qualityGrade: 'Grade-A Heartwood',
    storageRack: 'Bay-A Timber Shed Rack #2',
    supplier: 'Royal Timber Exporters',
    quantity: 15,
    unit: 'Planks',
    unitPrice: 3200,
    minStockThreshold: 5,
    purchaseDate: new Date().toISOString().split('T')[0],
    notes: 'Premium kiln-dried quarter-sawn logs'
  });

  useEffect(() => {
    const handleUpdate = () => {
      const s = getArtisanStore();
      setStore(s);
      setInventory(s.inventory || []);
    };
    window.addEventListener('artisan_store_updated', handleUpdate);
    return () => window.removeEventListener('artisan_store_updated', handleUpdate);
  }, []);

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.woodSpecies.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.batchNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!form.name) return;

    const newItem = {
      ...form,
      id: `MAT-${Date.now().toString().slice(-4)}`,
      quantity: parseFloat(form.quantity) || 0,
      unitPrice: parseFloat(form.unitPrice) || 0,
      minStockThreshold: parseFloat(form.minStockThreshold) || 5,
      moistureLevelPercent: parseFloat(form.moistureLevelPercent) || 8.0
    };

    const updatedStore = {
      ...store,
      inventory: [newItem, ...inventory]
    };

    saveArtisanStore(updatedStore);
    setInventory(updatedStore.inventory);
    setIsAddingItem(false);
  };

  const handleConsumeMaterial = (e) => {
    e.preventDefault();
    if (!consumeItemModal || !consumeQuantity) return;
    const qty = parseFloat(consumeQuantity) || 0;

    const updatedInventory = inventory.map(item => {
      if (item.id === consumeItemModal.id) {
        return {
          ...item,
          quantity: Math.max(0, item.quantity - qty)
        };
      }
      return item;
    });

    const updatedStore = { ...store, inventory: updatedInventory };
    saveArtisanStore(updatedStore);
    setInventory(updatedInventory);
    setConsumeItemModal(null);
    setConsumeQuantity('');
    setConsumeProject('');
    alert(`✅ Recorded consumption of ${qty} ${consumeItemModal.unit} for project ${consumeProject || 'Workshop production'}`);
  };

  const totalTimberValuation = inventory.reduce((acc, i) => acc + (i.quantity * i.unitPrice), 0);
  const lowStockCount = inventory.filter(i => i.quantity <= i.minStockThreshold).length;

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1440px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            🪵 Workshop Raw Timber & Materials Inventory
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Track raw timber species slabs, kiln moisture levels, hardware fittings, batch origins, and material consumption
          </p>
        </div>

        <button
          onClick={() => setIsAddingItem(!isAddingItem)}
          style={{
            padding: '10px 20px', borderRadius: '12px', border: 'none',
            background: 'linear-gradient(135deg, #8B4513, #A0522D)', color: '#fff',
            fontWeight: 700, fontSize: '0.84rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px',
            boxShadow: '0 4px 14px rgba(139, 69, 19, 0.3)'
          }}
        >
          <FiPlus size={16} /> Add Timber / Supplies
        </button>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        {[
          { label: 'Total Timber Stock Valuation', value: `₹${totalTimberValuation.toLocaleString()}`, icon: FiDollarSign, color: '#16a34a', bg: '#dcfce7' },
          { label: 'Tracked Material Batches', value: inventory.length, icon: FiLayers, color: '#8B4513', bg: '#fef3c7' },
          { label: 'Low Stock Alerts', value: `${lowStockCount} Items`, icon: FiAlertTriangle, color: lowStockCount > 0 ? '#dc2626' : '#16a34a', bg: lowStockCount > 0 ? '#fee2e2' : '#dcfce7' }
        ].map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              style={{
                background: darkMode ? '#1e293b' : '#fff',
                borderRadius: '16px', padding: '18px 20px',
                border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                display: 'flex', alignItems: 'center', gap: '14px'
              }}
            >
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: kpi.bg, color: kpi.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={20} />
              </div>
              <div>
                <span style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 600 }}>{kpi.label}</span>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '2px 0 0 0', color: darkMode ? '#f8fafc' : '#0f172a' }}>{kpi.value}</h4>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Item Modal */}
      {isAddingItem && (
        <form onSubmit={handleAddItem} style={{
          background: darkMode ? '#1e293b' : '#fff',
          borderRadius: '20px', padding: '28px',
          border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          marginBottom: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
        }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 16px 0' }}>Add Raw Material / Timber Log Batch</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Material Name</label>
              <input
                type="text"
                placeholder="e.g. Burma Teak Heartwood Slabs"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Wood Species / Category</label>
              <input
                type="text"
                value={form.woodSpecies}
                onChange={e => setForm({ ...form, woodSpecies: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Moisture Level (%)</label>
              <input
                type="number"
                step="0.1"
                value={form.moistureLevelPercent}
                onChange={e => setForm({ ...form, moistureLevelPercent: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Storage Location / Rack</label>
              <input
                type="text"
                value={form.storageRack}
                onChange={e => setForm({ ...form, storageRack: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Quantity</label>
              <input
                type="number"
                value={form.quantity}
                onChange={e => setForm({ ...form, quantity: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Unit</label>
              <input
                type="text"
                value={form.unit}
                onChange={e => setForm({ ...form, unit: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Unit Purchase Price (₹)</label>
              <input
                type="number"
                value={form.unitPrice}
                onChange={e => setForm({ ...form, unitPrice: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Min Stock Alert</label>
              <input
                type="number"
                value={form.minStockThreshold}
                onChange={e => setForm({ ...form, minStockThreshold: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              onClick={() => setIsAddingItem(false)}
              style={{ padding: '10px 20px', borderRadius: '10px', background: darkMode ? '#334155' : '#e2e8f0', color: 'inherit', border: 'none', fontWeight: 600, cursor: 'pointer' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{ padding: '10px 24px', borderRadius: '10px', background: '#8B4513', color: '#fff', border: 'none', fontWeight: 700, cursor: 'pointer' }}
            >
              Save Timber Log
            </button>
          </div>
        </form>
      )}

      {/* Inventory Table */}
      <div style={{
        background: darkMode ? '#1e293b' : '#fff',
        borderRadius: '18px', overflow: 'hidden',
        border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.84rem' }}>
          <thead>
            <tr style={{ background: darkMode ? '#0f172a' : '#f8fafc', borderBottom: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, color: '#64748b' }}>
              <th style={{ padding: '14px 18px' }}>Timber / Material</th>
              <th style={{ padding: '14px 14px' }}>Batch & Moisture</th>
              <th style={{ padding: '14px 14px' }}>Storage Location</th>
              <th style={{ padding: '14px 14px' }}>Current Stock</th>
              <th style={{ padding: '14px 14px' }}>Value (₹)</th>
              <th style={{ padding: '14px 18px', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInventory.map(item => {
              const isLow = item.quantity <= item.minStockThreshold;

              return (
                <tr
                  key={item.id}
                  style={{ borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}` }}
                >
                  <td style={{ padding: '14px 18px' }}>
                    <strong style={{ fontSize: '0.9rem' }}>{item.name}</strong>
                    <p style={{ margin: '2px 0 0 0', fontSize: '0.74rem', color: '#64748b' }}>
                      {item.woodSpecies} • {item.dimensions}
                    </p>
                  </td>

                  <td style={{ padding: '14px 14px' }}>
                    <span style={{ fontSize: '0.76rem', background: '#f1f5f9', color: '#334155', padding: '2px 6px', borderRadius: '6px', fontWeight: 600 }}>
                      {item.batchNumber}
                    </span>
                    <p style={{ margin: '2px 0 0 0', fontSize: '0.75rem', color: '#8B4513', fontWeight: 700 }}>
                      Moisture: {item.moistureLevelPercent}%
                    </p>
                  </td>

                  <td style={{ padding: '14px 14px' }}>
                    <p style={{ margin: 0, fontSize: '0.82rem' }}>{item.storageRack}</p>
                    <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Supplier: {item.supplier}</span>
                  </td>

                  <td style={{ padding: '14px 14px' }}>
                    <span style={{
                      background: isLow ? '#fee2e2' : '#dcfce7',
                      color: isLow ? '#dc2626' : '#166534',
                      fontWeight: 800, padding: '3px 10px', borderRadius: '8px', fontSize: '0.8rem'
                    }}>
                      {item.quantity} {item.unit}
                    </span>
                    {isLow && <p style={{ margin: '2px 0 0 0', fontSize: '0.7rem', color: '#dc2626', fontWeight: 700 }}>Low Stock Alert!</p>}
                  </td>

                  <td style={{ padding: '14px 14px' }}>
                    <strong>₹{(item.quantity * item.unitPrice).toLocaleString()}</strong>
                    <p style={{ margin: 0, fontSize: '0.72rem', color: '#64748b' }}>@ ₹{item.unitPrice}/{item.unit}</p>
                  </td>

                  <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                    <button
                      onClick={() => setConsumeItemModal(item)}
                      style={{
                        padding: '6px 12px', background: '#8B4513', color: '#fff',
                        border: 'none', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer'
                      }}
                    >
                      Log Usage / Deduct
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Consume Material Modal */}
      {consumeItemModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)',
          backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000, padding: '20px'
        }}>
          <form onSubmit={handleConsumeMaterial} style={{
            background: darkMode ? '#1e293b' : '#fff',
            borderRadius: '24px', padding: '32px', maxWidth: '440px', width: '100%',
            border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
          }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 8px 0' }}>🪵 Deduct Material Usage</h3>
            <p style={{ fontSize: '0.84rem', color: '#64748b', margin: '0 0 18px 0' }}>
              Item: <strong>{consumeItemModal.name}</strong> (Available: {consumeItemModal.quantity} {consumeItemModal.unit})
            </p>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Quantity Used ({consumeItemModal.unit})</label>
              <input
                type="number"
                step="0.5"
                placeholder="e.g. 2"
                value={consumeQuantity}
                onChange={e => setConsumeQuantity(e.target.value)}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Associated Project / Order ID</label>
              <input
                type="text"
                placeholder="e.g. ORD-98241 (Dining Suite)"
                value={consumeProject}
                onChange={e => setConsumeProject(e.target.value)}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setConsumeItemModal(null)}
                style={{ flex: 1, padding: '11px', borderRadius: '10px', background: darkMode ? '#334155' : '#e2e8f0', color: 'inherit', border: 'none', fontWeight: 600, cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{ flex: 1, padding: '11px', borderRadius: '10px', background: '#8B4513', color: '#fff', border: 'none', fontWeight: 700, cursor: 'pointer' }}
              >
                Confirm Deduction
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
