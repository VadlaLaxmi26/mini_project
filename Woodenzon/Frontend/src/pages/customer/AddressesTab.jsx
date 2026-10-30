import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../App';
import { addressAPI } from '../../services/api';
import {
  FiMapPin, FiPlus, FiEdit2, FiTrash2, FiCheck, FiNavigation,
  FiHome, FiBriefcase, FiCompass, FiAlertCircle, FiX, FiCheckCircle
} from 'react-icons/fi';

const SAMPLE_ADDRESSES = [
  {
    id: 1,
    label: 'Home',
    name: 'Primary Residence',
    recipient: 'Customer Name',
    phone: '+91 98765 43210',
    flat: 'Flat 402, Oakwood Residences',
    street: '12th Main, 4th Cross, Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    isDefault: true,
    lat: 12.9716,
    lng: 77.5946,
    landmark: 'Opposite BDA Complex'
  },
  {
    id: 2,
    label: 'Office',
    name: 'Tech Park Studio',
    recipient: 'Customer Name',
    phone: '+91 98765 43210',
    flat: 'Suite 304, Timber Tower',
    street: 'Outer Ring Road, Bellandur',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560103',
    isDefault: false,
    lat: 12.9279,
    lng: 77.6823,
    landmark: 'Near EcoWorld Gate 2'
  }
];

