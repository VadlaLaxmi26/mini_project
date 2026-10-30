import React, { useState, useEffect } from 'react';
import { getArtisanStore } from '../../data/artisanPortalData';
import {
  FiUsers, FiSearch, FiFilter, FiPhone, FiMail, FiMapPin,
  FiShoppingBag, FiDollarSign, FiStar, FiChevronRight, FiClock,
  FiMessageSquare, FiFileText
} from 'react-icons/fi';

export default function Customers({ onNavigate, darkMode }) {
  const [store] = useState(getArtisanStore());
  const [customers] = useState(store.customers || []);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery)
  );

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1440px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            👥 Artisan Client CRM & Order Profiles
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Manage patron relationships, lifetime spend with your studio, repeat commissions, and transaction-safe communication
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div style={{
        background: darkMode ? '#1e293b' : '#fff',
        borderRadius: '16px', padding: '16px 20px',
        border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
        marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px'
      }}>
        <FiSearch style={{ color: '#94a3b8' }} />
        <input
          type="text"
          placeholder="Search by client name, location, phone..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          style={{
            width: '100%', border: 'none', background: 'transparent',
            color: 'inherit', fontSize: '0.88rem', outline: 'none'
          }}
        />
      </div>

      {/* Customers Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
        {filteredCustomers.map(cust => (
          <div
            key={cust.id}
            style={{
              background: darkMode ? '#1e293b' : '#fff',
              borderRadius: '20px', padding: '22px',
              border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              boxShadow: '0 4px 14px rgba(0,0,0,0.03)',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
                <img
                  src={cust.avatar}
                  alt={cust.name}
                  style={{ width: '56px', height: '56px', borderRadius: '16px', objectFit: 'cover', border: '2px solid #8B4513' }}
                />
                <div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, margin: 0 }}>{cust.name}</h3>
                  <span style={{ fontSize: '0.75rem', color: '#64748b' }}>📍 {cust.location}</span>
                  <p style={{ margin: '2px 0 0 0', fontSize: '0.74rem', color: '#16a34a', fontWeight: 700 }}>⭐ Rated you 5.0</p>
                </div>
              </div>

              <div style={{ background: darkMode ? '#0f172a' : '#f8fafc', padding: '12px 14px', borderRadius: '12px', fontSize: '0.8rem', marginBottom: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span>Lifetime Spend:</span>
                  <strong style={{ color: '#8B4513' }}>₹{cust.totalSpent.toLocaleString()}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span>Total Orders:</span>
                  <strong>{cust.ordersCount} Pieces</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Active Jobs:</span>
                  <strong>{cust.activeProjectsCount} Ongoing</strong>
                </div>
              </div>

              <p style={{ fontSize: '0.76rem', color: '#475569', fontStyle: 'italic', margin: '0 0 14px 0' }}>
                "{cust.notes}"
              </p>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => setSelectedCustomer(cust)}
                style={{
                  flex: 1, padding: '9px', background: '#8B4513', color: '#fff',
                  border: 'none', borderRadius: '10px', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer'
                }}
              >
                360° Client Profile
              </button>
              <button
                onClick={() => onNavigate && onNavigate('messages')}
                style={{
                  padding: '9px 14px', background: darkMode ? '#334155' : '#f1f5f9',
                  color: 'inherit', border: 'none', borderRadius: '10px', cursor: 'pointer'
                }}
              >
                <FiMessageSquare size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Customer 360 Drawer/Modal */}
      {selectedCustomer && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)',
          backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000, padding: '20px'
        }}>
          <div style={{
            background: darkMode ? '#1e293b' : '#fff',
            borderRadius: '24px', padding: '32px', maxWidth: '580px', width: '100%',
            maxHeight: '90vh', overflowY: 'auto', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <img src={selectedCustomer.avatar} alt={selectedCustomer.name} style={{ width: '64px', height: '64px', borderRadius: '18px', objectFit: 'cover' }} />
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: 0 }}>{selectedCustomer.name}</h3>
                  <p style={{ margin: '2px 0 0 0', fontSize: '0.82rem', color: '#64748b' }}>📍 {selectedCustomer.location}</p>
                </div>
              </div>
              <button onClick={() => setSelectedCustomer(null)} style={{ background: 'none', border: 'none', fontSize: '1.4rem', cursor: 'pointer' }}>✕</button>
            </div>

            <div style={{ background: darkMode ? '#0f172a' : '#f8fafc', padding: '16px', borderRadius: '14px', fontSize: '0.84rem', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span>Total Lifetime Patronage:</span>
                <strong style={{ color: '#16a34a', fontSize: '1.05rem' }}>₹{selectedCustomer.totalSpent.toLocaleString()}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span>Verified Client Since:</span>
                <strong>{selectedCustomer.customerSince}</strong>
              </div>
            </div>

            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, margin: '0 0 12px 0' }}>Order & Commission History with You</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
              {selectedCustomer.orderHistory.map((item, idx) => (
                <div key={idx} style={{ padding: '12px 14px', borderRadius: '12px', background: darkMode ? '#0f172a' : '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem' }}>
                  <div>
                    <strong style={{ display: 'block' }}>{item.item}</strong>
                    <span style={{ fontSize: '0.74rem', color: '#64748b' }}>ID: {item.orderId} • Status: {item.status}</span>
                  </div>
                  <span style={{ fontWeight: 800, color: '#8B4513' }}>₹{item.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setSelectedCustomer(null)}
              style={{
                width: '100%', padding: '12px', background: '#8B4513', color: '#fff',
                border: 'none', borderRadius: '12px', fontWeight: 700, cursor: 'pointer'
              }}
            >
              Close Client Overview
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
