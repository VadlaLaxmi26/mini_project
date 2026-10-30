import React, { useState, useEffect } from 'react';
import { getArtisanStore, saveArtisanStore } from '../../data/artisanPortalData';
import {
  FiEye, FiEdit3, FiSave, FiPlus, FiTrash2, FiMapPin, FiPhone,
  FiMail, FiClock, FiAward, FiTool, FiCheckCircle, FiStar, FiImage,
  FiLayers, FiHelpCircle, FiShoppingBag, FiCalendar, FiShare2, FiExternalLink
} from 'react-icons/fi';

export default function ArtisanStorefrontPreview({ darkMode }) {
  const [store, setStore] = useState(getArtisanStore());
  const [activeTab, setActiveTab] = useState('preview'); // 'preview' | 'editor'
  const [storefrontSubTab, setStorefrontSubTab] = useState('about'); // 'about' | 'products' | 'services' | 'custom' | 'portfolio' | 'workshop' | 'reviews' | 'faqs' | 'contact'
  const [profileForm, setProfileForm] = useState(store.profile);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    setProfileForm(store.profile);
  }, [store.profile]);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const updatedStore = {
      ...store,
      profile: profileForm
    };
    saveArtisanStore(updatedStore);
    setStore(updatedStore);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const products = store.products || [];
  const services = store.services || [];
  const reviews = store.reviews || [];

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1440px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Header & Mode Switcher */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: '16px', marginBottom: '24px'
      }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            🏪 Artisan Public Storefront & Profile Manager
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Preview and customize how millions of Woodenzon customers experience your craftsmanship brand
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Preview vs Editor Toggle */}
          <div style={{
            background: darkMode ? '#1e293b' : '#e2e8f0',
            padding: '4px', borderRadius: '12px', display: 'flex', gap: '4px'
          }}>
            <button
              onClick={() => setActiveTab('preview')}
              style={{
                padding: '8px 16px', borderRadius: '10px', border: 'none',
                background: activeTab === 'preview' ? '#8B4513' : 'transparent',
                color: activeTab === 'preview' ? '#fff' : (darkMode ? '#94a3b8' : '#475569'),
                fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '6px'
              }}
            >
              <FiEye size={15} /> Customer Live Preview
            </button>
            <button
              onClick={() => setActiveTab('editor')}
              style={{
                padding: '8px 16px', borderRadius: '10px', border: 'none',
                background: activeTab === 'editor' ? '#8B4513' : 'transparent',
                color: activeTab === 'editor' ? '#fff' : (darkMode ? '#94a3b8' : '#475569'),
                fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '6px'
              }}
            >
              <FiEdit3 size={15} /> Edit Profile & Storefront
            </button>
          </div>

          <a
            href={`/artisan/${profileForm.id}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '9px 16px', borderRadius: '12px',
              background: 'linear-gradient(135deg, #d97706, #b45309)',
              color: '#fff', textDecoration: 'none', fontWeight: 700, fontSize: '0.82rem',
              display: 'flex', alignItems: 'center', gap: '6px', boxShadow: '0 4px 12px rgba(217, 119, 6, 0.3)'
            }}
          >
            <FiExternalLink size={15} /> Open Public URL
          </a>
        </div>
      </div>

      {saveSuccess && (
        <div style={{
          background: '#dcfce7', border: '1px solid #86efac', color: '#166534',
          padding: '12px 18px', borderRadius: '12px', marginBottom: '20px',
          fontWeight: 600, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px'
        }}>
          <FiCheckCircle size={18} /> Profile & Storefront details successfully updated and published!
        </div>
      )}

      {/* Mode 1: Editor Form */}
      {activeTab === 'editor' ? (
        <form onSubmit={handleSaveProfile} style={{
          background: darkMode ? '#1e293b' : '#fff',
          borderRadius: '20px', padding: '28px',
          border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
        }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: '0 0 20px 0', borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, paddingBottom: '12px' }}>
            🛠️ Workshop & Artisan Brand Configuration
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginBottom: '24px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Business / Studio Name</label>
              <input
                type="text"
                value={profileForm.businessName}
                onChange={e => setProfileForm({ ...profileForm, businessName: e.target.value })}
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.88rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Master Craftsman Name</label>
              <input
                type="text"
                value={profileForm.ownerName}
                onChange={e => setProfileForm({ ...profileForm, ownerName: e.target.value })}
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.88rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Years of Experience</label>
              <input
                type="number"
                value={profileForm.experienceYears}
                onChange={e => setProfileForm({ ...profileForm, experienceYears: parseInt(e.target.value) || 0 })}
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.88rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Service Radius (in Kilometers)</label>
              <input
                type="number"
                value={profileForm.serviceRadiusKm}
                onChange={e => setProfileForm({ ...profileForm, serviceRadiusKm: parseInt(e.target.value) || 0 })}
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.88rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Avatar / Profile Photo URL</label>
              <input
                type="text"
                value={profileForm.avatar}
                onChange={e => setProfileForm({ ...profileForm, avatar: e.target.value })}
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.88rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Cover Banner Image URL</label>
              <input
                type="text"
                value={profileForm.coverImage}
                onChange={e => setProfileForm({ ...profileForm, coverImage: e.target.value })}
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.88rem'
                }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Professional Artisan Biography & Heritage Story</label>
            <textarea
              rows={4}
              value={profileForm.bio}
              onChange={e => setProfileForm({ ...profileForm, bio: e.target.value })}
              style={{
                width: '100%', padding: '12px 14px', borderRadius: '10px',
                border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.88rem',
                lineHeight: '1.5'
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Physical Workshop Address</label>
            <input
              type="text"
              value={profileForm.workshopLocation}
              onChange={e => setProfileForm({ ...profileForm, workshopLocation: e.target.value })}
              style={{
                width: '100%', padding: '10px 14px', borderRadius: '10px',
                border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.88rem'
              }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Working Hours</label>
              <input
                type="text"
                value={profileForm.workingHours}
                onChange={e => setProfileForm({ ...profileForm, workingHours: e.target.value })}
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.88rem'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Direct Phone / WhatsApp Contact</label>
              <input
                type="text"
                value={profileForm.phone}
                onChange={e => setProfileForm({ ...profileForm, phone: e.target.value })}
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                  background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.88rem'
                }}
              />
            </div>
          </div>

          <button
            type="submit"
            style={{
              background: '#8B4513', color: '#fff', border: 'none',
              padding: '12px 28px', borderRadius: '12px', fontWeight: 700, fontSize: '0.9rem',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
              boxShadow: '0 4px 14px rgba(139, 69, 19, 0.3)'
            }}
          >
            <FiSave size={16} /> Save Changes & Publish Storefront
          </button>
        </form>
      ) : (
        /* Mode 2: Live Interactive Customer Preview */
        <div style={{
          background: darkMode ? '#0f172a' : '#f8fafc',
          borderRadius: '24px', overflow: 'hidden',
          border: `2px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          boxShadow: '0 12px 40px rgba(0,0,0,0.1)'
        }}>
          {/* Preview Bar Banner */}
          <div style={{
            background: '#1e293b', color: '#cbd5e1', padding: '8px 20px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            fontSize: '0.78rem', fontWeight: 600, borderBottom: '1px solid #334155'
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e' }} />
              LIVE CUSTOMER STOREFRONT SIMULATOR — Woodenzon Certified Partner Platform
            </span>
            <span>Customer View Port: Desktop & Mobile Responsive</span>
          </div>

          {/* Storefront Hero Section */}
          <div style={{ position: 'relative' }}>
            <div style={{
              height: '260px', width: '100%',
              backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.75)), url(${profileForm.coverImage})`,
              backgroundSize: 'cover', backgroundPosition: 'center',
              display: 'flex', alignItems: 'flex-end', padding: '28px 36px', color: '#fff'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap', width: '100%' }}>
                <img
                  src={profileForm.avatar}
                  alt={profileForm.ownerName}
                  style={{
                    width: '110px', height: '110px', borderRadius: '24px',
                    border: '4px solid #fff', objectFit: 'cover',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                    background: '#1e293b'
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '6px' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: 800, margin: 0, letterSpacing: '-0.5px' }}>
                      {profileForm.businessName}
                    </h1>
                    <span style={{
                      background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                      color: '#fff', padding: '4px 14px', borderRadius: '20px',
                      fontSize: '0.8rem', fontWeight: 700
                    }}>
                      👑 {profileForm.guildLevel}
                    </span>
                    <span style={{
                      background: '#166534', color: '#dcfce7',
                      padding: '4px 12px', borderRadius: '20px', fontSize: '0.76rem', fontWeight: 700
                    }}>
                      🛡️ Verified Master Artisan
                    </span>
                  </div>

                  <p style={{ margin: '0 0 10px 0', fontSize: '0.92rem', opacity: 0.95, color: '#fed7aa' }}>
                    By <strong>{profileForm.ownerName}</strong> • {profileForm.experienceYears} Years Solid Wood Mastery • 📍 {profileForm.serviceLocations.slice(0, 3).join(', ')}
                  </p>

                  <div style={{ display: 'flex', gap: '20px', fontSize: '0.85rem', flexWrap: 'wrap' }}>
                    <span>⭐ <strong>{profileForm.customerRating}</strong> / 5.0 ({profileForm.totalReviews} Customer Reviews)</span>
                    <span>📦 <strong>{profileForm.totalProductsSold}</strong> Orders Fulfilled</span>
                    <span>🔨 <strong>{profileForm.totalCompletedProjects}</strong> Bespoke Projects</span>
                  </div>
                </div>

                {/* Customer Action Call-To-Actions */}
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button style={{
                    background: '#8B4513', color: '#fff', border: 'none',
                    padding: '12px 20px', borderRadius: '12px', fontWeight: 700, fontSize: '0.85rem',
                    cursor: 'pointer', boxShadow: '0 4px 14px rgba(139, 69, 19, 0.4)'
                  }}>
                    ✨ Request Custom Commission
                  </button>
                  <button style={{
                    background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.4)', color: '#fff',
                    padding: '12px 18px', borderRadius: '12px', fontWeight: 600, fontSize: '0.85rem',
                    cursor: 'pointer'
                  }}>
                    📅 Book Woodworking Service
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Storefront Navigation Sub-Tabs */}
          <div style={{
            background: darkMode ? '#1e293b' : '#fff',
            borderBottom: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
            padding: '0 32px', display: 'flex', gap: '8px', overflowX: 'auto'
          }}>
            {[
              { id: 'about', label: 'About Artisan' },
              { id: 'products', label: `Products (${products.length})` },
              { id: 'services', label: `Services (${services.length})` },
              { id: 'custom', label: 'Custom Furniture' },
              { id: 'portfolio', label: 'Completed Portfolio' },
              { id: 'workshop', label: 'Workshop Tour' },
              { id: 'reviews', label: `Customer Reviews (${reviews.length})` },
              { id: 'faqs', label: 'FAQs & Warranty' },
              { id: 'contact', label: 'Contact Studio' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setStorefrontSubTab(tab.id)}
                style={{
                  padding: '16px 14px', background: 'none', border: 'none',
                  borderBottom: storefrontSubTab === tab.id ? '3px solid #8B4513' : '3px solid transparent',
                  color: storefrontSubTab === tab.id ? (darkMode ? '#f8fafc' : '#8B4513') : '#64748b',
                  fontWeight: storefrontSubTab === tab.id ? 700 : 600, fontSize: '0.86rem',
                  cursor: 'pointer', whiteSpace: 'nowrap'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Storefront Tab Content View */}
          <div style={{ padding: '32px' }}>
            {/* 1. About Artisan */}
            {storefrontSubTab === 'about' && (
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 14px 0' }}>
                    🌿 The Heritage Story & Craftsmanship Philosophy
                  </h3>
                  <p style={{ lineHeight: '1.7', fontSize: '0.92rem', color: darkMode ? '#cbd5e1' : '#475569', marginBottom: '24px' }}>
                    {profileForm.bio}
                  </p>

                  <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 12px 0' }}>
                    🛡️ Verified Guild Specializations & Badges
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '24px' }}>
                    {profileForm.specializationBadges.map((badge, idx) => (
                      <span
                        key={idx}
                        style={{
                          background: darkMode ? '#1e293b' : '#fef3c7',
                          color: darkMode ? '#fde68a' : '#92400e',
                          border: `1px solid ${darkMode ? '#78350f' : '#fde68a'}`,
                          padding: '6px 14px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 700
                        }}
                      >
                        ✓ {badge}
                      </span>
                    ))}
                  </div>

                  <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 12px 0' }}>
                    📜 Trade Certifications & Credentials
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {profileForm.certifications.map(cert => (
                      <div
                        key={cert.id}
                        style={{
                          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                          padding: '12px 16px', borderRadius: '12px',
                          background: darkMode ? '#1e293b' : '#fff',
                          border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`
                        }}
                      >
                        <div>
                          <p style={{ margin: 0, fontWeight: 700, fontSize: '0.88rem' }}>{cert.name}</p>
                          <span style={{ fontSize: '0.76rem', color: '#64748b' }}>Issued by: {cert.issuer} ({cert.year})</span>
                        </div>
                        <span style={{ background: '#dcfce7', color: '#166534', padding: '3px 10px', borderRadius: '10px', fontSize: '0.72rem', fontWeight: 700 }}>
                          Verified
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Info Box */}
                <div style={{
                  background: darkMode ? '#1e293b' : '#fff',
                  borderRadius: '18px', padding: '24px',
                  border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                  height: 'fit-content'
                }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 16px 0' }}>
                    📍 Workshop & Service Information
                  </h4>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.85rem' }}>
                    <div>
                      <strong style={{ display: 'block', color: '#64748b', fontSize: '0.76rem' }}>WORKSHOP LOCATION</strong>
                      <p style={{ margin: '2px 0 0 0' }}>{profileForm.workshopLocation}</p>
                    </div>
                    <div>
                      <strong style={{ display: 'block', color: '#64748b', fontSize: '0.76rem' }}>SERVICE RADIUS</strong>
                      <p style={{ margin: '2px 0 0 0' }}>{profileForm.serviceRadiusKm} km around Hyderabad & Secunderabad</p>
                    </div>
                    <div>
                      <strong style={{ display: 'block', color: '#64748b', fontSize: '0.76rem' }}>WORKING HOURS</strong>
                      <p style={{ margin: '2px 0 0 0' }}>{profileForm.workingHours}</p>
                    </div>
                    <div>
                      <strong style={{ display: 'block', color: '#64748b', fontSize: '0.76rem' }}>CONTACT OPTIONS</strong>
                      <p style={{ margin: '2px 0 0 0' }}>📞 {profileForm.phone}</p>
                      <p style={{ margin: '2px 0 0 0' }}>💬 WhatsApp Direct Support Available</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Products Catalog */}
            {storefrontSubTab === 'products' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: 0 }}>
                    🛋️ Handcrafted Products Made by {profileForm.ownerName}
                  </h3>
                  <span style={{ fontSize: '0.82rem', color: '#64748b' }}>Showing {products.length} catalog masterpieces</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '22px' }}>
                  {products.map(product => (
                    <div
                      key={product.id}
                      style={{
                        background: darkMode ? '#1e293b' : '#fff',
                        borderRadius: '16px', overflow: 'hidden',
                        border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                        boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
                        display: 'flex', flexDirection: 'column'
                      }}
                    >
                      <div style={{ height: '180px', position: 'relative', overflow: 'hidden' }}>
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        <span style={{
                          position: 'absolute', top: '10px', left: '10px',
                          background: '#8B4513', color: '#fff', padding: '3px 8px', borderRadius: '8px',
                          fontSize: '0.7rem', fontWeight: 700
                        }}>
                          {product.classification}
                        </span>
                      </div>

                      <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                            <span style={{ fontSize: '0.72rem', color: '#8B4513', fontWeight: 700, textTransform: 'uppercase' }}>{product.woodSpecies}</span>
                            <span style={{ fontSize: '0.76rem', color: '#f59e0b', fontWeight: 700 }}>⭐ {product.rating}</span>
                          </div>
                          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, margin: '0 0 8px 0', lineHeight: 1.3 }}>{product.name}</h4>
                          <p style={{ fontSize: '0.78rem', color: '#64748b', margin: '0 0 12px 0', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                            {product.description}
                          </p>
                        </div>

                        <div>
                          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '12px' }}>
                            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#8B4513' }}>₹{product.price.toLocaleString()}</span>
                            <span style={{ fontSize: '0.85rem', color: '#94a3b8', textDecoration: 'line-through' }}>₹{product.originalPrice.toLocaleString()}</span>
                            <span style={{ fontSize: '0.75rem', color: '#16a34a', fontWeight: 700 }}>({product.discountPercent}% OFF)</span>
                          </div>

                          <button
                            style={{
                              width: '100%', padding: '10px', background: '#8B4513', color: '#fff',
                              border: 'none', borderRadius: '10px', fontWeight: 700, fontSize: '0.82rem',
                              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                            }}
                          >
                            <FiShoppingBag size={15} /> Add to Woodenzon Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. Services Menu */}
            {storefrontSubTab === 'services' && (
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '0 0 16px 0' }}>
                  🔧 Woodworking & Furniture Services by Master David
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
                  {services.map(srv => (
                    <div
                      key={srv.id}
                      style={{
                        background: darkMode ? '#1e293b' : '#fff',
                        borderRadius: '16px', padding: '20px',
                        border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontSize: '0.75rem', color: '#8B4513', fontWeight: 700 }}>{srv.category}</span>
                        <span style={{ fontSize: '0.78rem', color: '#f59e0b', fontWeight: 700 }}>⭐ {srv.rating} ({srv.completedJobs} jobs)</span>
                      </div>
                      <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 8px 0' }}>{srv.name}</h4>
                      <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '0 0 12px 0' }}>{srv.description}</p>
                      <div style={{ marginBottom: '14px', background: darkMode ? '#0f172a' : '#f8fafc', padding: '10px', borderRadius: '10px' }}>
                        <p style={{ margin: 0, fontSize: '0.78rem', fontWeight: 700 }}>💰 {srv.priceUnit}</p>
                        <p style={{ margin: '2px 0 0 0', fontSize: '0.72rem', color: '#64748b' }}>⏱️ Typical Duration: {srv.duration}</p>
                      </div>
                      <button style={{
                        width: '100%', padding: '9px', background: '#8B4513', color: '#fff',
                        border: 'none', borderRadius: '10px', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer'
                      }}>
                        Schedule Service Appointment
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. Custom Furniture Commissions */}
            {storefrontSubTab === 'custom' && (
              <div style={{ background: darkMode ? '#1e293b' : '#fff', borderRadius: '20px', padding: '28px', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}` }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: '0 0 10px 0' }}>
                  📐 How Custom Bespoke Furniture Works
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#64748b', marginBottom: '24px' }}>
                  Commission one-of-a-kind solid timber pieces custom-built for your specific home architectural dimensions.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '28px' }}>
                  {[
                    { step: '1', title: 'Submit Requirements', desc: 'Share room dimensions, reference photos & wood preference' },
                    { step: '2', title: 'Doorstep Laser Measurement', desc: 'Master David visits for precision on-site measurement' },
                    { step: '3', title: '3D CAD & Blueprint', desc: 'Review detailed joinery drawings & milestone quotation' },
                    { step: '4', title: '17-Stage Handcrafting', desc: 'Receive live photo updates from the timber studio' },
                    { step: '5', title: 'White-Glove Delivery & OTP', desc: 'Assembled in your room with 10-year timber guarantee' }
                  ].map(step => (
                    <div key={step.step} style={{ padding: '16px', borderRadius: '14px', background: darkMode ? '#0f172a' : '#f8fafc', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}` }}>
                      <span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#8B4513', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.85rem', marginBottom: '10px' }}>
                        {step.step}
                      </span>
                      <h4 style={{ margin: '0 0 6px 0', fontSize: '0.9rem', fontWeight: 700 }}>{step.title}</h4>
                      <p style={{ margin: 0, fontSize: '0.76rem', color: '#64748b' }}>{step.desc}</p>
                    </div>
                  ))}
                </div>

                <div style={{ textAlign: 'center' }}>
                  <button style={{
                    padding: '14px 32px', background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                    color: '#fff', border: 'none', borderRadius: '14px', fontWeight: 800, fontSize: '0.95rem',
                    cursor: 'pointer', boxShadow: '0 6px 20px rgba(139, 69, 19, 0.4)'
                  }}>
                    ✨ Start a Custom Furniture Commission
                  </button>
                </div>
              </div>
            )}

            {/* 5. Workshop Tour */}
            {storefrontSubTab === 'workshop' && (
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '0 0 16px 0' }}>
                  🪵 Inside Woodenzon Master Studio & Kiln Shed
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                  {profileForm.workshopPhotos.map(photo => (
                    <div key={photo.id} style={{ borderRadius: '16px', overflow: 'hidden', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}` }}>
                      <img src={photo.url} alt={photo.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                      <div style={{ padding: '12px', background: darkMode ? '#1e293b' : '#fff' }}>
                        <p style={{ margin: 0, fontWeight: 700, fontSize: '0.85rem' }}>{photo.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. Customer Reviews */}
            {storefrontSubTab === 'reviews' && (
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '0 0 16px 0' }}>
                  ⭐ Verified Customer Reviews & Photographs
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {reviews.map(rev => (
                    <div
                      key={rev.id}
                      style={{
                        background: darkMode ? '#1e293b' : '#fff',
                        borderRadius: '16px', padding: '20px',
                        border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>👤 {rev.customerName}</span>
                        <span style={{ color: '#f59e0b', fontWeight: 700 }}>⭐⭐⭐⭐⭐ 5.0 ({rev.date})</span>
                      </div>
                      <p style={{ fontSize: '0.78rem', color: '#8B4513', fontWeight: 600, margin: '0 0 8px 0' }}>Product: {rev.productName}</p>
                      <p style={{ fontSize: '0.86rem', lineHeight: '1.5', margin: '0 0 12px 0' }}>"{rev.comment}"</p>
                      {rev.carpenterReply && (
                        <div style={{ background: darkMode ? '#0f172a' : '#f8fafc', padding: '12px', borderRadius: '10px', borderLeft: '3px solid #8B4513', fontSize: '0.8rem' }}>
                          <strong>Artisan Reply:</strong> {rev.carpenterReply}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
