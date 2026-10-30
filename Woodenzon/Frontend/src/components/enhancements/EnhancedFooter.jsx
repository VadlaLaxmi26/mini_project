import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiInstagram, FiMail, FiMapPin, FiPhone, FiShield, FiTruck, FiAward, FiCheck } from 'react-icons/fi';

export default function EnhancedFooter() {
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Hide footer on full-screen dashboard pages
  if (location.pathname.startsWith('/dashboard')) {
    return null;
  }

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer style={{ background: '#0a0f1d', color: '#94a3b8', paddingTop: '60px', paddingBottom: '30px', fontFamily: 'inherit', borderTop: '2px solid #1e293b' }}>
      
      {/* 1. Value Badges Top Row */}
      <div className="container" style={{ marginBottom: '40px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px',
            background: 'rgba(255,255,255,0.03)',
            padding: '24px',
            borderRadius: '20px',
            border: '1px solid rgba(255,255,255,0.08)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#8B4513', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FiShield size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.875rem', fontWeight: 900, color: '#ffffff' }}>10-Year Warranty</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>100% Solid Kiln-Dried Wood</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#0284c7', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span>⛓️</span>
            </div>
            <div>
              <div style={{ fontSize: '0.875rem', fontWeight: 900, color: '#ffffff' }}>Wrought Iron Fusion</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Anti-Rust Architectural Metal</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#16a34a', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FiTruck size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.875rem', fontWeight: 900, color: '#ffffff' }}>Free White-Glove Delivery</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Doorstep Assembly Included</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#d97706', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FiAward size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.875rem', fontWeight: 900, color: '#ffffff' }}>Master Carpenter Guild</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Certified Jodhpur Artisans</div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main 4-Column Footer */}
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '36px', marginBottom: '40px' }}>
        
        {/* Brand Block */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
            <span style={{ fontSize: '1.8rem' }}>🪵</span>
            <span style={{ fontSize: '1.4rem', fontWeight: 900, color: '#ffffff', letterSpacing: '-0.5px' }}>Woodenzon</span>
            <span style={{ fontSize: '0.65rem', fontWeight: 900, background: '#0284c7', color: '#fff', padding: '1px 5px', borderRadius: '3px' }}>ASSURED</span>
          </div>
          <p style={{ fontSize: '0.825rem', lineHeight: 1.6, color: '#94a3b8', margin: '0 0 16px' }}>
            Woodenzon: A vibrant online destination for stylish, durable, and handcrafted wooden furniture. Engineered with 100% kiln-dried natural hardwoods.
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <a href="#" style={{ color: '#94a3b8', fontSize: '1.1rem' }}><FiFacebook /></a>
            <a href="#" style={{ color: '#94a3b8', fontSize: '1.1rem' }}><FiTwitter /></a>
            <a href="#" style={{ color: '#94a3b8', fontSize: '1.1rem' }}><FiInstagram /></a>
          </div>
        </div>

        {/* Categories Directory */}
        <div>
          <h4 style={{ fontSize: '0.825rem', fontWeight: 900, color: '#ffffff', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '14px' }}>
            Furniture Collections
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem' }}>
            <li><Link to="/shop?category=Living%20Room" style={{ color: '#94a3b8', textDecoration: 'none' }}>Living Room Sofas & Consoles</Link></li>
            <li><Link to="/shop?category=Bedroom" style={{ color: '#94a3b8', textDecoration: 'none' }}>Hydraulic King Beds & Wardrobes</Link></li>
            <li><Link to="/shop?category=Dining" style={{ color: '#94a3b8', textDecoration: 'none' }}>Live Edge Sheesham Dining</Link></li>
            <li><Link to="/shop?category=Iron%20%26%20Wood%20Work" style={{ color: '#94a3b8', textDecoration: 'none' }}>Wrought Iron & Loft Series</Link></li>
            <li><Link to="/shop?category=Study%20%26%20Office" style={{ color: '#94a3b8', textDecoration: 'none' }}>Solid Walnut Executive Desks</Link></li>
            <li><Link to="/shop?category=Balcony%20%26%20Outdoor" style={{ color: '#94a3b8', textDecoration: 'none' }}>Outdoor Teak & Cast Iron Lounges</Link></li>
          </ul>
        </div>

        {/* Timber & Guild Info */}
        <div>
          <h4 style={{ fontSize: '0.825rem', fontWeight: 900, color: '#ffffff', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '14px' }}>
            Hardwood Species
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem' }}>
            <li><Link to="/shop?wood=Teak" style={{ color: '#94a3b8', textDecoration: 'none' }}>Burmese Golden Teak</Link></li>
            <li><Link to="/shop?wood=Sheesham" style={{ color: '#94a3b8', textDecoration: 'none' }}>Indian Sheesham (Rosewood)</Link></li>
            <li><Link to="/shop?wood=Walnut" style={{ color: '#94a3b8', textDecoration: 'none' }}>American Black Walnut</Link></li>
            <li><Link to="/shop?wood=Oak" style={{ color: '#94a3b8', textDecoration: 'none' }}>European White Oak</Link></li>
            <li><Link to="/shop?category=Iron%20%26%20Wood%20Work" style={{ color: '#94a3b8', textDecoration: 'none' }}>Forged Wrought Iron</Link></li>
          </ul>
        </div>

        {/* Newsletter & Discount */}
        <div>
          <h4 style={{ fontSize: '0.825rem', fontWeight: 900, color: '#ffffff', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '8px' }}>
            Join the Woodenzon Guild
          </h4>
          <p style={{ fontSize: '0.78rem', color: '#94a3b8', lineHeight: 1.5, margin: '0 0 12px' }}>
            Get exclusive workshop drops, live edge timber releases, and an instant ₹500 discount code.
          </p>

          {subscribed ? (
            <div style={{ background: '#064e3b', color: '#6ee7b7', padding: '10px 14px', borderRadius: '10px', fontSize: '0.8rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FiCheck size={16} /> Subscribed! Use Code: <strong>WOODENZON500</strong>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '6px' }}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email for ₹500 off"
                style={{
                  flex: 1,
                  background: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '10px',
                  padding: '9px 12px',
                  fontSize: '0.8rem',
                  color: '#ffffff',
                  outline: 'none'
                }}
              />
              <button
                type="submit"
                style={{
                  background: '#8B4513',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '9px 16px',
                  fontSize: '0.8rem',
                  fontWeight: 900,
                  cursor: 'pointer'
                }}
              >
                Join
              </button>
            </form>
          )}

          <div style={{ marginTop: '14px', fontSize: '0.72rem', color: '#64748b' }}>
            Helpline: <strong>1800-WOODENZON</strong> (Mon-Sat 9am-8pm)
          </div>
        </div>

      </div>

      {/* 3. Bottom Legal Bar */}
      <div className="container" style={{ borderTop: '1px solid #1e293b', paddingTop: '20px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', fontSize: '0.75rem', color: '#64748b' }}>
        <div>
          © {new Date().getFullYear()} Woodenzon Furnishings Private Limited. All rights reserved. Handcrafted in India.
        </div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <a href="#" style={{ color: '#64748b', textDecoration: 'none' }}>10-Year Warranty Terms</a>
          <a href="#" style={{ color: '#64748b', textDecoration: 'none' }}>Pincode Delivery Map</a>
          <a href="#" style={{ color: '#64748b', textDecoration: 'none' }}>Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}
