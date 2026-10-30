import React, { useState, useEffect } from 'react';
import { getArtisanStore, saveArtisanStore } from '../../data/artisanPortalData';
import {
  FiBell, FiShoppingBag, FiTool, FiAlertTriangle, FiDollarSign,
  FiStar, FiCheck, FiSettings, FiCheckCircle
} from 'react-icons/fi';

const NOTIF_CATEGORIES = ['All', 'Orders', 'Commissions', 'Inventory', 'Financials', 'Reviews'];

export default function Notifications({ onNavigate, darkMode }) {
  const [store, setStore] = useState(getArtisanStore());
  const [notifications, setNotifications] = useState(store.notifications || []);
  const [activeCategory, setActiveCategory] = useState('All');

  const [preferences, setPreferences] = useState({
    pushOrders: true,
    pushCommissions: true,
    pushInventoryAlerts: true,
    smsPayouts: true,
    whatsappChat: true
  });

  useEffect(() => {
    const handleUpdate = () => {
      const s = getArtisanStore();
      setStore(s);
      setNotifications(s.notifications || []);
    };
    window.addEventListener('artisan_store_updated', handleUpdate);
    return () => window.removeEventListener('artisan_store_updated', handleUpdate);
  }, []);

  const handleMarkAllAsRead = () => {
    const updated = notifications.map(n => ({ ...n, unread: false }));
    const updatedStore = { ...store, notifications: updated };
    saveArtisanStore(updatedStore);
    setNotifications(updated);
  };

  const filtered = notifications.filter(n =>
    activeCategory === 'All' || n.category === activeCategory
  );

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1200px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            🔔 Artisan Notifications & Dispatch Alerts
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Real-time updates for high-value orders, custom commission milestones, low timber alerts, and bank settlements
          </p>
        </div>

        <button
          onClick={handleMarkAllAsRead}
          style={{
            padding: '9px 16px', background: darkMode ? '#334155' : '#f1f5f9',
            color: 'inherit', border: 'none', borderRadius: '10px',
            fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer'
          }}
        >
          Mark all as read
        </button>
      </div>

      {/* Category Filter Pills */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', overflowX: 'auto' }}>
        {NOTIF_CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: '8px 16px', borderRadius: '10px', border: 'none',
              background: activeCategory === cat ? '#8B4513' : (darkMode ? '#1e293b' : '#f1f5f9'),
              color: activeCategory === cat ? '#fff' : 'inherit',
              fontWeight: activeCategory === cat ? 700 : 600, fontSize: '0.8rem', cursor: 'pointer'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
        {filtered.map(notif => (
          <div
            key={notif.id}
            style={{
              background: notif.unread ? (darkMode ? 'rgba(139, 69, 19, 0.15)' : '#fffbeb') : (darkMode ? '#1e293b' : '#fff'),
              borderRadius: '16px', padding: '18px 20px',
              border: `1px solid ${notif.unread ? '#f59e0b' : (darkMode ? '#334155' : '#e2e8f0')}`,
              display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{ fontWeight: 800, fontSize: '0.94rem' }}>{notif.title}</span>
                {notif.unread && (
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }} />
                )}
              </div>
              <p style={{ margin: '0 0 4px 0', fontSize: '0.84rem', color: '#64748b' }}>
                {notif.message}
              </p>
              <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{notif.time}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Notification Preferences Settings Box */}
      <div style={{
        background: darkMode ? '#1e293b' : '#fff',
        borderRadius: '20px', padding: '24px',
        border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`
      }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 800, margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FiSettings size={18} /> Notification Channel Preferences
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
          {[
            { key: 'pushOrders', label: 'Push Alert for New Catalog Orders' },
            { key: 'pushCommissions', label: 'Push Alert for Custom Commissions' },
            { key: 'pushInventoryAlerts', label: 'Low Timber & Supplies Warnings' },
            { key: 'smsPayouts', label: 'SMS Updates for Bank Settlements' },
            { key: 'whatsappChat', label: 'WhatsApp Real-Time Client Messages' }
          ].map(pref => (
            <label key={pref.key} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.84rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={preferences[pref.key]}
                onChange={e => setPreferences({ ...preferences, [pref.key]: e.target.checked })}
                style={{ accentColor: '#8B4513', width: '16px', height: '16px' }}
              />
              <span>{pref.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
