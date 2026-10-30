import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AuthContext } from '../App';
import { getArtisanStore, DEFAULT_ARTISAN_PROFILE } from '../data/artisanPortalData';
import {
  FiStar, FiMapPin, FiPhone, FiMail, FiClock, FiShield,
  FiShoppingBag, FiHeart, FiTool, FiCheckCircle, FiLayers,
  FiCalendar, FiEye, FiShare2, FiHelpCircle, FiMessageSquare
} from 'react-icons/fi';

export default function PublicArtisanProfile({ onAddToCart, onBuyNow, wishlist = [], onToggleWishlist }) {
  const { id } = useParams();
  const { auth, openAuthModal } = useContext(AuthContext);
  const [store, setStore] = useState(getArtisanStore());
  const [activeTab, setActiveTab] = useState('about');
  const [customRequestModal, setCustomRequestModal] = useState(false);
  const [serviceBookingModal, setServiceBookingModal] = useState(null);
  const [customForm, setCustomForm] = useState({
    name: '',
    phone: '',
    woodSpecies: 'Burma Teak Wood',
    budget: '₹80,000 - ₹1,20,000',
    description: '',
    roomSize: '15ft x 12ft'
  });
  const [requestSubmitted, setRequestSubmitted] = useState(false);

  useEffect(() => {
    const handleUpdate = () => setStore(getArtisanStore());
    window.addEventListener('artisan_store_updated', handleUpdate);
    return () => window.removeEventListener('artisan_store_updated', handleUpdate);
  }, []);

  const profile = store.profile || DEFAULT_ARTISAN_PROFILE;
  const products = store.products || [];
  const services = store.services || [];
  const reviews = store.reviews || [];

  const handleCustomRequestSubmit = (e) => {
    e.preventDefault();
    setRequestSubmitted(true);
    setTimeout(() => {
      setRequestSubmitted(false);
      setCustomRequestModal(false);
      alert('✨ Custom furniture commission request received! Master David Sharma will prepare your 3D blueprint & quotation within 24 hours.');
    }, 1500);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      {/* Hero Section */}
      <div style={{
        position: 'relative',
        backgroundImage: `linear-gradient(to bottom, rgba(20, 10, 4, 0.4), rgba(20, 10, 4, 0.85)), url(${profile.coverImage})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        padding: '60px 24px 40px 24px', color: '#fff'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
            {profile.avatar ? (
              <img
                src={profile.avatar}
                alt={profile.ownerName}
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                style={{
                  width: '130px', height: '130px', borderRadius: '28px',
                  border: '4px solid #f59e0b', objectFit: 'cover',
                  boxShadow: '0 12px 30px rgba(0,0,0,0.5)', background: '#1e293b'
                }}
              />
            ) : (
              <div style={{
                width: '130px', height: '130px', borderRadius: '28px',
                border: '4px solid #f59e0b', display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontWeight: 800, fontSize: '3rem',
                boxShadow: '0 12px 30px rgba(0,0,0,0.5)', background: 'linear-gradient(135deg, #8B4513, #D2691E)'
              }}>
                {(profile.ownerName || 'M')[0]}
              </div>
            )}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '8px' }}>
                <h1 style={{ fontSize: '2.2rem', fontWeight: 900, margin: 0, letterSpacing: '-0.5px' }}>
                  {profile.businessName}
                </h1>
                <span style={{
                  background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                  color: '#fff', padding: '4px 14px', borderRadius: '20px',
                  fontSize: '0.8rem', fontWeight: 800
                }}>
                  👑 {profile.guildLevel}
                </span>
                <span style={{
                  background: '#166534', color: '#dcfce7',
                  padding: '4px 12px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 700
                }}>
                  🛡️ Certified Master Craftsman
                </span>
              </div>

              <p style={{ margin: '0 0 10px 0', fontSize: '1rem', color: '#fed7aa', fontWeight: 600 }}>
                Master Artisan: <strong>{profile.ownerName}</strong> • {profile.experienceYears} Years Solid Wood Mastery • 📍 {profile.serviceLocations.slice(0, 3).join(', ')} ({profile.serviceRadiusKm} km Radius)
              </p>

              <div style={{ display: 'flex', gap: '20px', fontSize: '0.88rem', opacity: 0.95, flexWrap: 'wrap' }}>
                <span>⭐ <strong>{profile.customerRating}</strong> / 5.0 ({profile.totalReviews} Reviews)</span>
                <span>📦 <strong>{profile.totalProductsSold}</strong> Pieces Handcrafted</span>
                <span>🔨 <strong>{profile.totalCompletedProjects}</strong> Bespoke Commissions</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setCustomRequestModal(true)}
              style={{
                padding: '14px 24px', borderRadius: '14px', border: 'none',
                background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: '#fff',
                fontWeight: 800, fontSize: '0.9rem', cursor: 'pointer',
                boxShadow: '0 6px 20px rgba(217, 119, 6, 0.4)', display: 'flex', alignItems: 'center', gap: '8px'
              }}
            >
              ✨ Request Custom Furniture
            </button>
            <button
              onClick={() => setActiveTab('services')}
              style={{
                padding: '14px 20px', borderRadius: '14px',
                background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.3)', color: '#fff',
                fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer'
              }}
            >
              🛠️ Book Woodworking Service
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Tab Navigation */}
      <div style={{
        background: '#fff', borderBottom: '1px solid #e2e8f0',
        position: 'sticky', top: 0, zIndex: 90, boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', gap: '8px', overflowX: 'auto', padding: '0 20px' }}>
          {[
            { id: 'about', label: 'About Artisan' },
            { id: 'products', label: `Catalog Products (${products.length})` },
            { id: 'services', label: `Woodworking Services (${services.length})` },
            { id: 'custom', label: 'Custom Furniture' },
            { id: 'workshop', label: 'Workshop Tour' },
            { id: 'reviews', label: `Customer Reviews (${reviews.length})` },
            { id: 'faqs', label: 'FAQs & Warranty' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '18px 16px', background: 'none', border: 'none',
                borderBottom: activeTab === tab.id ? '3px solid #8B4513' : '3px solid transparent',
                color: activeTab === tab.id ? '#8B4513' : '#64748b',
                fontWeight: activeTab === tab.id ? 800 : 600, fontSize: '0.9rem',
                cursor: 'pointer', whiteSpace: 'nowrap'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '40px 20px' }}>
        {/* TAB 1: About Artisan */}
        {activeTab === 'about' && (
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.1fr', gap: '36px' }}>
            <div>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 800, margin: '0 0 16px 0' }}>
                🌿 The Heritage Story & Craftsmanship Philosophy
              </h2>
              <p style={{ lineHeight: '1.8', fontSize: '0.98rem', color: '#334155', marginBottom: '28px' }}>
                {profile.bio}
              </p>

              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 14px 0' }}>
                🛡️ Verified Master Guild Badges
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '28px' }}>
                {profile.specializationBadges.map((b, idx) => (
                  <span
                    key={idx}
                    style={{
                      background: '#fef3c7', color: '#92400e', border: '1px solid #fde68a',
                      padding: '8px 16px', borderRadius: '12px', fontSize: '0.84rem', fontWeight: 700
                    }}
                  >
                    ✓ {b}
                  </span>
                ))}
              </div>

              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 14px 0' }}>
                📜 Trade Certifications & Credentials
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {profile.certifications.map(c => (
                  <div
                    key={c.id}
                    style={{
                      background: '#fff', borderRadius: '14px', padding: '16px 20px',
                      border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                    }}
                  >
                    <div>
                      <strong style={{ fontSize: '0.92rem' }}>{c.name}</strong>
                      <span style={{ display: 'block', fontSize: '0.78rem', color: '#64748b' }}>
                        Accredited by: {c.issuer} ({c.year})
                      </span>
                    </div>
                    <span style={{ background: '#dcfce7', color: '#166534', padding: '4px 12px', borderRadius: '12px', fontSize: '0.76rem', fontWeight: 700 }}>
                      Verified
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Information Sidebar */}
            <div style={{
              background: '#fff', borderRadius: '24px', padding: '30px',
              border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
              height: 'fit-content'
            }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 20px 0' }}>
                📍 Workshop Location & Timings
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.9rem' }}>
                <div>
                  <strong style={{ color: '#64748b', fontSize: '0.78rem', display: 'block' }}>STUDIO ADDRESS</strong>
                  <p style={{ margin: '4px 0 0 0', fontWeight: 600 }}>{profile.workshopLocation}</p>
                </div>
                <div>
                  <strong style={{ color: '#64748b', fontSize: '0.78rem', display: 'block' }}>SERVICE RADIUS</strong>
                  <p style={{ margin: '4px 0 0 0', fontWeight: 600 }}>{profile.serviceRadiusKm} km coverage around Hyderabad & Secunderabad</p>
                </div>
                <div>
                  <strong style={{ color: '#64748b', fontSize: '0.78rem', display: 'block' }}>WORKING HOURS</strong>
                  <p style={{ margin: '4px 0 0 0', fontWeight: 600 }}>{profile.workingHours}</p>
                </div>
                <div>
                  <strong style={{ color: '#64748b', fontSize: '0.78rem', display: 'block' }}>DIRECT ARTISAN CONTACT</strong>
                  <p style={{ margin: '4px 0 0 0', fontWeight: 700, color: '#8B4513' }}>📞 {profile.phone}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Catalog Products */}
        {activeTab === 'products' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div>
                <h2 style={{ fontSize: '1.45rem', fontWeight: 800, margin: 0 }}>
                  🛋️ Solid Wood Creations by {profile.ownerName}
                </h2>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: '#64748b' }}>
                  Handcrafted from Grade-A kiln-dried timber with 10-year structural warranty
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '24px' }}>
              {products.map(product => (
                <div
                  key={product.id}
                  style={{
                    background: '#fff', borderRadius: '20px', overflow: 'hidden',
                    border: '1px solid #e2e8f0', boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
                    display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
                  }}
                >
                  <div style={{ height: '210px', position: 'relative' }}>
                    <img src={product.images[0]} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <span style={{
                      position: 'absolute', top: '12px', left: '12px',
                      background: '#8B4513', color: '#fff', padding: '4px 10px', borderRadius: '10px',
                      fontSize: '0.74rem', fontWeight: 700
                    }}>
                      {product.classification}
                    </span>

                    <button
                      onClick={() => onToggleWishlist && onToggleWishlist(product.id)}
                      style={{
                        position: 'absolute', top: '12px', right: '12px',
                        background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '50%',
                        width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', color: wishlist.includes(product.id) ? '#ef4444' : '#64748b'
                      }}
                    >
                      <FiHeart size={18} fill={wishlist.includes(product.id) ? '#ef4444' : 'none'} />
                    </button>
                  </div>

                  <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '6px' }}>
                        <span style={{ fontSize: '0.74rem', color: '#8B4513', fontWeight: 800, textTransform: 'uppercase' }}>{product.woodSpecies}</span>
                        <span style={{ fontSize: '0.8rem', color: '#f59e0b', fontWeight: 700 }}>⭐ {product.rating}</span>
                      </div>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 800, margin: '0 0 8px 0', lineHeight: '1.3' }}>{product.name}</h3>
                      <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '0 0 16px 0', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                        {product.description}
                      </p>
                    </div>

                    <div>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '16px' }}>
                        <span style={{ fontSize: '1.35rem', fontWeight: 800, color: '#8B4513' }}>₹{product.price.toLocaleString()}</span>
                        <span style={{ fontSize: '0.9rem', color: '#94a3b8', textDecoration: 'line-through' }}>₹{product.originalPrice.toLocaleString()}</span>
                        <span style={{ fontSize: '0.78rem', color: '#16a34a', fontWeight: 700 }}>({product.discountPercent}% OFF)</span>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                        <button
                          onClick={() => onAddToCart && onAddToCart(product, 1)}
                          style={{
                            padding: '11px', background: '#f1f5f9', color: '#334155',
                            border: 'none', borderRadius: '12px', fontWeight: 700, fontSize: '0.84rem', cursor: 'pointer'
                          }}
                        >
                          Add to Cart
                        </button>
                        <button
                          onClick={() => onBuyNow && onBuyNow(product, 1)}
                          style={{
                            padding: '11px', background: '#8B4513', color: '#fff',
                            border: 'none', borderRadius: '12px', fontWeight: 700, fontSize: '0.84rem', cursor: 'pointer'
                          }}
                        >
                          Buy Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Woodworking Services */}
        {activeTab === 'services' && (
          <div>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 800, margin: '0 0 20px 0' }}>
              🛠️ Woodworking, Restoration & Fitting Services
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '24px' }}>
              {services.map(srv => (
                <div
                  key={srv.id}
                  style={{
                    background: '#fff', borderRadius: '20px', overflow: 'hidden',
                    border: '1px solid #e2e8f0', boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                    display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
                  }}
                >
                  <div style={{ height: '180px', position: 'relative' }}>
                    <img src={srv.image} alt={srv.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <span style={{
                      position: 'absolute', top: '12px', left: '12px',
                      background: '#8B4513', color: '#fff', padding: '4px 10px', borderRadius: '8px',
                      fontSize: '0.74rem', fontWeight: 700
                    }}>
                      {srv.category}
                    </span>
                    {srv.emergencyAvailable && (
                      <span style={{
                        position: 'absolute', top: '12px', right: '12px',
                        background: '#ef4444', color: '#fff', padding: '4px 10px', borderRadius: '8px',
                        fontSize: '0.74rem', fontWeight: 700
                      }}>
                        🚨 2h Emergency
                      </span>
                    )}
                  </div>

                  <div style={{ padding: '24px' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800, margin: '0 0 8px 0' }}>{srv.name}</h3>
                    <p style={{ fontSize: '0.84rem', color: '#64748b', margin: '0 0 16px 0', lineHeight: '1.4' }}>{srv.description}</p>
                    <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem', marginBottom: '18px' }}>
                      <p style={{ margin: '0 0 4px 0', fontWeight: 800, color: '#8B4513' }}>💰 {srv.priceUnit}</p>
                      <p style={{ margin: 0, color: '#64748b' }}>⏱️ Duration: <strong>{srv.duration}</strong></p>
                    </div>

                    <button
                      onClick={() => alert(`Service booking initiated for "${srv.name}". An artisan coordinator will call you to confirm appointment.`)}
                      style={{
                        width: '100%', padding: '12px', background: '#8B4513', color: '#fff',
                        border: 'none', borderRadius: '12px', fontWeight: 700, fontSize: '0.86rem', cursor: 'pointer'
                      }}
                    >
                      Book Doorstep Visit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: Custom Furniture */}
        {activeTab === 'custom' && (
          <div style={{ background: '#fff', borderRadius: '24px', padding: '40px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '0 0 12px 0' }}>
              📐 Commission a Bespoke Piece with Master David
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#64748b', maxWidth: '650px', margin: '0 auto 32px auto', lineHeight: '1.6' }}>
              Have unique dimensions, a Pinterest inspiration, or heirloom timber requirements? Master David will prepare CAD drawings, laser room surveys, and a structured milestone quotation.
            </p>

            <button
              onClick={() => setCustomRequestModal(true)}
              style={{
                padding: '16px 36px', background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                color: '#fff', border: 'none', borderRadius: '16px', fontWeight: 800, fontSize: '1rem',
                cursor: 'pointer', boxShadow: '0 8px 25px rgba(139, 69, 19, 0.4)'
              }}
            >
              ✨ Open Custom Furniture Commission Request
            </button>
          </div>
        )}

        {/* TAB 5: Workshop Tour */}
        {activeTab === 'workshop' && (
          <div>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 800, margin: '0 0 20px 0' }}>
              🪵 Studio Workshop Tour & Kiln Seasoning Shed
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
              {profile.workshopPhotos.map(p => (
                <div key={p.id} style={{ borderRadius: '20px', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
                  <img src={p.url} alt={p.title} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
                  <div style={{ padding: '16px', background: '#fff' }}>
                    <h4 style={{ margin: 0, fontSize: '0.92rem', fontWeight: 700 }}>{p.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: Reviews */}
        {activeTab === 'reviews' && (
          <div>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 800, margin: '0 0 20px 0' }}>
              ⭐ Verified Patron Reviews & Photographs
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {reviews.map(r => (
                <div key={r.id} style={{ background: '#fff', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <strong style={{ fontSize: '0.96rem' }}>{r.customerName}</strong>
                    <span style={{ color: '#f59e0b', fontWeight: 700 }}>⭐⭐⭐⭐⭐ 5.0 ({r.date})</span>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: '#8B4513', fontWeight: 700, margin: '0 0 10px 0' }}>Item: {r.productName}</p>
                  <p style={{ fontSize: '0.9rem', lineHeight: '1.5', margin: '0 0 14px 0' }}>"{r.comment}"</p>
                  {r.carpenterReply && (
                    <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', borderLeft: '4px solid #8B4513', fontSize: '0.84rem' }}>
                      <strong style={{ color: '#8B4513' }}>Master David Sharma:</strong> {r.carpenterReply}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: FAQs */}
        {activeTab === 'faqs' && (
          <div style={{ background: '#fff', borderRadius: '24px', padding: '36px', border: '1px solid #e2e8f0' }}>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 800, margin: '0 0 20px 0' }}>
              ❓ Frequently Asked Questions & 10-Year Timber Guarantee
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { q: 'Is all wood kiln-dried and termite proof?', a: 'Yes. All timber is seasoned in our commercial kiln down to 8-10% moisture content and treated with organic natural borer deterrents.' },
                { q: 'How do custom commission payments work?', a: 'Commissions follow a 3-part milestone schedule: 40% advance on CAD approval, 40% mid-production raw polish audit, and 20% on white-glove doorstep delivery.' },
                { q: 'What is covered under the 10-Year Warranty?', a: 'All structural solid wood frames, mortise & tenon joinery, hydraulic mechanisms, and anti-termite integrity are 100% guaranteed with free annual maintenance visits.' }
              ].map((faq, idx) => (
                <div key={idx} style={{ background: '#f8fafc', padding: '18px 20px', borderRadius: '14px' }}>
                  <h4 style={{ margin: '0 0 8px 0', fontSize: '0.96rem', fontWeight: 700, color: '#8B4513' }}>Q: {faq.q}</h4>
                  <p style={{ margin: 0, fontSize: '0.86rem', color: '#475569', lineHeight: '1.5' }}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Custom Commission Request Modal */}
      {customRequestModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
          backdropFilter: 'blur(5px)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000, padding: '20px'
        }}>
          <form onSubmit={handleCustomRequestSubmit} style={{
            background: '#fff', borderRadius: '24px', padding: '36px',
            maxWidth: '560px', width: '100%', maxHeight: '90vh', overflowY: 'auto'
          }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, margin: '0 0 6px 0', color: '#8B4513' }}>
              ✨ Request Custom Furniture Commission
            </h2>
            <p style={{ fontSize: '0.84rem', color: '#64748b', margin: '0 0 20px 0' }}>
              Share your room dimensions, preferred hardwood species, and design notes for Master David.
            </p>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Your Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Radhika Singhania"
                value={customForm.name}
                onChange={e => setCustomForm({ ...customForm, name: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1' }}
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Phone / WhatsApp Number *</label>
              <input
                type="text"
                required
                placeholder="+91 98450 XXXXX"
                value={customForm.phone}
                onChange={e => setCustomForm({ ...customForm, phone: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Preferred Timber</label>
                <select
                  value={customForm.woodSpecies}
                  onChange={e => setCustomForm({ ...customForm, woodSpecies: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1' }}
                >
                  <option value="Burma Teak Wood">Burma Teak Wood</option>
                  <option value="Indian Sheesham Wood">Indian Sheesham Wood</option>
                  <option value="American Walnut">American Walnut</option>
                  <option value="European White Oak">European White Oak</option>
                  <option value="Indian Rosewood">Indian Rosewood</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Approx Budget Range</label>
                <input
                  type="text"
                  value={customForm.budget}
                  onChange={e => setCustomForm({ ...customForm, budget: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1' }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Design Specifications & Ideas</label>
              <textarea
                rows={3}
                placeholder="Describe shape (curved, live-edge, fluted slats, brass inlays)..."
                value={customForm.description}
                onChange={e => setCustomForm({ ...customForm, description: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setCustomRequestModal(false)}
                style={{ flex: 1, padding: '12px', borderRadius: '12px', background: '#e2e8f0', border: 'none', fontWeight: 600, cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{ flex: 1, padding: '12px', borderRadius: '12px', background: '#8B4513', color: '#fff', border: 'none', fontWeight: 700, cursor: 'pointer' }}
              >
                Submit Commission
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
