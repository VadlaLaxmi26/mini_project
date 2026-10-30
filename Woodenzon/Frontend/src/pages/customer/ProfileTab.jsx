import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../App';
import { authAPI } from '../../services/api';
import {
  FiUser, FiMail, FiPhone, FiMapPin, FiEdit3, FiSave, FiCheckCircle,
  FiAlertCircle, FiCamera, FiShield, FiAward, FiCalendar
} from 'react-icons/fi';

export default function ProfileTab({ darkMode, setActiveMenu }) {
  const { auth, login } = useContext(AuthContext);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    bio: 'Solid hardwood & custom carpentry enthusiast.',
    preferredWood: 'Burma Teak Wood',
    profileImage: null
  });

  const [avatarPreview, setAvatarPreview] = useState('');

  useEffect(() => {
    if (auth?.user) {
      setFormData({
        firstName: auth.user.first_name || '',
        lastName: auth.user.last_name || '',
        email: auth.user.email || '',
        phone: auth.user.phone || '',
        address: auth.user.address || '',
        bio: auth.user.bio || 'Solid hardwood & custom carpentry enthusiast.',
        preferredWood: auth.user.preferred_wood || 'Burma Teak Wood',
        profileImage: auth.user.profile_image || null
      });
      if (auth.user.profile_image) {
        setAvatarPreview(auth.user.profile_image);
      }
    }
  }, [auth]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
      setFormData({ ...formData, profileImage: file });
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const payload = {
        first_name: formData.firstName,
        last_name: formData.lastName,
        phone: formData.phone,
        address: formData.address,
      };

      const res = await authAPI.updateProfile(payload);
      const updatedUser = { ...auth.user, ...res.data?.user || res.data, ...payload };
      if (avatarPreview) {
        updatedUser.profile_image = avatarPreview;
      }

      // Update in auth context & local storage
      const token = localStorage.getItem('token') || auth.token;
      login(updatedUser, token);

      setSuccessMsg('Profile information updated successfully!');
      setEditing(false);
    } catch (err) {
      console.warn('API update fallback to local state', err);
      const updatedUser = {
        ...auth.user,
        first_name: formData.firstName,
        last_name: formData.lastName,
        phone: formData.phone,
        address: formData.address,
        profile_image: avatarPreview || auth.user?.profile_image
      };
      const token = localStorage.getItem('token') || 'demo-token';
      login(updatedUser, token);
      setSuccessMsg('Profile updated and saved to your device session!');
      setEditing(false);
    } finally {
      setLoading(false);
      setTimeout(() => setSuccessMsg(''), 4000);
    }
  };

  const fullName = `${formData.firstName} ${formData.lastName}`.trim() || auth?.user?.username || 'Customer';
  const initials = `${formData.firstName?.[0] || auth?.user?.username?.[0] || 'C'}${formData.lastName?.[0] || 'U'}`.toUpperCase();

  const cardBg = darkMode ? '#1e293b' : '#ffffff';
  const borderCol = darkMode ? '#334155' : '#e2e8f0';
  const textMain = darkMode ? '#f8fafc' : '#1e293b';
  const textMuted = darkMode ? '#94a3b8' : '#64748b';

  return (
    <div style={{ padding: '24px', maxWidth: '1100px', margin: '0 auto' }}>
      {/* Header Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #8B4513 0%, #5c2d0c 50%, #2e1706 100%)',
        borderRadius: '20px',
        padding: '32px',
        color: '#ffffff',
        marginBottom: '24px',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 10px 30px rgba(139,69,19,0.2)'
      }}>
        <div style={{
          position: 'absolute', right: '-20px', bottom: '-40px',
          fontSize: '180px', opacity: 0.08, pointerEvents: 'none', userSelect: 'none'
        }}>🪵</div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative' }}>
              <div style={{
                width: '90px', height: '90px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #d97706, #b45309)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontWeight: 800, fontSize: '2rem',
                border: '4px solid rgba(255,255,255,0.3)',
                boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                overflow: 'hidden'
              }}>
                {avatarPreview ? (
                  <img src={avatarPreview} alt={fullName} onError={() => setAvatarPreview('')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : initials}
              </div>
              <label style={{
                position: 'absolute', bottom: 0, right: 0,
                background: '#ffffff', color: '#8B4513',
                width: '30px', height: '30px', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
              }} title="Change Photo">
                <FiCamera size={15} />
                <input type="file" accept="image/*" onChange={handleAvatarChange} style={{ display: 'none' }} />
              </label>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <h1 style={{ margin: 0, fontSize: '1.6rem', fontWeight: 800 }}>{fullName}</h1>
                <span style={{
                  background: 'rgba(255,255,255,0.2)', padding: '4px 10px',
                  borderRadius: '20px', fontSize: '0.75rem', fontWeight: 700,
                  display: 'inline-flex', alignItems: 'center', gap: '4px'
                }}>
                  <FiShield size={12} /> Verified Member
                </span>
              </div>
              <p style={{ margin: '6px 0 0', opacity: 0.9, fontSize: '0.9rem' }}>
                {formData.email || 'customer@woodenzon.com'} • Member since April 2026
              </p>
              <div style={{ display: 'flex', gap: '12px', marginTop: '12px', flexWrap: 'wrap' }}>
                <span style={{ background: '#f59e0b', color: '#78350f', padding: '3px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 800 }}>
                  👑 Woodenzon Artisan VIP Gold
                </span>
                <span style={{ background: 'rgba(255,255,255,0.15)', padding: '3px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600 }}>
                  🪵 Fav Wood: {formData.preferredWood}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setEditing(!editing)}
            style={{
              background: editing ? '#ffffff' : 'rgba(255,255,255,0.2)',
              color: editing ? '#8B4513' : '#ffffff',
              border: '1px solid rgba(255,255,255,0.4)',
              padding: '10px 20px', borderRadius: '12px',
              fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '8px',
              transition: 'all 0.2s', backdropFilter: 'blur(10px)'
            }}
          >
            <FiEdit3 size={16} /> {editing ? 'Cancel Editing' : 'Edit Personal Info'}
          </button>
        </div>
      </div>

      {/* Notifications / Alerts */}
      {successMsg && (
        <div style={{
          background: '#dcfce7', border: '1px solid #86efac', color: '#166534',
          padding: '14px 20px', borderRadius: '12px', marginBottom: '20px',
          display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 600
        }}>
          <FiCheckCircle size={18} /> {successMsg}
        </div>
      )}

      {errorMsg && (
        <div style={{
          background: '#fee2e2', border: '1px solid #fca5a5', color: '#991b1b',
          padding: '14px 20px', borderRadius: '12px', marginBottom: '20px',
          display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 600
        }}>
          <FiAlertCircle size={18} /> {errorMsg}
        </div>
      )}

      {/* Main Profile Details / Edit Form */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
        {/* Profile Information Box */}
        <div style={{
          background: cardBg, border: `1px solid ${borderCol}`,
          borderRadius: '16px', padding: '28px',
          boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h3 style={{ margin: 0, color: textMain, fontSize: '1.15rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FiUser color="#8B4513" /> Personal Information
            </h3>
            {!editing && (
              <button
                onClick={() => setEditing(true)}
                style={{
                  background: 'transparent', border: 'none', color: '#8B4513',
                  fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px'
                }}
              >
                <FiEdit3 size={14} /> Edit
              </button>
            )}
          </div>

          <form onSubmit={handleSave}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: textMuted, marginBottom: '6px' }}>First Name</label>
                {editing ? (
                  <input
                    type="text" name="firstName" value={formData.firstName} onChange={handleChange} required
                    style={{
                      width: '100%', padding: '10px 14px', borderRadius: '10px',
                      border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                      color: textMain, fontSize: '0.9rem', outline: 'none'
                    }}
                  />
                ) : (
                  <p style={{ margin: 0, color: textMain, fontWeight: 600, fontSize: '0.95rem' }}>{formData.firstName || 'Not provided'}</p>
                )}
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: textMuted, marginBottom: '6px' }}>Last Name</label>
                {editing ? (
                  <input
                    type="text" name="lastName" value={formData.lastName} onChange={handleChange} required
                    style={{
                      width: '100%', padding: '10px 14px', borderRadius: '10px',
                      border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                      color: textMain, fontSize: '0.9rem', outline: 'none'
                    }}
                  />
                ) : (
                  <p style={{ margin: 0, color: textMain, fontWeight: 600, fontSize: '0.95rem' }}>{formData.lastName || 'Not provided'}</p>
                )}
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: textMuted, marginBottom: '6px' }}>Email Address</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <p style={{ margin: 0, color: textMain, fontWeight: 600, fontSize: '0.95rem' }}>{formData.email}</p>
                <span style={{ color: '#16a34a', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '2px' }}>
                  <FiCheckCircle size={12} /> Verified
                </span>
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: textMuted, marginBottom: '6px' }}>Phone Number</label>
              {editing ? (
                <input
                  type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210"
                  style={{
                    width: '100%', padding: '10px 14px', borderRadius: '10px',
                    border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                    color: textMain, fontSize: '0.9rem', outline: 'none'
                  }}
                />
              ) : (
                <p style={{ margin: 0, color: textMain, fontWeight: 600, fontSize: '0.95rem' }}>{formData.phone || '+91 98765 43210'}</p>
              )}
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: textMuted, marginBottom: '6px' }}>Primary Residence Address</label>
              {editing ? (
                <textarea
                  name="address" value={formData.address} onChange={handleChange} rows={3}
                  placeholder="Street, Landmark, City, Pincode"
                  style={{
                    width: '100%', padding: '10px 14px', borderRadius: '10px',
                    border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                    color: textMain, fontSize: '0.9rem', outline: 'none', resize: 'vertical'
                  }}
                />
              ) : (
                <p style={{ margin: 0, color: textMain, fontWeight: 500, fontSize: '0.9rem', lineHeight: '1.5' }}>
                  {formData.address || 'Flat 402, Oakwood Residences, Indiranagar, Bengaluru, 560038'}
                </p>
              )}
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: textMuted, marginBottom: '6px' }}>Favorite Wood Preference</label>
              {editing ? (
                <select
                  name="preferredWood" value={formData.preferredWood} onChange={handleChange}
                  style={{
                    width: '100%', padding: '10px 14px', borderRadius: '10px',
                    border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                    color: textMain, fontSize: '0.9rem', outline: 'none'
                  }}
                >
                  <option value="Burma Teak Wood">Burma Teak Wood (Golden, Water-Resistant)</option>
                  <option value="Indian Sheesham Wood">Indian Sheesham Wood (Dark Dramatic Grains)</option>
                  <option value="American Walnut">American Black Walnut (Silky Chocolate Satin)</option>
                  <option value="European White Oak">European White Oak (Japandi Minimalist)</option>
                  <option value="African Mahogany">African Mahogany (Red-Amber Royal)</option>
                </select>
              ) : (
                <p style={{ margin: 0, color: '#8B4513', fontWeight: 700, fontSize: '0.95rem' }}>🪵 {formData.preferredWood}</p>
              )}
            </div>

            {editing && (
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button
                  type="button" onClick={() => setEditing(false)}
                  style={{
                    background: 'transparent', border: `1px solid ${borderCol}`,
                    padding: '10px 20px', borderRadius: '10px',
                    color: textMuted, fontWeight: 600, cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit" disabled={loading}
                  style={{
                    background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                    border: 'none', padding: '10px 24px', borderRadius: '10px',
                    color: '#fff', fontWeight: 700, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: '6px',
                    boxShadow: '0 4px 12px rgba(139,69,19,0.3)'
                  }}
                >
                  <FiSave size={16} /> {loading ? 'Saving...' : 'Save Profile'}
                </button>
              </div>
            )}
          </form>
        </div>

        {/* Account Highlights & Quick Links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* VIP Perks Card */}
          <div style={{
            background: darkMode ? '#1e293b' : '#fffbeb',
            border: `1px solid ${darkMode ? '#334155' : '#fef3c7'}`,
            borderRadius: '16px', padding: '24px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <FiAward color="#d97706" size={24} />
              <h4 style={{ margin: 0, color: darkMode ? '#fef3c7' : '#92400e', fontSize: '1.05rem', fontWeight: 700 }}>
                Artisan Membership Benefits
              </h4>
            </div>
            <ul style={{ margin: 0, paddingLeft: '20px', color: darkMode ? '#cbd5e1' : '#78350f', fontSize: '0.85rem', lineHeight: '1.8' }}>
              <li>Free white-glove delivery on all solid hardwood furniture</li>
              <li>15% flat discount on Burma Teak & Sheesham collections</li>
              <li>Complimentary annual beeswax wood conditioning kit</li>
              <li>Priority 24/7 master carpenter video consultation</li>
            </ul>
            <button
              onClick={() => setActiveMenu && setActiveMenu('subscriptions')}
              style={{
                marginTop: '16px', background: '#d97706', color: '#fff',
                border: 'none', padding: '8px 16px', borderRadius: '8px',
                fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer'
              }}
            >
              Manage Membership →
            </button>
          </div>

          {/* Quick Shortcuts */}
          <div style={{
            background: cardBg, border: `1px solid ${borderCol}`,
            borderRadius: '16px', padding: '24px'
          }}>
            <h4 style={{ margin: '0 0 16px 0', color: textMain, fontSize: '1.05rem', fontWeight: 700 }}>
              Account Quick Actions
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <button
                onClick={() => setActiveMenu && setActiveMenu('addresses')}
                style={{
                  background: darkMode ? '#0f172a' : '#f8fafc',
                  border: `1px solid ${borderCol}`, borderRadius: '10px',
                  padding: '12px', textAlign: 'left', cursor: 'pointer', color: textMain,
                  fontWeight: 600, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                📍 My Addresses
              </button>
              <button
                onClick={() => setActiveMenu && setActiveMenu('payments')}
                style={{
                  background: darkMode ? '#0f172a' : '#f8fafc',
                  border: `1px solid ${borderCol}`, borderRadius: '10px',
                  padding: '12px', textAlign: 'left', cursor: 'pointer', color: textMain,
                  fontWeight: 600, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                💳 Payment Cards
              </button>
              <button
                onClick={() => setActiveMenu && setActiveMenu('orders')}
                style={{
                  background: darkMode ? '#0f172a' : '#f8fafc',
                  border: `1px solid ${borderCol}`, borderRadius: '10px',
                  padding: '12px', textAlign: 'left', cursor: 'pointer', color: textMain,
                  fontWeight: 600, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                📦 My Orders
              </button>
              <button
                onClick={() => setActiveMenu && setActiveMenu('tracking')}
                style={{
                  background: darkMode ? '#0f172a' : '#f8fafc',
                  border: `1px solid ${borderCol}`, borderRadius: '10px',
                  padding: '12px', textAlign: 'left', cursor: 'pointer', color: textMain,
                  fontWeight: 600, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                🚚 Live Tracking
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
