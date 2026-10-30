import React, { useState, useEffect } from 'react';
import { getArtisanStore, saveArtisanStore } from '../../data/artisanPortalData';
import {
  FiSettings, FiUser, FiHome, FiLock, FiShield, FiAlertTriangle,
  FiSave, FiCheckCircle, FiTrash2, FiSmartphone, FiKey
} from 'react-icons/fi';

export default function Settings({ darkMode }) {
  const [store, setStore] = useState(getArtisanStore());
  const [profile, setProfile] = useState(store.profile);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  useEffect(() => {
    setProfile(store.profile);
  }, [store.profile]);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    const updatedStore = {
      ...store,
      profile: profile
    };
    saveArtisanStore(updatedStore);
    setStore(updatedStore);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1200px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          ⚙️ Master Artisan Account & Security Settings
        </h2>
        <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
          Configure workshop operational parameters, geo-service radius, two-factor authentication, and account access
        </p>
      </div>

      {saveSuccess && (
        <div style={{
          background: '#dcfce7', border: '1px solid #86efac', color: '#166534',
          padding: '14px 20px', borderRadius: '12px', marginBottom: '24px',
          fontWeight: 700, fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '8px'
        }}>
          <FiCheckCircle size={18} /> Settings successfully updated across the Woodenzon platform!
        </div>
      )}

      {/* Main Settings Form */}
      <form onSubmit={handleSaveSettings} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Section 1: Business & Workshop Profile */}
        <div style={{
          background: darkMode ? '#1e293b' : '#fff',
          borderRadius: '20px', padding: '28px',
          border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`
        }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, margin: '0 0 16px 0', borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, paddingBottom: '8px' }}>
            🏪 Workshop & Operational Setup
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Business / Studio Name</label>
              <input
                type="text"
                value={profile.businessName}
                onChange={e => setProfile({ ...profile, businessName: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Master Craftsman Full Name</label>
              <input
                type="text"
                value={profile.ownerName}
                onChange={e => setProfile({ ...profile, ownerName: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Service Radius (Kilometers)</label>
              <input
                type="number"
                value={profile.serviceRadiusKm}
                onChange={e => setProfile({ ...profile, serviceRadiusKm: parseInt(e.target.value) || 0 })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Physical Workshop Address</label>
            <input
              type="text"
              value={profile.workshopLocation}
              onChange={e => setProfile({ ...profile, workshopLocation: e.target.value })}
              style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Working Hours</label>
              <input
                type="text"
                value={profile.workingHours}
                onChange={e => setProfile({ ...profile, workingHours: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Contact Phone / WhatsApp</label>
              <input
                type="text"
                value={profile.phone}
                onChange={e => setProfile({ ...profile, phone: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
              />
            </div>
          </div>
        </div>

        {/* Section 2: Security & 2FA */}
        <div style={{
          background: darkMode ? '#1e293b' : '#fff',
          borderRadius: '20px', padding: '28px',
          border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`
        }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, margin: '0 0 16px 0', borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, paddingBottom: '8px' }}>
            🔒 Security & Two-Factor Authentication
          </h3>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div>
              <strong style={{ fontSize: '0.92rem' }}>Two-Factor Authentication (2FA via SMS & Authenticator)</strong>
              <p style={{ margin: '2px 0 0 0', fontSize: '0.78rem', color: '#64748b' }}>Protect your Woodenzon merchant earnings with biometric and OTP sign-in.</p>
            </div>
            <button
              type="button"
              onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
              style={{
                padding: '8px 16px', borderRadius: '10px', border: 'none',
                background: twoFactorEnabled ? '#dcfce7' : '#fee2e2',
                color: twoFactorEnabled ? '#166534' : '#991b1b',
                fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer'
              }}
            >
              {twoFactorEnabled ? '● 2FA Enabled' : '○ Disabled'}
            </button>
          </div>

          <div style={{ fontSize: '0.82rem', color: '#64748b' }}>
            Active Sessions: <strong>Windows 11 • Chrome 124 (Hyderabad, Current Device)</strong>
          </div>
        </div>

        {/* Save Button */}
        <div>
          <button
            type="submit"
            style={{
              padding: '12px 28px', background: '#8B4513', color: '#fff',
              border: 'none', borderRadius: '12px', fontWeight: 700, fontSize: '0.9rem',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
              boxShadow: '0 4px 14px rgba(139, 69, 19, 0.3)'
            }}
          >
            <FiSave size={16} /> Save Settings
          </button>
        </div>

        {/* Section 3: Danger Zone */}
        <div style={{
          background: darkMode ? '#1e293b' : '#fff5f5',
          borderRadius: '20px', padding: '24px',
          border: '1.5px solid #fca5a5'
        }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, margin: '0 0 8px 0', color: '#dc2626', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <FiAlertTriangle size={18} /> Danger Zone: Deactivate or Delete Account
          </h3>
          <p style={{ fontSize: '0.82rem', color: '#7f1d1d', margin: '0 0 14px 0' }}>
            Deactivating your artisan partner account will unpublish all catalog furniture, cancel pending service listings, and halt instant payout settlements.
          </p>

          <button
            type="button"
            onClick={() => setShowDeactivateModal(true)}
            style={{
              padding: '8px 16px', background: '#dc2626', color: '#fff',
              border: 'none', borderRadius: '10px', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer'
            }}
          >
            Deactivate Artisan Partner Account
          </button>
        </div>
      </form>

      {/* Deactivate Confirmation Modal */}
      {showDeactivateModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)',
          backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000, padding: '20px'
        }}>
          <div style={{
            background: darkMode ? '#1e293b' : '#fff',
            borderRadius: '24px', padding: '32px', maxWidth: '440px', width: '100%',
            textAlign: 'center', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`
          }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 8px 0', color: '#dc2626' }}>
              Confirm Account Deactivation?
            </h3>
            <p style={{ fontSize: '0.84rem', color: '#64748b', margin: '0 0 20px 0' }}>
              This will pause all active customer transactions. Are you sure you wish to proceed?
            </p>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => setShowDeactivateModal(false)}
                style={{ flex: 1, padding: '11px', borderRadius: '10px', background: '#cbd5e1', border: 'none', fontWeight: 700, cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowDeactivateModal(false);
                  alert('Account deactivated. You may re-login anytime to restore your catalog.');
                }}
                style={{ flex: 1, padding: '11px', borderRadius: '10px', background: '#dc2626', color: '#fff', border: 'none', fontWeight: 700, cursor: 'pointer' }}
              >
                Yes, Deactivate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
