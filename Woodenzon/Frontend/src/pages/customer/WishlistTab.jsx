import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../App';
import { ALL_SAMPLE_PRODUCTS } from '../../data/furnitureDataset';
import { wishlistAPI } from '../../services/api';
import {
  FiHeart, FiShoppingBag, FiTrash2, FiCheck, FiArrowRight,
  FiStar, FiAlertCircle, FiZap
} from 'react-icons/fi';

export default function WishlistTab({ darkMode, setActiveMenu, onAddToCart, onBuyNow }) {
  const [wishlistIds, setWishlistIds] = useState(() => {
    try {
      const saved = localStorage.getItem('woodenzon_guest_wishlist');
      return saved ? JSON.parse(saved) : [101, 103, 107, 111];
    } catch {
      return [101, 103, 107, 111];
    }
  });

  const [notification, setNotification] = useState('');

  useEffect(() => {
    localStorage.setItem('woodenzon_guest_wishlist', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  const handleRemove = (id) => {
    setWishlistIds((prev) => prev.filter((item) => item !== id));
    try {
      wishlistAPI.removeFromWishlist(id).catch(() => {});
    } catch (e) {}
    setNotification('Item removed from your wishlist');
    setTimeout(() => setNotification(''), 2500);
  };

  const handleMoveToCart = (product) => {
    if (onAddToCart) {
      onAddToCart(product, 1);
    }
    handleRemove(product.id);
    setNotification(`"${product.title}" moved to Cart Bag!`);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleBuyNowClick = (product) => {
    if (onBuyNow) {
      onBuyNow(product, 1);
    } else if (setActiveMenu) {
      setActiveMenu('cart');
    }
  };

  const wishlistedProducts = ALL_SAMPLE_PRODUCTS.filter((p) => wishlistIds.includes(p.id));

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
            <FiHeart color="#ef4444" /> My Curated Woodcraft Wishlist
          </h2>
          <p style={{ margin: 0, color: textMuted, fontSize: '0.85rem' }}>
            {wishlistedProducts.length} handcrafted timber pieces saved for your dream home interior.
          </p>
        </div>

        {wishlistedProducts.length > 0 && (
          <button
            onClick={() => {
              wishlistedProducts.forEach((p) => {
                if (onAddToCart) onAddToCart(p, 1);
              });
              setWishlistIds([]);
              setNotification('All wishlisted items moved to Cart Bag!');
              setTimeout(() => setNotification(''), 3000);
            }}
            style={{
              background: 'linear-gradient(135deg, #8B4513, #D2691E)',
              border: 'none', padding: '10px 20px', borderRadius: '12px',
              color: '#fff', fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '8px',
              boxShadow: '0 4px 12px rgba(139,69,19,0.3)'
            }}
          >
            <FiShoppingBag size={16} /> Move All to Cart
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

      {/* Empty State */}
      {wishlistedProducts.length === 0 ? (
        <div style={{
          background: cardBg, border: `1px solid ${borderCol}`,
          borderRadius: '20px', padding: '60px 20px', textAlign: 'center'
        }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '12px' }}>🪵💔</div>
          <h3 style={{ margin: '0 0 8px 0', color: textMain, fontSize: '1.3rem', fontWeight: 700 }}>Your Wishlist is Empty</h3>
          <p style={{ margin: '0 0 20px 0', color: textMuted, fontSize: '0.88rem' }}>
            Explore our solid wood furniture, handmade home decor, and bespoke artisan creations.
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
          {wishlistedProducts.map((product) => (
            <div
              key={product.id}
              style={{
                background: cardBg, border: `1px solid ${borderCol}`,
                borderRadius: '16px', overflow: 'hidden',
                display: 'flex', flexDirection: 'column',
                boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
                position: 'relative', transition: 'transform 0.2s, box-shadow 0.2s'
              }}
            >
              {/* Product Thumbnail & Wishlist Remove Button */}
              <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                <img
                  src={product.image} alt={product.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <button
                  onClick={() => handleRemove(product.id)}
                  style={{
                    position: 'absolute', top: '10px', right: '10px',
                    background: 'rgba(255,255,255,0.9)', color: '#ef4444',
                    border: 'none', width: '32px', height: '32px', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                  }}
                  title="Remove from Wishlist"
                >
                  <FiTrash2 size={16} />
                </button>

                {product.badge && (
                  <span style={{
                    position: 'absolute', top: '10px', left: '10px',
                    background: '#8B4513', color: '#fff', padding: '3px 8px',
                    borderRadius: '6px', fontSize: '0.68rem', fontWeight: 800
                  }}>
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Product Info */}
              <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <span style={{
                  fontSize: '0.72rem', color: '#8B4513', fontWeight: 800,
                  textTransform: 'uppercase', marginBottom: '4px'
                }}>
                  🪵 {product.woodType}
                </span>

                <h4 style={{ margin: '0 0 8px 0', color: textMain, fontSize: '1rem', fontWeight: 700, lineHeight: '1.4' }}>
                  {product.title}
                </h4>

                <p style={{ margin: '0 0 12px 0', color: textMuted, fontSize: '0.78rem', lineHeight: '1.4' }}>
                  Finish: {product.finish}
                </p>

                {/* Price and Stock */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', marginBottom: '16px' }}>
                  <div>
                    <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#8B4513' }}>
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    {product.originalPrice && (
                      <span style={{ textDecoration: 'line-through', color: textMuted, fontSize: '0.8rem', marginLeft: '6px' }}>
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>

                  <span style={{
                    background: '#dcfce7', color: '#166534',
                    padding: '3px 8px', borderRadius: '8px', fontSize: '0.72rem', fontWeight: 700
                  }}>
                    In Stock
                  </span>
                </div>

                {/* Actions */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <button
                    onClick={() => handleMoveToCart(product)}
                    style={{
                      background: darkMode ? '#0f172a' : '#f8fafc',
                      border: `1px solid ${borderCol}`, borderRadius: '10px',
                      padding: '9px', color: textMain, fontSize: '0.78rem',
                      fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px'
                    }}
                  >
                    <FiShoppingBag size={14} /> To Cart
                  </button>
                  <button
                    onClick={() => handleBuyNowClick(product)}
                    style={{
                      background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                      border: 'none', borderRadius: '10px',
                      padding: '9px', color: '#fff', fontSize: '0.78rem',
                      fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px',
                      boxShadow: '0 2px 8px rgba(139,69,19,0.25)'
                    }}
                  >
                    <FiZap size={14} /> Buy Now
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
