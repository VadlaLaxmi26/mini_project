import { useState, useEffect } from 'react';
import { cartAPI } from '../../services/api';
import {
  FiShoppingCart, FiTrash2, FiPlus, FiMinus, FiPackage,
  FiTruck, FiCheckCircle, FiTag, FiMapPin, FiArrowRight
} from 'react-icons/fi';

const WOOD_OPTIONS = ['Burmese Teak', 'Sheesham', 'White Oak', 'Mahogany', 'Plywood', 'Pine', 'Rosewood'];
const FINISH_OPTIONS = ['Melamine Glossy', 'Matte', 'Semi-Gloss', 'PU Finish', 'Natural Wax', 'Lacquer'];

function CartPage({
  darkMode,
  setActiveMenu,
  cartItems: propCartItems,
  onUpdateQuantity: propUpdateQty,
  onRemoveItem: propRemoveItem,
  onClearCart: propClearCart,
  onProceedToCheckout
}) {
  const [internalCartItems, setInternalCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [address, setAddress] = useState('');
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);

  const cartItems = propCartItems !== undefined ? propCartItems : internalCartItems;


  const fetchCart = async () => {
    try {
      const res = await cartAPI.getCart();
      setCartItems(Array.isArray(res.data) ? res.data : (res.data?.results || []));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCart(); }, []);

  const handleQtyChange = async (item, delta) => {
    const newQty = Math.max(1, item.quantity + delta);
    try {
      await cartAPI.updateCartItem(item.id, { quantity: newQty, price: item.price });
      setCartItems(cartItems.map(c => c.id === item.id ? { ...c, quantity: newQty } : c));
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemove = async (id) => {
    if (!window.confirm('Remove this item from cart?')) return;
    try {
      await cartAPI.removeFromCart(id);
      setCartItems(cartItems.filter(c => c.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleApplyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'WOODENZON10') {
      setCouponApplied(true);
      alert('Coupon WOODENZON10 applied! 10% discount unlocked.');
    } else {
      alert('Invalid coupon code. Try WOODENZON10.');
    }
  };

  const subtotal = cartItems.reduce((s, i) => s + parseFloat(i.price) * i.quantity, 0);
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const gst = Math.round((subtotal - discount) * 0.18);
  const shipping = subtotal > 20000 ? 0 : 999;
  const total = subtotal - discount + gst + shipping;

  const handleCheckout = async () => {
    if (!address.trim()) {
      alert('Please enter your delivery address before checkout.');
      return;
    }
    setCheckoutLoading(true);
    try {
      const res = await cartAPI.checkout({ address });
      alert(`🎉 Order placed successfully! ${res.data.message}`);
      setCartItems([]);
      setShowCheckoutForm(false);
      if (setActiveMenu) setActiveMenu('bookings');
    } catch (err) {
      console.error(err);
      alert('Checkout failed. Please try again.');
    } finally {
      setCheckoutLoading(false);
    }
  };

  const bg = darkMode ? '#0f172a' : '#f1f5f9';
  const card = darkMode ? '#1e293b' : '#fff';
  const border = darkMode ? '#334155' : '#e2e8f0';
  const text = darkMode ? '#f1f5f9' : '#1e293b';
  const muted = darkMode ? '#94a3b8' : '#64748b';

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh', flexDirection: 'column', gap: '12px' }}>
        <div style={{ width: '40px', height: '40px', border: '4px solid #f1f5f9', borderTop: '4px solid #8B4513', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <p style={{ color: muted }}>Loading your cart...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '28px', background: bg, minHeight: '100%', fontFamily: "'Inter', sans-serif" }}>
      {/* Page Header */}
      <div style={{ marginBottom: '28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 900, color: text, display: 'flex', alignItems: 'center', gap: '10px', margin: 0 }}>
            <FiShoppingCart style={{ color: '#8B4513' }} /> Cart Bag
            {cartItems.length > 0 && (
              <span style={{ background: '#8B4513', color: '#fff', fontSize: '0.75rem', fontWeight: 800, borderRadius: '20px', padding: '2px 10px' }}>
                {cartItems.length} item{cartItems.length !== 1 ? 's' : ''}
              </span>
            )}
          </h1>
          <p style={{ color: muted, fontSize: '0.85rem', margin: '6px 0 0' }}>Your premium wood furniture selections, ready for bespoke crafting.</p>
        </div>
        <button
          onClick={() => setActiveMenu && setActiveMenu('catalog')}
          style={{ background: '#8B4513', color: '#fff', border: 'none', borderRadius: '10px', padding: '10px 20px', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <FiArrowRight /> Continue Shopping
        </button>
      </div>

      {cartItems.length === 0 ? (
        <div style={{ background: card, border: `1px solid ${border}`, borderRadius: '20px', padding: '80px 24px', textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🛒</div>
          <h3 style={{ color: text, fontWeight: 800, fontSize: '1.3rem' }}>Your Cart is Empty</h3>
          <p style={{ color: muted, fontSize: '0.9rem', maxWidth: '360px', margin: '8px auto 24px' }}>
            Browse our 560+ artisan wood products and add your favorites to the cart.
          </p>
          <button
            onClick={() => setActiveMenu && setActiveMenu('catalog')}
            style={{ background: 'linear-gradient(135deg, #8B4513, #D2691E)', color: '#fff', border: 'none', borderRadius: '12px', padding: '12px 28px', fontWeight: 800, fontSize: '0.9rem', cursor: 'pointer' }}
          >
            🛋️ Browse Catalog
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '24px', alignItems: 'start' }}>
          {/* Left: Cart Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Trust Badges */}
            <div style={{ background: card, border: `1px solid ${border}`, borderRadius: '14px', padding: '14px 20px', display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
              {[
                { icon: '🛡', label: 'Quality Assured' },
                { icon: '🚚', label: 'Free Delivery on ₹20,000+' },
                { icon: '🔨', label: 'Bespoke Craftsmanship' },
                { icon: '↩️', label: '30-Day Returns' }
              ].map(b => (
                <div key={b.label} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', fontWeight: 600, color: muted }}>
                  <span style={{ fontSize: '1rem' }}>{b.icon}</span> {b.label}
                </div>
              ))}
            </div>

            {/* Item cards */}
            {cartItems.map(item => {
              const f = item.furniture_details || {};
              const lineTotal = parseFloat(item.price) * item.quantity;
              const categoryIcons = { 'Living Room': '🛋️', 'Bedroom': '🛏️', 'Kitchen': '🍳', 'Dining': '🍽️', 'Office': '💼', 'Outdoor': '🌿' };
              const icon = categoryIcons[f.category_name] || '🪑';

              return (
                <div key={item.id} style={{ background: card, border: `1px solid ${border}`, borderRadius: '16px', padding: '20px', display: 'flex', gap: '20px', position: 'relative' }}>
                  {/* Product image */}
                  <div style={{ width: '120px', height: '120px', borderRadius: '12px', overflow: 'hidden', flexShrink: 0, background: darkMode ? '#0f172a' : '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {f.image_url ? (
                      <img src={f.image_url} alt={f.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <span style={{ fontSize: '3rem' }}>{icon}</span>
                    )}
                  </div>

                  {/* Details */}
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#8B4513', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 4px' }}>
                      {f.category_name || 'Furniture'}
                    </p>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: text, margin: '0 0 10px' }}>{f.name || 'Custom Product'}</h4>

                    {/* Config Pills */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
                      {item.wood_type && (
                        <span style={{ fontSize: '0.72rem', background: '#f0fdf4', color: '#15803d', padding: '3px 10px', borderRadius: '20px', fontWeight: 600, border: '1px solid #bbf7d0' }}>
                          🪵 {item.wood_type}
                        </span>
                      )}
                      {item.finishing && (
                        <span style={{ fontSize: '0.72rem', background: '#eff6ff', color: '#1d4ed8', padding: '3px 10px', borderRadius: '20px', fontWeight: 600, border: '1px solid #bfdbfe' }}>
                          ✨ {item.finishing}
                        </span>
                      )}
                      {item.custom_dimensions && (
                        <span style={{ fontSize: '0.72rem', background: '#fdf4ff', color: '#7c3aed', padding: '3px 10px', borderRadius: '20px', fontWeight: 600, border: '1px solid #e9d5ff' }}>
                          📏 {item.custom_dimensions}
                        </span>
                      )}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                      {/* Quantity control */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0', border: `1px solid ${border}`, borderRadius: '10px', overflow: 'hidden' }}>
                        <button
                          onClick={() => handleQtyChange(item, -1)}
                          style={{ padding: '8px 14px', background: 'transparent', border: 'none', cursor: 'pointer', color: '#8B4513', fontSize: '1rem', fontWeight: 700 }}
                        >
                          <FiMinus size={14} />
                        </button>
                        <span style={{ padding: '8px 16px', fontWeight: 800, color: text, borderLeft: `1px solid ${border}`, borderRight: `1px solid ${border}`, fontSize: '0.9rem' }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleQtyChange(item, 1)}
                          style={{ padding: '8px 14px', background: 'transparent', border: 'none', cursor: 'pointer', color: '#8B4513', fontSize: '1rem', fontWeight: 700 }}
                        >
                          <FiPlus size={14} />
                        </button>
                      </div>

                      {/* Line total */}
                      <span style={{ fontSize: '1.2rem', fontWeight: 900, color: '#8B4513' }}>
                        ₹{lineTotal.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  {/* Remove button */}
                  <button
                    onClick={() => handleRemove(item.id)}
                    style={{ position: 'absolute', top: '16px', right: '16px', background: 'rgba(239,68,68,0.08)', border: 'none', borderRadius: '8px', padding: '8px', cursor: 'pointer', color: '#ef4444', display: 'flex', alignItems: 'center' }}
                    title="Remove Item"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right: Order Summary */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'sticky', top: '20px' }}>
            {/* Coupon */}
            <div style={{ background: card, border: `1px solid ${border}`, borderRadius: '16px', padding: '20px' }}>
              <h4 style={{ color: text, fontWeight: 800, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.95rem' }}>
                <FiTag style={{ color: '#8B4513' }} /> Coupon Code
              </h4>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  value={coupon}
                  onChange={e => setCoupon(e.target.value)}
                  placeholder="Enter code (e.g. WOODENZON10)"
                  style={{ flex: 1, padding: '10px 14px', border: `1px solid ${border}`, borderRadius: '8px', fontSize: '0.82rem', background: darkMode ? '#0f172a' : '#f8fafc', color: text, outline: 'none' }}
                  disabled={couponApplied}
                />
                <button
                  onClick={handleApplyCoupon}
                  disabled={couponApplied}
                  style={{ background: couponApplied ? '#22c55e' : '#8B4513', color: '#fff', border: 'none', borderRadius: '8px', padding: '10px 16px', fontWeight: 700, fontSize: '0.82rem', cursor: couponApplied ? 'default' : 'pointer' }}
                >
                  {couponApplied ? <FiCheckCircle /> : 'Apply'}
                </button>
              </div>
              {couponApplied && <p style={{ color: '#22c55e', fontSize: '0.78rem', marginTop: '8px', fontWeight: 600 }}>✓ WOODENZON10 applied — 10% off!</p>}
            </div>

            {/* Price Summary */}
            <div style={{ background: card, border: `1px solid ${border}`, borderRadius: '16px', padding: '20px' }}>
              <h4 style={{ color: text, fontWeight: 800, marginBottom: '16px', fontSize: '0.95rem' }}>Order Summary</h4>
              
              {[
                { label: `Subtotal (${cartItems.length} item${cartItems.length !== 1 ? 's' : ''})`, val: subtotal },
                { label: 'Discount', val: -discount, color: '#22c55e', hide: !discount },
                { label: 'GST (18%)', val: gst },
                { label: shipping === 0 ? 'Shipping 🎁 Free' : 'Shipping', val: shipping, color: shipping === 0 ? '#22c55e' : text }
              ].filter(r => !r.hide).map(row => (
                <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.85rem', color: row.color || muted }}>
                  <span>{row.label}</span>
                  <span style={{ fontWeight: 700 }}>
                    {row.val < 0 ? `-₹${Math.abs(row.val).toLocaleString('en-IN')}` : row.val === 0 ? 'FREE' : `₹${row.val.toLocaleString('en-IN')}`}
                  </span>
                </div>
              ))}

              <div style={{ borderTop: `2px solid ${border}`, paddingTop: '14px', marginTop: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: text, fontWeight: 800, fontSize: '1rem' }}>Total</span>
                <span style={{ color: '#8B4513', fontWeight: 900, fontSize: '1.4rem' }}>₹{total.toLocaleString('en-IN')}</span>
              </div>

              {shipping > 0 && (
                <p style={{ color: '#f59e0b', fontSize: '0.75rem', marginTop: '8px', textAlign: 'center' }}>
                  Add ₹{(20000 - subtotal).toLocaleString('en-IN')} more for free shipping!
                </p>
              )}

              {/* Delivery address */}
              <div style={{ marginTop: '16px' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 700, color: text, display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
                  <FiMapPin size={14} color="#8B4513" /> Delivery Address
                </label>
                <textarea
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  placeholder="Enter your full delivery address..."
                  rows={3}
                  style={{ width: '100%', padding: '10px', border: `1px solid ${border}`, borderRadius: '8px', fontSize: '0.82rem', background: darkMode ? '#0f172a' : '#f8fafc', color: text, outline: 'none', resize: 'none', boxSizing: 'border-box' }}
                />
              </div>

              <button
                onClick={() => {
                  if (onProceedToCheckout) {
                    onProceedToCheckout();
                  } else {
                    handleCheckout();
                  }
                }}
                disabled={checkoutLoading || (!onProceedToCheckout && !address.trim())}
                style={{
                  width: '100%', marginTop: '16px',
                  background: checkoutLoading ? '#94a3b8' : 'linear-gradient(135deg, #8B4513, #D2691E)',
                  color: '#fff', border: 'none', borderRadius: '12px', padding: '14px',
                  fontWeight: 900, fontSize: '1rem', cursor: checkoutLoading ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  boxShadow: '0 4px 14px rgba(139,69,19,0.3)'
                }}
              >
                {checkoutLoading ? (
                  <>
                    <div style={{ width: '18px', height: '18px', border: '2px solid rgba(255,255,255,0.3)', borderTop: '2px solid #fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                    Placing Order...
                  </>
                ) : (
                  <>
                    <FiCheckCircle size={18} /> Proceed to Multi-Step Checkout · ₹{total.toLocaleString('en-IN')}
                  </>
                )}
              </button>
            </div>

            {/* Delivery info */}
            <div style={{ background: card, border: `1px solid ${border}`, borderRadius: '14px', padding: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  { icon: <FiTruck size={16} color="#8B4513" />, label: 'Estimated Delivery', val: '7–14 working days' },
                  { icon: <FiPackage size={16} color="#8B4513" />, label: 'Packaging', val: 'Premium wooden crating' },
                  { icon: '🔨', label: 'Assembly', val: 'Free at your doorstep' }
                ].map(i => (
                  <div key={i.label} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span>{i.icon}</span>
                    <div>
                      <p style={{ fontSize: '0.72rem', color: muted, margin: 0, fontWeight: 600 }}>{i.label}</p>
                      <p style={{ fontSize: '0.8rem', color: text, margin: 0, fontWeight: 700 }}>{i.val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
