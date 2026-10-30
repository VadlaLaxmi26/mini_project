import React, { useState, useEffect } from 'react';
import { ALL_SAMPLE_PRODUCTS } from '../../data/furnitureDataset';
import {
  FiClock, FiTrash2, FiShoppingBag, FiEye, FiArrowRight, FiCheckCircle
} from 'react-icons/fi';

const INITIAL_HISTORY = [
  { productId: 101, viewedAt: 'Today at 09:45 AM' },
  { productId: 102, viewedAt: 'Yesterday at 08:30 PM' },
  { productId: 105, viewedAt: '2 days ago' },
  { productId: 107, viewedAt: '3 days ago' },
  { productId: 111, viewedAt: '5 days ago' },
  { productId: 116, viewedAt: '1 week ago' }
];

export default function BrowsingHistoryTab({ darkMode, setActiveMenu, onAddToCart, onSelectProduct }) {
  const [historyItems, setHistoryItems] = useState(() => {
    try {
      const saved = localStorage.getItem('woodenzon_customer_browsing_history');
      return saved ? JSON.parse(saved) : INITIAL_HISTORY;
    } catch {
      return INITIAL_HISTORY;
    }
  });

  const [notification, setNotification] = useState('');

  useEffect(() => {
    localStorage.setItem('woodenzon_customer_browsing_history', JSON.stringify(historyItems));
  }, [historyItems]);

  const handleRemoveItem = (prodId) => {
    setHistoryItems((prev) => prev.filter((item) => item.productId !== prodId));
    setNotification('Removed item from your browsing history');
    setTimeout(() => setNotification(''), 2500);
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear your entire browsing history?')) {
      setHistoryItems([]);
      setNotification('Browsing history cleared completely');
      setTimeout(() => setNotification(''), 2500);
    }
  };

  const populatedProducts = historyItems
    .map((hist) => {
      const product = ALL_SAMPLE_PRODUCTS.find((p) => p.id === hist.productId);
      return product ? { ...product, viewedAt: hist.viewedAt } : null;
    })
    .filter(Boolean);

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
            <FiClock color="#8B4513" /> Browsing History & Recently Viewed
          </h2>
          <p style={{ margin: 0, color: textMuted, fontSize: '0.85rem' }}>
            Handcrafted timber collections and artisan furniture you recently explored.
          </p>
        </div>

        {populatedProducts.length > 0 && (
          <button
            onClick={handleClearAll}
            style={{
              background: 'transparent', border: '1px solid rgba(239,68,68,0.3)',
              color: '#ef4444', padding: '8px 16px', borderRadius: '10px',
              fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '6px'
            }}
          >
            <FiTrash2 size={14} /> Clear All History
          </button>
        )}
      </div>

      {notification && (
        <div style={{
          background: '#dcfce7', border: '1px solid #86efac', color: '#166534',
          padding: '12px 18px', borderRadius: '12px', marginBottom: '20px',
          fontWeight: 600, fontSize: '0.88rem'
        }}>
          ✨ {notification}
        </div>
      )}

      {populatedProducts.length === 0 ? (
        <div style={{
          background: cardBg, border: `1px solid ${borderCol}`,
          borderRadius: '20px', padding: '60px 20px', textAlign: 'center'
        }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '12px' }}>🪵🔍</div>
          <h3 style={{ margin: '0 0 8px 0', color: textMain, fontSize: '1.3rem', fontWeight: 700 }}>No Recently Viewed Products</h3>
          <p style={{ margin: '0 0 20px 0', color: textMuted, fontSize: '0.88rem' }}>
            Browse our catalogue to view custom carpentry products and artisan furniture.
          </p>
          <button
            onClick={() => setActiveMenu && setActiveMenu('marketplace')}
            style={{
              background: 'linear-gradient(135deg, #8B4513, #D2691E)',
              color: '#fff', border: 'none', padding: '12px 28px', borderRadius: '12px',
              fontWeight: 700, fontSize: '0.92rem', cursor: 'pointer'
            }}
          >
            Explore Wooden Marketplace →
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {populatedProducts.map((product) => (
            <div
              key={product.id}
              style={{
                background: cardBg, border: `1px solid ${borderCol}`,
                borderRadius: '16px', overflow: 'hidden',
                display: 'flex', flexDirection: 'column',
                boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
                position: 'relative'
              }}
            >
              {/* Product Thumbnail */}
              <div style={{ position: 'relative', height: '180px', overflow: 'hidden' }}>
                <img
                  src={product.image} alt={product.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <button
                  onClick={() => handleRemoveItem(product.id)}
                  style={{
                    position: 'absolute', top: '10px', right: '10px',
                    background: 'rgba(255,255,255,0.9)', color: '#ef4444',
                    border: 'none', width: '28px', height: '28px', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
                  }}
                  title="Remove from history"
                >
                  <FiTrash2 size={13} />
                </button>

                <span style={{
                  position: 'absolute', bottom: '10px', left: '10px',
                  background: 'rgba(0,0,0,0.7)', color: '#fff', padding: '3px 8px',
                  borderRadius: '6px', fontSize: '0.65rem', fontWeight: 600
                }}>
                  🕒 {product.viewedAt}
                </span>
              </div>

              {/* Info & Cart Buttons */}
              <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <span style={{ fontSize: '0.7rem', color: '#8B4513', fontWeight: 800, textTransform: 'uppercase' }}>
                  🪵 {product.woodType}
                </span>
                <h4 style={{ margin: '4px 0 8px 0', color: textMain, fontSize: '0.92rem', fontWeight: 700, lineHeight: '1.3' }}>
                  {product.title}
                </h4>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', marginBottom: '14px' }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#8B4513' }}>
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: textMuted }}>
                    {product.dimensions}
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <button
                    onClick={() => {
                      if (onSelectProduct) onSelectProduct(product);
                      else if (setActiveMenu) setActiveMenu('marketplace');
                    }}
                    style={{
                      background: darkMode ? '#0f172a' : '#f8fafc',
                      border: `1px solid ${borderCol}`, borderRadius: '8px',
                      padding: '8px', color: textMain, fontSize: '0.75rem',
                      fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px'
                    }}
                  >
                    <FiEye size={13} /> Quick View
                  </button>
                  <button
                    onClick={() => {
                      if (onAddToCart) onAddToCart(product, 1);
                      setNotification(`"${product.title}" added to Cart Bag!`);
                      setTimeout(() => setNotification(''), 2500);
                    }}
                    style={{
                      background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                      border: 'none', borderRadius: '8px',
                      padding: '8px', color: '#fff', fontSize: '0.75rem',
                      fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px'
                    }}
                  >
                    <FiShoppingBag size={13} /> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
