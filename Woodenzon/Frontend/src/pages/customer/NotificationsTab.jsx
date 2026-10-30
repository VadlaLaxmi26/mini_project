import React, { useState, useEffect } from 'react';
import { authAPI } from '../../services/api';
import {
  FiBell, FiMail, FiPhone, FiCheck, FiSave, FiCheckCircle
} from 'react-icons/fi';

export default function NotificationsTab({ darkMode }) {
  const [preferences, setPreferences] = useState(() => {
    try {
      const saved = localStorage.getItem('woodenzon_customer_notification_prefs');
      return saved ? JSON.parse(saved) : {
        order_email: true,
        order_sms: true,
        order_push: true,
        carpenter_chat_alerts: true,
        promo_email: true,
        promo_sms: false,
        woodcraft_newsletter: true,
        seasonal_wood_sales: true,
        frequency: 'instant'
      };
    } catch {
      return {
        order_email: true,
        order_sms: true,
        order_push: true,
        carpenter_chat_alerts: true,
        promo_email: true,
        promo_sms: false,
        woodcraft_newsletter: true,
        seasonal_wood_sales: true,
        frequency: 'instant'
      };
    }
  });

  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const toggle = (key) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = async () => {
    setSaving(true);
    localStorage.setItem('woodenzon_customer_notification_prefs', JSON.stringify(preferences));
    try {
      await authAPI.updatePreferences(preferences).catch(() => {});
    } catch (e) {}
    setSaving(false);
    setSuccessMsg('Notification preferences updated successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const cardBg = darkMode ? '#1e293b' : '#ffffff';
  const borderCol = darkMode ? '#334155' : '#e2e8f0';
  const textMain = darkMode ? '#f8fafc' : '#1e293b';
  const textMuted = darkMode ? '#94a3b8' : '#64748b';

  return (
    <div style={{ padding: '24px', maxWidth: '900px', margin: '0 auto' }}>
      {/* Header bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ margin: '0 0 4px 0', color: textMain, fontSize: '1.4rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FiBell color="#8B4513" /> Notifications & Communication Preferences
          </h2>
          <p style={{ margin: 0, color: textMuted, fontSize: '0.85rem' }}>
            Choose how you wish to receive updates regarding orders, carpenter chats, and woodcraft sales.
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          style={{
            background: 'linear-gradient(135deg, #8B4513, #D2691E)',
            border: 'none', padding: '10px 24px', borderRadius: '12px',
            color: '#fff', fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '6px',
            boxShadow: '0 4px 12px rgba(139,69,19,0.3)'
          }}
        >
          <FiSave size={16} /> {saving ? 'Saving...' : 'Save Preferences'}
        </button>
      </div>

      {successMsg && (
        <div style={{
          background: '#dcfce7', border: '1px solid #86efac', color: '#166534',
          padding: '12px 18px', borderRadius: '12px', marginBottom: '20px',
          fontWeight: 600, fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '8px'
        }}>
          <FiCheckCircle size={16} /> {successMsg}
        </div>
      )}

      {/* Preferences Container */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Order Updates Section */}
        <div style={{
          background: cardBg, border: `1px solid ${borderCol}`,
          borderRadius: '16px', padding: '24px',
          boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
        }}>
          <h3 style={{ margin: '0 0 16px 0', color: textMain, fontSize: '1.05rem', fontWeight: 800 }}>
            📦 Order & Delivery Alerts
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { key: 'order_email', title: 'Email Notifications', desc: 'Receive order confirmation, payment receipts, and dispatch tracking links on email.' },
              { key: 'order_sms', title: 'SMS Text Messages', desc: 'Instant SMS when order is packed, shipped, or out for delivery with driver contact.' },
              { key: 'order_push', title: 'Browser & Mobile Push Notifications', desc: 'Real-time doorstep arrival alerts and delivery OTP notifications.' },
              { key: 'carpenter_chat_alerts', title: 'Artisan Carpenter Messages', desc: 'Instant alerts when your master craftsman sends custom blueprint updates.' }
            ].map((item) => (
              <div key={item.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
                <div>
                  <h4 style={{ margin: '0 0 3px 0', color: textMain, fontSize: '0.92rem', fontWeight: 700 }}>{item.title}</h4>
                  <p style={{ margin: 0, color: textMuted, fontSize: '0.78rem' }}>{item.desc}</p>
                </div>
                <button
                  type="button" onClick={() => toggle(item.key)}
                  style={{
                    width: '46px', height: '24px', borderRadius: '12px',
                    background: preferences[item.key] ? '#8B4513' : (darkMode ? '#334155' : '#cbd5e1'),
                    border: 'none', position: 'relative', cursor: 'pointer', transition: 'background 0.2s', flexShrink: 0
                  }}
                >
                  <div style={{
                    position: 'absolute', top: '3px',
                    left: preferences[item.key] ? '25px' : '3px',
                    width: '18px', height: '18px', borderRadius: '50%', background: '#fff',
                    transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.3)'
                  }} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Promotional & Marketing Section */}
        <div style={{
          background: cardBg, border: `1px solid ${borderCol}`,
          borderRadius: '16px', padding: '24px',
          boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
        }}>
          <h3 style={{ margin: '0 0 16px 0', color: textMain, fontSize: '1.05rem', fontWeight: 800 }}>
            🏷️ Offers, Hardwood Stock Drops & Newsletter
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { key: 'promo_email', title: 'Promotional Discounts & Flash Sales', desc: 'Receive member-only 20% to 40% hardwood sale discounts.' },
              { key: 'seasonal_wood_sales', title: 'Burma Teak & Live Edge Timber Drops', desc: 'Get alerted when rare single-slab timber logs arrive at our artisan mills.' },
              { key: 'woodcraft_newsletter', title: 'Woodworking Journal & Care Guides', desc: 'Monthly beeswax polishing, seasonal humidity protection, and design tips.' },
              { key: 'promo_sms', title: 'Promotional SMS Marketing', desc: 'Receive festive sale discount codes via SMS text.' }
            ].map((item) => (
              <div key={item.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
                <div>
                  <h4 style={{ margin: '0 0 3px 0', color: textMain, fontSize: '0.92rem', fontWeight: 700 }}>{item.title}</h4>
                  <p style={{ margin: 0, color: textMuted, fontSize: '0.78rem' }}>{item.desc}</p>
                </div>
                <button
                  type="button" onClick={() => toggle(item.key)}
                  style={{
                    width: '46px', height: '24px', borderRadius: '12px',
                    background: preferences[item.key] ? '#8B4513' : (darkMode ? '#334155' : '#cbd5e1'),
                    border: 'none', position: 'relative', cursor: 'pointer', transition: 'background 0.2s', flexShrink: 0
                  }}
                >
                  <div style={{
                    position: 'absolute', top: '3px',
                    left: preferences[item.key] ? '25px' : '3px',
                    width: '18px', height: '18px', borderRadius: '50%', background: '#fff',
                    transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.3)'
                  }} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