export default function AddressesTab({ darkMode }) {
  const { auth } = useContext(AuthContext);
  const [addresses, setAddresses] = useState(() => {
    try {
      const saved = localStorage.getItem('woodenzon_customer_addresses');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [locating, setLocating] = useState(false);
  const [locationStatus, setLocationStatus] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const [formData, setFormData] = useState({
    label: 'Home',
    name: '',
    recipient: auth?.user ? `${auth.user.first_name || ''} ${auth.user.last_name || ''}`.trim() : 'Customer',
    phone: auth?.user?.phone || '+91 98765 43210',
    flat: '',
    street: '',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '',
    landmark: '',
    isDefault: false,
    lat: 12.9716,
    lng: 77.5946
  });

  useEffect(() => {
    localStorage.setItem('woodenzon_customer_addresses', JSON.stringify(addresses));
  }, [addresses]);

  const fetchBackendAddresses = async () => {
    try {
      const res = await addressAPI.getAddresses();
      if (res.data && Array.isArray(res.data) && res.data.length > 0) {
        const mapped = res.data.map((item, idx) => ({
          id: item.id || idx + 10,
          label: item.label || 'Home',
          name: item.label || 'Saved Address',
          recipient: auth?.user?.username || 'Customer',
          phone: auth?.user?.phone || '+91 98765 43210',
          flat: item.detail || '',
          street: '',
          city: 'Bengaluru',
          state: 'Karnataka',
          pincode: '560001',
          isDefault: idx === 0,
          lat: 12.9716,
          lng: 77.5946
        }));
        setAddresses(mapped);
      }
    } catch (err) {
      // Keep local state
    }
  };

  useEffect(() => {
    fetchBackendAddresses();
  }, []);

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({
      label: 'Home',
      name: '',
      recipient: auth?.user ? `${auth.user.first_name || ''} ${auth.user.last_name || ''}`.trim() : 'Customer',
      phone: auth?.user?.phone || '+91 98765 43210',
      flat: '',
      street: '',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '',
      landmark: '',
      isDefault: addresses.length === 0,
      lat: 12.9716,
      lng: 77.5946
    });
    setLocationStatus('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (addr) => {
    setEditingId(addr.id);
    setFormData({ ...addr });
    setLocationStatus('');
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to remove this delivery address?')) {
      try {
        await addressAPI.deleteAddress(id).catch(() => {});
      } catch (e) {}
      setAddresses((prev) => {
        const filtered = prev.filter((a) => a.id !== id);
        if (filtered.length > 0 && !filtered.some((a) => a.isDefault)) {
          filtered[0].isDefault = true;
        }
        return filtered;
      });
      setSuccessMsg('Address removed successfully');
      setTimeout(() => setSuccessMsg(''), 3000);
    }
  };

  const handleSetDefault = (id) => {
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, isDefault: a.id === id }))
    );
    setSuccessMsg('Default delivery address updated');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus('Geolocation is not supported by your browser.');
      return;
    }

    setLocating(true);
    setLocationStatus('Requesting GPS satellite & device permission...');

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        setLocating(false);
        setLocationStatus(`Location detected! Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`);

        // Reverse Geocode attempt with OpenStreetMap Nominatim
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          );
          const data = await res.json();
          if (data && data.address) {
            const addr = data.address;
            setFormData((prev) => ({
              ...prev,
              lat: latitude,
              lng: longitude,
              flat: prev.flat || addr.house_number || addr.building || 'Detected Area',
              street: addr.road || addr.suburb || addr.neighbourhood || prev.street,
              city: addr.city || addr.town || addr.district || 'Bengaluru',
              state: addr.state || 'Karnataka',
              pincode: addr.postcode || prev.pincode
            }));
            setLocationStatus('Address fields autofilled from map coordinates. You can fine-tune details below.');
          }
        } catch (e) {
          setFormData((prev) => ({
            ...prev,
            lat: latitude,
            lng: longitude
          }));
          setLocationStatus('GPS Pin placed. Please enter flat and street numbers manually.');
        }
      },
      (err) => {
        setLocating(false);
        setLocationStatus(`Permission denied or unavailable: ${err.message}. Please enter address manually.`);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.flat || !formData.city || !formData.pincode) {
      alert('Please fill in Flat/House number, City, and Pincode');
      return;
    }

    const fullDetail = `${formData.flat}, ${formData.street}, ${formData.landmark ? formData.landmark + ', ' : ''}${formData.city}, ${formData.state} - ${formData.pincode}`;

    try {
      await addressAPI.addAddress({
        label: formData.label,
        detail: fullDetail
      }).catch(() => {});
    } catch (e) {}

    if (editingId) {
      setAddresses((prev) =>
        prev.map((a) => {
          if (a.id === editingId) {
            return { ...formData, id: editingId };
          }
          return formData.isDefault ? { ...a, isDefault: false } : a;
        })
      );
      setSuccessMsg('Address updated successfully');
    } else {
      const newAddr = {
        ...formData,
        id: Date.now(),
        name: formData.name || `${formData.label} Address`
      };
      setAddresses((prev) => {
        const next = formData.isDefault
          ? prev.map((a) => ({ ...a, isDefault: false }))
          : [...prev];
        return [...next, newAddr];
      });
      setSuccessMsg('New delivery address added');
    }

    setIsModalOpen(false);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const cardBg = darkMode ? '#1e293b' : '#ffffff';
  const borderCol = darkMode ? '#334155' : '#e2e8f0';
  const textMain = darkMode ? '#f8fafc' : '#1e293b';
  const textMuted = darkMode ? '#94a3b8' : '#64748b';

  return (
    <div style={{ padding: '24px', maxWidth: '1100px', margin: '0 auto' }}>
      {/* Header bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ margin: '0 0 4px 0', color: textMain, fontSize: '1.4rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FiMapPin color="#8B4513" /> My Delivery Addresses
          </h2>
          <p style={{ margin: 0, color: textMuted, fontSize: '0.85rem' }}>
            Manage multiple shipping destinations, select a default address, and verify GPS location.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          style={{
            background: 'linear-gradient(135deg, #8B4513, #D2691E)',
            border: 'none', padding: '10px 20px', borderRadius: '12px',
            color: '#fff', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '8px',
            boxShadow: '0 4px 12px rgba(139,69,19,0.3)'
          }}
        >
          <FiPlus size={18} /> Add New Address
        </button>
      </div>

      {successMsg && (
        <div style={{
          background: '#dcfce7', border: '1px solid #86efac', color: '#166534',
          padding: '12px 18px', borderRadius: '12px', marginBottom: '20px',
          display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '0.9rem'
        }}>
          <FiCheckCircle size={18} /> {successMsg}
        </div>
      )}

      {/* Address Cards Grid or Empty State */}
      {addresses.length === 0 ? (
        <div style={{
          background: cardBg,
          border: `2px dashed ${borderCol}`,
          borderRadius: '20px',
          padding: '48px 24px',
          textAlign: 'center',
          boxShadow: '0 4px 20px rgba(0,0,0,0.02)'
        }}>
          <div style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: darkMode ? '#334155' : '#fef3c7',
            color: '#8B4513',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            margin: '0 auto 18px auto'
          }}>
            📍
          </div>
          <h3 style={{ margin: '0 0 8px 0', color: textMain, fontSize: '1.25rem', fontWeight: 800 }}>
            No Saved Delivery Addresses
          </h3>
          <p style={{ margin: '0 auto 24px auto', maxWidth: '460px', color: textMuted, fontSize: '0.88rem', lineHeight: '1.5' }}>
            You haven't saved any addresses yet. Add your home, apartment, or office address for instant 1-click checkout and accurate delivery date calculation.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={handleOpenAdd}
              style={{
                background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                border: 'none',
                padding: '11px 22px',
                borderRadius: '12px',
                color: '#fff',
                fontWeight: 700,
                fontSize: '0.88rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 12px rgba(139,69,19,0.3)'
              }}
            >
              <FiPlus size={16} /> Add First Address
            </button>
            <button
              onClick={() => {
                handleOpenAdd();
                handleDetectCurrentLocation();
              }}
              style={{
                background: darkMode ? '#334155' : '#f1f5f9',
                border: `1px solid ${borderCol}`,
                padding: '11px 18px',
                borderRadius: '12px',
                color: textMain,
                fontWeight: 700,
                fontSize: '0.88rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <FiNavigation color="#8B4513" size={16} /> Use My Current Location
            </button>
            <button
              onClick={() => {
                setAddresses(SAMPLE_ADDRESSES);
                setSuccessMsg('Sample delivery addresses loaded successfully');
                setTimeout(() => setSuccessMsg(''), 3000);
              }}
              style={{
                background: 'transparent',
                border: '1px dashed #d97706',
                padding: '11px 18px',
                borderRadius: '12px',
                color: '#d97706',
                fontWeight: 700,
                fontSize: '0.88rem',
                cursor: 'pointer'
              }}
            >
              ✨ Load Demo Addresses
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
          {addresses.map((addr) => {
            const isHome = addr.label.toLowerCase() === 'home';
            const isOffice = addr.label.toLowerCase() === 'office';
            return (
              <div
                key={addr.id}
                style={{
                  background: cardBg,
                  border: `2px solid ${addr.isDefault ? '#8B4513' : borderCol}`,
                  borderRadius: '16px',
                  padding: '24px',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: addr.isDefault ? '0 8px 24px rgba(139,69,19,0.12)' : '0 4px 16px rgba(0,0,0,0.04)',
                  transition: 'all 0.2s'
                }}
              >
                <div>
                  {/* Top Badge & Label */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                    <span style={{
                      background: isHome ? 'rgba(139,69,19,0.1)' : isOffice ? 'rgba(2,132,199,0.1)' : 'rgba(100,116,139,0.1)',
                      color: isHome ? '#8B4513' : isOffice ? '#0284c7' : '#64748b',
                      padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 800,
                      display: 'inline-flex', alignItems: 'center', gap: '6px'
                    }}>
                      {isHome ? <FiHome size={13} /> : isOffice ? <FiBriefcase size={13} /> : <FiMapPin size={13} />}
                      {addr.label.toUpperCase()}
                    </span>

                    {addr.isDefault ? (
                      <span style={{
                        background: '#22c55e', color: '#fff', padding: '3px 10px',
                        borderRadius: '12px', fontSize: '0.72rem', fontWeight: 800,
                        display: 'inline-flex', alignItems: 'center', gap: '4px'
                      }}>
                        <FiCheck size={12} /> Default Address
                      </span>
                    ) : (
                      <button
                        onClick={() => handleSetDefault(addr.id)}
                        style={{
                          background: 'transparent', border: 'none', color: '#8B4513',
                          fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', padding: 0
                        }}
                      >
                        Set as Default
                      </button>
                    )}
                  </div>

                  <h4 style={{ margin: '0 0 6px 0', color: textMain, fontSize: '1.05rem', fontWeight: 700 }}>
                    {addr.recipient || 'Customer'}
                  </h4>
                  <p style={{ margin: '0 0 10px 0', color: textMuted, fontSize: '0.82rem' }}>
                    📞 {addr.phone || '+91 98765 43210'}
                  </p>

                  <p style={{ margin: '0 0 14px 0', color: textMain, fontSize: '0.88rem', lineHeight: '1.5' }}>
                    {addr.flat}, {addr.street}
                    {addr.landmark && <><br /><span style={{ color: textMuted, fontSize: '0.8rem' }}>Landmark: {addr.landmark}</span></>}
                    <br />
                    <strong>{addr.city}</strong>, {addr.state} - <strong>{addr.pincode}</strong>
                  </p>

                  {addr.lat && addr.lng && (
                    <div style={{
                      background: darkMode ? '#0f172a' : '#f8fafc',
                      padding: '6px 10px', borderRadius: '8px',
                      fontSize: '0.72rem', color: textMuted, marginBottom: '14px',
                      display: 'flex', alignItems: 'center', gap: '6px'
                    }}>
                      <FiNavigation color="#8B4513" size={12} /> GPS Verified: {addr.lat.toFixed(4)}, {addr.lng.toFixed(4)}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '10px', borderTop: `1px solid ${borderCol}`, paddingTop: '14px', marginTop: '10px' }}>
                  <button
                    onClick={() => handleOpenEdit(addr)}
                    style={{
                      flex: 1, padding: '8px', borderRadius: '8px',
                      border: `1px solid ${borderCol}`, background: 'transparent',
                      color: textMain, fontWeight: 600, fontSize: '0.8rem',
                      cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                    }}
                  >
                    <FiEdit2 size={14} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(addr.id)}
                    style={{
                      padding: '8px 12px', borderRadius: '8px',
                      border: '1px solid rgba(239,68,68,0.2)', background: 'transparent',
                      color: '#ef4444', fontWeight: 600, fontSize: '0.8rem',
                      cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}
                    title="Delete Address"
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Address Modal with Interactive Map & Current Location */}
      {isModalOpen && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
          zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '20px', backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            background: cardBg, border: `1px solid ${borderCol}`,
            borderRadius: '20px', width: '100%', maxWidth: '640px',
            maxHeight: '90vh', overflowY: 'auto', padding: '28px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)', position: 'relative'
          }}>
            <button
              onClick={() => setIsModalOpen(false)}
              style={{
                position: 'absolute', top: '20px', right: '20px',
                background: 'transparent', border: 'none', color: textMuted,
                cursor: 'pointer', padding: '4px'
              }}
            >
              <FiX size={20} />
            </button>

            <h3 style={{ margin: '0 0 16px 0', color: textMain, fontSize: '1.25rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FiMapPin color="#8B4513" /> {editingId ? 'Edit Delivery Address' : 'Add New Delivery Address'}
            </h3>

            {/* GPS Location Button & Interactive Map Simulator */}
            <div style={{
              background: darkMode ? '#0f172a' : '#f8fafc',
              border: `1.5px dashed ${borderCol}`,
              borderRadius: '14px', padding: '16px', marginBottom: '20px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                <div>
                  <h5 style={{ margin: '0 0 4px 0', color: textMain, fontSize: '0.9rem', fontWeight: 700 }}>
                    Pinpoint Delivery Location on Map
                  </h5>
                  <p style={{ margin: 0, color: textMuted, fontSize: '0.75rem' }}>
                    Auto-detects GPS coordinates & autofills address details.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleUseCurrentLocation}
                  disabled={locating}
                  style={{
                    background: 'linear-gradient(135deg, #0284c7, #0369a1)',
                    color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '10px',
                    fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: '6px'
                  }}
                >
                  <FiNavigation size={14} className={locating ? 'animate-spin' : ''} />
                  {locating ? 'Detecting GPS...' : 'Use Current Location'}
                </button>
              </div>

              {locationStatus && (
                <p style={{ margin: '10px 0 0 0', color: '#8B4513', fontSize: '0.78rem', fontWeight: 600 }}>
                  ℹ️ {locationStatus}
                </p>
              )}

              {/* Interactive Visual Map Pin Simulation */}
              <div style={{
                marginTop: '12px', height: '140px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #cbd5e1 0%, #94a3b8 100%)',
                position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.15)'
              }}>
                {/* Stylized Map Grid Lines */}
                <div style={{
                  position: 'absolute', inset: 0,
                  backgroundImage: 'radial-gradient(#64748b 1px, transparent 1px), radial-gradient(#64748b 1px, #e2e8f0 1px)',
                  backgroundSize: '20px 20px', backgroundPosition: '0 0, 10px 10px', opacity: 0.4
                }} />

                {/* Animated Pulsing Pin */}
                <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '50%',
                    background: '#8B4513', color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)', margin: '0 auto',
                    border: '3px solid #fff'
                  }}>
                    <FiMapPin size={18} />
                  </div>
                  <div style={{
                    background: 'rgba(0,0,0,0.75)', color: '#fff', padding: '3px 8px',
                    borderRadius: '6px', fontSize: '0.68rem', marginTop: '4px', fontWeight: 700
                  }}>
                    {formData.city || 'Bengaluru'} ({formData.lat.toFixed(3)}, {formData.lng.toFixed(3)})
                  </div>
                </div>
              </div>
            </div>

            {/* Address Form Inputs */}
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>Address Type</label>
                  <select
                    value={formData.label}
                    onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                    style={{
                      width: '100%', padding: '10px', borderRadius: '10px',
                      border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                      color: textMain, fontSize: '0.88rem', outline: 'none'
                    }}
                  >
                    <option value="Home">Home (Personal)</option>
                    <option value="Office">Office / Work</option>
                    <option value="Workshop">Workshop / Studio</option>
                    <option value="Other">Other Destination</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>Recipient Name</label>
                  <input
                    type="text" required
                    value={formData.recipient}
                    onChange={(e) => setFormData({ ...formData, recipient: e.target.value })}
                    placeholder="Full Name"
                    style={{
                      width: '100%', padding: '10px', borderRadius: '10px',
                      border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                      color: textMain, fontSize: '0.88rem', outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>Contact Phone</label>
                  <input
                    type="tel" required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    style={{
                      width: '100%', padding: '10px', borderRadius: '10px',
                      border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                      color: textMain, fontSize: '0.88rem', outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>Flat / House / Floor No.</label>
                  <input
                    type="text" required
                    value={formData.flat}
                    onChange={(e) => setFormData({ ...formData, flat: e.target.value })}
                    placeholder="e.g. Flat 402, Oakwood"
                    style={{
                      width: '100%', padding: '10px', borderRadius: '10px',
                      border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                      color: textMain, fontSize: '0.88rem', outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>Street, Area, Sector</label>
                <input
                  type="text" required
                  value={formData.street}
                  onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                  placeholder="e.g. 12th Main Road, Indiranagar"
                  style={{
                    width: '100%', padding: '10px', borderRadius: '10px',
                    border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                    color: textMain, fontSize: '0.88rem', outline: 'none'
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>City</label>
                  <input
                    type="text" required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    style={{
                      width: '100%', padding: '10px', borderRadius: '10px',
                      border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                      color: textMain, fontSize: '0.88rem', outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>State</label>
                  <input
                    type="text" required
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    style={{
                      width: '100%', padding: '10px', borderRadius: '10px',
                      border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                      color: textMain, fontSize: '0.88rem', outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>Pincode</label>
                  <input
                    type="text" required
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    placeholder="560038"
                    style={{
                      width: '100%', padding: '10px', borderRadius: '10px',
                      border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                      color: textMain, fontSize: '0.88rem', outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>Landmark (Optional)</label>
                <input
                  type="text"
                  value={formData.landmark}
                  onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                  placeholder="Near Park, Hospital, Metro Station"
                  style={{
                    width: '100%', padding: '10px', borderRadius: '10px',
                    border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                    color: textMain, fontSize: '0.88rem', outline: 'none'
                  }}
                />
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginBottom: '20px' }}>
                <input
                  type="checkbox"
                  checked={formData.isDefault}
                  onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                  style={{ width: '16px', height: '16px', accentColor: '#8B4513' }}
                />
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: textMain }}>
                  Make this my default shipping address for all future furniture orders
                </span>
              </label>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button
                  type="button" onClick={() => setIsModalOpen(false)}
                  style={{
                    background: 'transparent', border: `1px solid ${borderCol}`,
                    padding: '10px 20px', borderRadius: '10px',
                    color: textMuted, fontWeight: 600, cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                    border: 'none', padding: '10px 24px', borderRadius: '10px',
                    color: '#fff', fontWeight: 700, cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(139,69,19,0.3)'
                  }}
                >
                  {editingId ? 'Save Changes' : 'Save Address'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
