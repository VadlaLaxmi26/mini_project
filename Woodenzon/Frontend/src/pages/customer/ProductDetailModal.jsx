import React, { useState } from 'react';
import {
  FiX, FiHeart, FiShoppingBag, FiZap, FiStar, FiShield,
  FiTruck, FiRotateCcw, FiCheck, FiInfo, FiChevronRight, FiCheckCircle
} from 'react-icons/fi';
import { ALL_SAMPLE_PRODUCTS } from '../../data/furnitureDataset';

export default function ProductDetailModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
  onBuyNow,
  isWishlisted,
  onToggleWishlist,
  darkMode
}) {
  if (!isOpen || !product) return null;

  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState(product.finish || 'Natural Honey Teak Wax');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('specs'); // 'specs' | 'craft' | 'care' | 'reviews'
  const [userReview, setUserReview] = useState('');
  const [userRating, setUserRating] = useState(5);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const images = product.images && product.images.length > 0 ? product.images : [product.image];

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    setReviewSubmitted(true);
    setTimeout(() => {
      setReviewSubmitted(false);
      setUserReview('');
    }, 2500);
  };

  const relatedProducts = ALL_SAMPLE_PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  const cardBg = darkMode ? '#1e293b' : '#ffffff';
  const borderCol = darkMode ? '#334155' : '#e2e8f0';
  const textMain = darkMode ? '#f8fafc' : '#1e293b';
  const textMuted = darkMode ? '#94a3b8' : '#64748b';

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)',
      zIndex: 1100, display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px', backdropFilter: 'blur(6px)'
    }}>
      <div style={{
        background: cardBg, border: `1px solid ${borderCol}`,
        borderRadius: '24px', width: '100%', maxWidth: '1000px',
        maxHeight: '92vh', overflowY: 'auto', padding: '32px',
        boxShadow: '0 25px 60px rgba(0,0,0,0.4)', position: 'relative'
      }}>
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: '20px', right: '20px',
            background: darkMode ? '#334155' : '#f1f5f9', border: 'none',
            color: textMain, width: '36px', height: '36px', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', zIndex: 10
          }}
        >
          <FiX size={20} />
        </button>

        {/* Top Product Section: Gallery & Buying Box */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', marginBottom: '32px' }}>
          {/* Gallery View */}
          <div>
            <div style={{
              height: '360px', borderRadius: '16px', overflow: 'hidden',
              marginBottom: '12px', position: 'relative', background: '#f8fafc'
            }}>
              <img
                src={images[activeImgIndex] || product.image} alt={product.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              {product.badge && (
                <span style={{
                  position: 'absolute', top: '14px', left: '14px',
                  background: '#8B4513', color: '#fff', padding: '4px 10px',
                  borderRadius: '8px', fontSize: '0.75rem', fontWeight: 800
                }}>
                  {product.badge}
                </span>
              )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div style={{ display: 'flex', gap: '10px', overflowX: 'auto' }}>
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImgIndex(i)}
                    style={{
                      width: '64px', height: '64px', borderRadius: '10px', overflow: 'hidden',
                      border: `2px solid ${activeImgIndex === i ? '#8B4513' : borderCol}`,
                      padding: 0, background: 'none', cursor: 'pointer', flexShrink: 0
                    }}
                  >
                    <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Purchasing Details */}
          <div>
            <span style={{
              fontSize: '0.78rem', color: '#8B4513', fontWeight: 800,
              textTransform: 'uppercase', letterSpacing: '0.5px'
            }}>
              🪵 {product.woodType} • {product.category}
            </span>

            <h1 style={{ margin: '8px 0 10px 0', fontSize: '1.45rem', fontWeight: 800, color: textMain, lineHeight: '1.3' }}>
              {product.title}
            </h1>

            {/* Rating & Reviews */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <div style={{ display: 'flex', color: '#f59e0b', fontSize: '0.9rem' }}>
                {'★'.repeat(Math.round(product.rating || 5))}
              </div>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: textMain }}>
                {product.rating || 4.9}
              </span>
              <span style={{ fontSize: '0.8rem', color: textMuted }}>
                ({product.reviewCount || 320} Verified Buyer Reviews)
              </span>
            </div>

            {/* Pricing Section */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '16px' }}>
              <span style={{ fontSize: '1.8rem', fontWeight: 800, color: '#8B4513' }}>
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice && (
                <>
                  <span style={{ textDecoration: 'line-through', color: textMuted, fontSize: '1rem' }}>
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                  <span style={{ background: '#dcfce7', color: '#166534', padding: '2px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 800 }}>
                    {product.discountPercent || 40}% OFF
                  </span>
                </>
              )}
            </div>

            <p style={{ margin: '0 0 16px 0', color: textMuted, fontSize: '0.88rem', lineHeight: '1.5' }}>
              {product.description}
            </p>

            {/* Finish Selection */}
            <div style={{ marginBottom: '18px' }}>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>
                Selected Finish / Polish:
              </label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {['Natural Honey Teak Wax', 'Rich Dark Walnut Gloss', 'Matte Teak Organic Oil', 'Rustic Distressed'].map((fin) => (
                  <button
                    key={fin}
                    type="button"
                    onClick={() => setSelectedFinish(fin)}
                    style={{
                      background: selectedFinish === fin ? '#8B4513' : darkMode ? '#0f172a' : '#f8fafc',
                      color: selectedFinish === fin ? '#fff' : textMain,
                      border: `1.5px solid ${selectedFinish === fin ? '#8B4513' : borderCol}`,
                      padding: '6px 12px', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer'
                    }}
                  >
                    {fin}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Modifier */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', border: `1.5px solid ${borderCol}`, borderRadius: '10px', overflow: 'hidden' }}>
                <button
                  type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{ width: '36px', height: '36px', background: 'transparent', border: 'none', color: textMain, fontWeight: 700, cursor: 'pointer' }}
                >-</button>
                <span style={{ width: '40px', textAlign: 'center', fontWeight: 700, color: textMain, fontSize: '0.9rem' }}>
                  {quantity}
                </span>
                <button
                  type="button" onClick={() => setQuantity(quantity + 1)}
                  style={{ width: '36px', height: '36px', background: 'transparent', border: 'none', color: textMain, fontWeight: 700, cursor: 'pointer' }}
                >+</button>
              </div>

              <span style={{ fontSize: '0.8rem', color: '#16a34a', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                <FiCheckCircle size={14} /> In Stock (Ready for Dispatch)
              </span>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '10px' }}>
              <button
                onClick={() => {
                  if (onAddToCart) onAddToCart(product, quantity);
                  onClose();
                }}
                style={{
                  background: darkMode ? '#0f172a' : '#f8fafc',
                  border: `2px solid #8B4513`, borderRadius: '12px',
                  padding: '12px', color: '#8B4513', fontWeight: 700,
                  fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                }}
              >
                <FiShoppingBag size={18} /> Add to Cart
              </button>

              <button
                onClick={() => {
                  if (onBuyNow) onBuyNow(product, quantity);
                  onClose();
                }}
                style={{
                  background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                  border: 'none', borderRadius: '12px',
                  padding: '12px', color: '#fff', fontWeight: 700,
                  fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  boxShadow: '0 4px 14px rgba(139,69,19,0.3)'
                }}
              >
                <FiZap size={18} /> Buy Now
              </button>

              <button
                onClick={() => onToggleWishlist && onToggleWishlist(product.id)}
                style={{
                  width: '48px', height: '48px', borderRadius: '12px',
                  background: isWishlisted ? 'rgba(239,68,68,0.1)' : (darkMode ? '#0f172a' : '#f8fafc'),
                  border: `1.5px solid ${isWishlisted ? '#ef4444' : borderCol}`,
                  color: isWishlisted ? '#ef4444' : textMuted,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
                }}
                title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
              >
                <FiHeart size={20} fill={isWishlisted ? '#ef4444' : 'none'} />
              </button>
            </div>
          </div>
        </div>

        {/* Tab Navigation: Specs, Craftsmanship, Wood Care, Customer Reviews */}
        <div style={{ borderTop: `1px solid ${borderCol}`, paddingTop: '20px' }}>
          <div style={{ display: 'flex', gap: '8px', borderBottom: `1px solid ${borderCol}`, paddingBottom: '12px', marginBottom: '20px', overflowX: 'auto' }}>
            {[
              { id: 'specs', label: '📐 Specifications & Dimensions' },
              { id: 'craft', label: '🪵 Craftsmanship & Timber Origin' },
              { id: 'care', label: '✨ Wood Care & Polish Guide' },
              { id: 'reviews', label: '⭐ Customer Reviews (320)' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  background: activeTab === tab.id ? '#8B4513' : 'transparent',
                  color: activeTab === tab.id ? '#fff' : textMuted,
                  border: 'none', padding: '8px 16px', borderRadius: '8px',
                  fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer', whiteSpace: 'nowrap'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Contents */}
          {activeTab === 'specs' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px', fontSize: '0.85rem' }}>
              <div style={{ background: darkMode ? '#0f172a' : '#f8fafc', padding: '14px', borderRadius: '10px' }}>
                <span style={{ color: textMuted, fontSize: '0.75rem', display: 'block' }}>DIMENSIONS</span>
                <strong style={{ color: textMain }}>{product.dimensions || 'Standard Ergonomic Size'}</strong>
              </div>
              <div style={{ background: darkMode ? '#0f172a' : '#f8fafc', padding: '14px', borderRadius: '10px' }}>
                <span style={{ color: textMuted, fontSize: '0.75rem', display: 'block' }}>PRIMARY TIMBER</span>
                <strong style={{ color: textMain }}>{product.woodType}</strong>
              </div>
              <div style={{ background: darkMode ? '#0f172a' : '#f8fafc', padding: '14px', borderRadius: '10px' }}>
                <span style={{ color: textMuted, fontSize: '0.75rem', display: 'block' }}>MOISTURE CONTENT</span>
                <strong style={{ color: textMain }}>8% - 10% (Kiln Dried)</strong>
              </div>
              <div style={{ background: darkMode ? '#0f172a' : '#f8fafc', padding: '14px', borderRadius: '10px' }}>
                <span style={{ color: textMuted, fontSize: '0.75rem', display: 'block' }}>WARRANTY</span>
                <strong style={{ color: textMain }}>{product.warranty || '10-Year Woodenzon Warranty'}</strong>
              </div>
            </div>
          )}

          {activeTab === 'craft' && (
            <div style={{ color: textMuted, fontSize: '0.88rem', lineHeight: '1.6' }}>
              <h4 style={{ color: textMain, margin: '0 0 8px 0' }}>The Woodenzon Hand-Jointed Heritage</h4>
              <p>Every piece is carved from seasoned solid hardwood timber. No chipboards, hollow particle fillers, or synthetic veneers are ever utilized. Structural joins are crafted using traditional mortise-and-tenon and dovetail interlocking woodwork, capable of lasting for generations.</p>
            </div>
          )}

          {activeTab === 'care' && (
            <div style={{ color: textMuted, fontSize: '0.88rem', lineHeight: '1.6' }}>
              <h4 style={{ color: textMain, margin: '0 0 8px 0' }}>Natural Wood Conditioning Instructions</h4>
              <ul style={{ paddingLeft: '20px', margin: 0 }}>
                <li>Dust weekly using a soft microfiber cloth.</li>
                <li>Avoid placing directly in front of heating blowers or continuous dampness.</li>
                <li>Apply natural beeswax or organic linseed polish once every 6 months to maintain radiant natural wood sheen.</li>
              </ul>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div>
              {reviewSubmitted && (
                <div style={{ background: '#dcfce7', color: '#166534', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontWeight: 600 }}>
                  ✓ Thank you! Your verified review has been published.
                </div>
              )}

              <form onSubmit={handleReviewSubmit} style={{ marginBottom: '24px', background: darkMode ? '#0f172a' : '#f8fafc', padding: '16px', borderRadius: '12px' }}>
                <h5 style={{ margin: '0 0 10px 0', color: textMain }}>Leave a Verified Review:</h5>
                <textarea
                  rows={2} required value={userReview} onChange={(e) => setUserReview(e.target.value)}
                  placeholder="Share your feedback on the wood grain, weight, and finish..."
                  style={{
                    width: '100%', padding: '10px', borderRadius: '8px',
                    border: `1.5px solid ${borderCol}`, background: cardBg,
                    color: textMain, fontSize: '0.85rem', outline: 'none', marginBottom: '10px'
                  }}
                />
                <button
                  type="submit"
                  style={{
                    background: '#8B4513', color: '#fff', border: 'none',
                    padding: '8px 18px', borderRadius: '8px', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer'
                  }}
                >
                  Submit Review
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
