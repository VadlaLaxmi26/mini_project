import { useState, useContext, useEffect } from 'react';
import { FiX, FiTrash2, FiShoppingBag, FiArrowRight, FiShield, FiTag, FiCheckCircle, FiLock, FiUser, FiArrowLeft, FiAlertCircle } from 'react-icons/fi';
import { AuthContext } from '../App';
import { authAPI } from '../services/api';
import { useNavigate, Link } from 'react-router-dom';

function PublicCartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onClearCart }) {
  const { auth, login, openAuthModal } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart' | 'login_required' | 'address' | 'confirmation'
  const [addressError, setAddressError] = useState('');

  // Quick Inline Login state
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const [addressForm, setAddressForm] = useState({
    name: '',
    phone: '',
    pincode: '',
    address: '',
    paymentMethod: 'cod'
  });

  // Prepopulate address form with logged-in user details if available
  useEffect(() => {
    const savedName = localStorage.getItem('woodenzon_customer_name') || (auth?.user?.first_name ? `${auth.user.first_name} ${auth.user.last_name || ''}`.trim() : auth?.user?.username) || '';
    const savedPhone = localStorage.getItem('woodenzon_customer_phone') || auth?.user?.phone || '';
    const savedPincode = localStorage.getItem('woodenzon_pincode') || '';
    const savedAddress = localStorage.getItem('woodenzon_address') || auth?.user?.address || '';

    setAddressForm(prev => ({
      ...prev,
      name: prev.name || savedName,
      phone: prev.phone || savedPhone,
      pincode: prev.pincode || savedPincode,
      address: prev.address || savedAddress
    }));
  }, [auth]);

  // Reset checkout step when drawer opens
  useEffect(() => {
    if (isOpen && checkoutStep === 'confirmation') {
      setCheckoutStep('cart');
      setOrderSuccess(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0);
  const originalSubtotal = cartItems.reduce((acc, item) => acc + ((item.originalPrice || Math.round(item.price * 1.6)) * (item.quantity || 1)), 0);
  const mrpDiscount = originalSubtotal - subtotal;
  
  let couponDiscount = 0;
  if (appliedCoupon === 'WOODENZON500' || appliedCoupon === 'WOODENZON500') {
    couponDiscount = Math.min(500, subtotal);
  } else if (appliedCoupon === 'FESTIVE20') {
    couponDiscount = Math.round(subtotal * 0.2);
  } else if (appliedCoupon === 'WELCOME10') {
    couponDiscount = Math.round(subtotal * 0.1);
  }

  const finalTotal = Math.max(0, subtotal - couponDiscount);
  const totalSavings = mrpDiscount + couponDiscount;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError('');
    const code = couponCode.trim().toUpperCase();
    if (code === 'WOODENZON500' || code === 'WOODENZON500' || code === 'FESTIVE20' || code === 'WELCOME10') {
      setAppliedCoupon(code);
      setCouponCode('');
    } else {
      setCouponError('Invalid coupon. Try WOODENZON500, FESTIVE20 or WELCOME10');
    }
  };

  const handleProceedToCheckout = () => {
    if (auth && auth.isAuthenticated) {
      setCheckoutStep('address');
    } else {
      setCheckoutStep('login_required');
    }
  };

  const handleInlineLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    if (!loginForm.username.trim() || !loginForm.password.trim()) {
      setLoginError('Please enter both your username/email and password.');
      return;
    }

    setLoginLoading(true);
    try {
      const response = await authAPI.login(loginForm);
      const user = response.data.user;
      login(user, response.data.access);
      setCheckoutStep('address');
    } catch (err) {
      setLoginError(err.response?.data?.error || 'Invalid credentials. Please check and try again.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleRedirectToFullLogin = () => {
    sessionStorage.setItem('checkout_redirect', 'true');
    localStorage.setItem('woodenzon_reopen_cart', 'true');
    onClose();
    navigate('/login?redirect=checkout');
  };

  const handleRedirectToSignup = () => {
    sessionStorage.setItem('checkout_redirect', 'true');
    localStorage.setItem('woodenzon_reopen_cart', 'true');
    onClose();
    navigate('/signup?redirect=checkout');
  };

  const handlePlaceOrder = () => {
    setAddressError('');
    if (!addressForm.name.trim() || !addressForm.phone.trim() || !addressForm.address.trim() || !addressForm.pincode.trim()) {
      setAddressError('Delivery Address Required: Please fill in your Full Name, Phone, Pincode, and Complete Street Address.');
      return;
    }

    // Save for subsequent orders
    localStorage.setItem('woodenzon_customer_name', addressForm.name.trim());
    localStorage.setItem('woodenzon_customer_phone', addressForm.phone.trim());
    localStorage.setItem('woodenzon_pincode', addressForm.pincode.trim());
    localStorage.setItem('woodenzon_address', addressForm.address.trim());
    localStorage.setItem('woodenzon_delivery_location', `${addressForm.address.split(',')[0]} ${addressForm.pincode.trim()}`);

    setOrderSuccess(true);
    setCheckoutStep('confirmation');
    if (onClearCart) {
      setTimeout(() => {
        onClearCart();
      }, 500);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.7)',
        backdropFilter: 'blur(5px)',
        zIndex: 999999,
        display: 'flex',
        justifyContent: 'flex-end'
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#ffffff',
          width: '100%',
          maxWidth: '480px',
          height: '100%',
          boxShadow: '-10px 0 30px rgba(0, 0, 0, 0.2)',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid #f1f5f9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: '#ffffff'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {checkoutStep !== 'cart' && !orderSuccess && (
              <button
                onClick={() => setCheckoutStep('cart')}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '6px 8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: '#475569'
                }}
              >
                <FiArrowLeft size={14} /> Back
              </button>
            )}
            <div>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
                {checkoutStep === 'login_required' ? '🔒 Login Required' : checkoutStep === 'address' ? '🚚 Delivery Address' : `🛒 Cart (${cartItems.reduce((a, b) => a + (b.quantity || 1), 0)})`}
              </h2>
              <span style={{ fontSize: '0.72rem', color: auth?.isAuthenticated ? '#16a34a' : '#d97706', fontWeight: 700 }}>
                {auth?.isAuthenticated ? `✓ Logged in as ${auth.user?.username || 'Customer'}` : '🔒 Customer Login Required for Checkout'}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: '#f1f5f9',
              border: 'none',
              borderRadius: '50%',
              width: '34px',
              height: '34px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#64748b'
            }}
          >
            <FiX size={18} />
          </button>
        </div>

        {/* Body Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
          {orderSuccess && checkoutStep === 'confirmation' ? (
            <div style={{ textAlign: 'center', padding: '40px 10px' }}>
              <FiCheckCircle size={64} color="#16a34a" style={{ margin: '0 auto 16px' }} />
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
                Order Placed Successfully!
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#475569', marginBottom: '16px' }}>
                Thank you for shopping at Woodenzon. Your order ID <strong>#WDZ-{Math.floor(100000 + Math.random() * 900000)}</strong> has been confirmed.
              </p>
              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '14px', border: '1px solid #e2e8f0', textAlign: 'left', fontSize: '0.85rem', color: '#334155', marginBottom: '24px' }}>
                <div><strong>Delivery Address:</strong> {addressForm.address}</div>
                <div><strong>Estimated Arrival:</strong> Tomorrow by 9:00 PM</div>
                <div><strong>Payment:</strong> Cash / UPI on Delivery</div>
              </div>
              <button
                onClick={() => {
                  setOrderSuccess(false);
                  setCheckoutStep('cart');
                  onClose();
                }}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '12px',
                  border: 'none',
                  background: '#8B4513',
                  color: '#ffffff',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Continue Shopping
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 10px' }}>
              <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🛍️</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
                Your cart is empty
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '20px' }}>
                Explore 560+ solid wood furniture designs with up to 50% discount!
              </p>
              <button
                onClick={onClose}
                style={{
                  padding: '10px 24px',
                  borderRadius: '10px',
                  border: 'none',
                  background: '#8B4513',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  cursor: 'pointer'
                }}
              >
                Browse Furniture
              </button>
            </div>
          ) : checkoutStep === 'login_required' ? (
            <div style={{ padding: '6px 0' }}>
              {/* Card Container */}
              <div style={{
                background: '#ffffff',
                border: '1.5px solid #fed7aa',
                borderRadius: '16px',
                boxShadow: '0 8px 24px rgba(139, 69, 19, 0.08)',
                overflow: 'hidden',
                marginBottom: '16px'
              }}>
                {/* Tab Switcher Header */}
                <div style={{ display: 'flex', background: '#fcfaf7', borderBottom: '1px solid #fed7aa' }}>
                  <button
                    type="button"
                    style={{
                      flex: 1,
                      padding: '12px 14px',
                      border: 'none',
                      background: '#ffffff',
                      color: '#8B4513',
                      fontWeight: 800,
                      fontSize: '0.85rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      borderBottom: '2.5px solid #8B4513'
                    }}
                  >
                    <FiUser size={15} /> Sign In Card
                  </button>
                  <button
                    type="button"
                    onClick={handleRedirectToSignup}
                    style={{
                      flex: 1,
                      padding: '12px 14px',
                      border: 'none',
                      background: 'transparent',
                      color: '#64748b',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      cursor: 'pointer'
                    }}
                    title="Go to Registration & Email OTP Verification page"
                  >
                    📝 Sign Up (Next Page) <FiArrowRight size={14} />
                  </button>
                </div>

                {/* Card Body */}
                <div style={{ padding: '18px' }}>
                  <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: '#fef3c7', color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', fontSize: '1.2rem' }}>
                      <FiLock />
                    </div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', margin: '0 0 4px' }}>
                      Sign In to Place Order
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0, lineHeight: 1.4 }}>
                      Checkout total: <strong style={{ color: '#8B4513' }}>₹{finalTotal.toLocaleString('en-IN')}</strong> • Free Doorstep Assembly
                    </p>
                  </div>

                  {loginError && (
                    <div style={{ background: '#fee2e2', border: '1px solid #fca5a5', color: '#b91c1c', padding: '10px 12px', borderRadius: '10px', fontSize: '0.8rem', fontWeight: 600, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <FiAlertCircle size={16} /> {loginError}
                    </div>
                  )}

                  {/* Sign In Form inside Card */}
                  <form onSubmit={handleInlineLogin} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div>
                      <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155' }}>Username or Email</label>
                      <input
                        type="text"
                        placeholder="e.g. john_doe or john@gmail.com"
                        value={loginForm.username}
                        onChange={(e) => {
                          setLoginForm({ ...loginForm, username: e.target.value });
                          if (loginError) setLoginError('');
                        }}
                        required
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', marginTop: '4px', outline: 'none' }}
                      />
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155' }}>Password</label>
                        <Link to="/forgot-password" onClick={onClose} style={{ fontSize: '0.75rem', color: '#d97706', textDecoration: 'none', fontWeight: 600 }}>
                          Forgot Password?
                        </Link>
                      </div>
                      <input
                        type="password"
                        placeholder="Enter your password"
                        value={loginForm.password}
                        onChange={(e) => {
                          setLoginForm({ ...loginForm, password: e.target.value });
                          if (loginError) setLoginError('');
                        }}
                        required
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', marginTop: '4px', outline: 'none' }}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loginLoading}
                      style={{
                        width: '100%',
                        padding: '12px',
                        borderRadius: '10px',
                        border: 'none',
                        background: loginLoading ? '#94a3b8' : 'linear-gradient(135deg, #8B4513, #D2691E)',
                        color: '#ffffff',
                        fontWeight: 800,
                        fontSize: '0.92rem',
                        cursor: loginLoading ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        marginTop: '4px',
                        boxShadow: '0 4px 12px rgba(139, 69, 19, 0.25)'
                      }}
                    >
                      {loginLoading ? 'Authenticating...' : `Sign In & Proceed to Address (₹${finalTotal.toLocaleString('en-IN')})`}
                    </button>
                  </form>
                </div>
              </div>

              {/* Alternative Options */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '0 4px' }}>
                <button
                  type="button"
                  onClick={() => openAuthModal ? openAuthModal('signup') : handleRedirectToSignup()}
                  style={{
                    width: '100%',
                    padding: '11px',
                    borderRadius: '10px',
                    border: '1.5px dashed #d97706',
                    background: '#fffbeb',
                    color: '#92400e',
                    fontWeight: 800,
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  ✨ Don't have an account? Sign Up with Email OTP <FiArrowRight size={14} />
                </button>

                <button
                  type="button"
                  onClick={() => openAuthModal ? openAuthModal('login') : handleRedirectToFullLogin()}
                  style={{
                    width: '100%',
                    padding: '8px',
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    background: '#f8fafc',
                    color: '#475569',
                    fontWeight: 600,
                    fontSize: '0.8rem',
                    cursor: 'pointer'
                  }}
                >
                  Open Full Pop-Up Modal Window
                </button>

                <button
                  type="button"
                  onClick={() => setCheckoutStep('cart')}
                  style={{
                    width: '100%',
                    padding: '6px',
                    border: 'none',
                    background: 'transparent',
                    color: '#8B4513',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    marginTop: '2px'
                  }}
                >
                  ← Return to Review Cart
                </button>
              </div>
            </div>
          ) : checkoutStep === 'address' ? (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                  🚚 Delivery & Shipping Details
                </h3>
                {auth?.isAuthenticated && (
                  <span style={{ fontSize: '0.75rem', color: '#16a34a', fontWeight: 700, background: '#dcfce7', padding: '2px 8px', borderRadius: '6px' }}>
                    ✓ {auth.user?.username || 'Verified'}
                  </span>
                )}
              </div>

              {addressError && (
                <div style={{ background: '#fee2e2', border: '1px solid #fca5a5', color: '#b91c1c', padding: '10px 14px', borderRadius: '10px', fontSize: '0.8rem', fontWeight: 700, marginBottom: '16px' }}>
                  ⚠️ {addressError}
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                <div>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569' }}>Full Name *</label>
                  <input
                    type="text"
                    placeholder="Enter recipient full name"
                    value={addressForm.name}
                    onChange={(e) => {
                      setAddressForm({ ...addressForm, name: e.target.value });
                      if (addressError) setAddressError('');
                    }}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', marginTop: '4px' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569' }}>Phone Number *</label>
                  <input
                    type="text"
                    placeholder="10-digit mobile number"
                    value={addressForm.phone}
                    onChange={(e) => {
                      setAddressForm({ ...addressForm, phone: e.target.value });
                      if (addressError) setAddressError('');
                    }}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', marginTop: '4px' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569' }}>Delivery Pincode *</label>
                  <input
                    type="text"
                    placeholder="6-digit postal pincode (e.g. 560001)"
                    value={addressForm.pincode}
                    onChange={(e) => {
                      setAddressForm({ ...addressForm, pincode: e.target.value });
                      if (addressError) setAddressError('');
                    }}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', marginTop: '4px' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569' }}>Complete Street Address *</label>
                  <textarea
                    rows={3}
                    placeholder="Flat / House No., Building Name, Street, Landmark, City, State"
                    value={addressForm.address}
                    onChange={(e) => {
                      setAddressForm({ ...addressForm, address: e.target.value });
                      if (addressError) setAddressError('');
                    }}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', marginTop: '4px' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569' }}>Payment Method</label>
                  <select
                    value={addressForm.paymentMethod}
                    onChange={(e) => setAddressForm({ ...addressForm, paymentMethod: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', marginTop: '4px' }}
                  >
                    <option value="cod">Cash / Pay on Delivery (UPI / Card)</option>
                    <option value="online">Online Payment (Razorpay / Cards / NetBanking)</option>
                  </select>
                </div>
              </div>
              <button
                onClick={() => setCheckoutStep('cart')}
                style={{ background: 'none', border: 'none', color: '#8B4513', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', marginBottom: '10px' }}
              >
                ← Back to Cart Items
              </button>
            </div>
          ) : (
            <div>
              {/* Cart items list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '12px',
                      borderRadius: '14px',
                      border: '1px solid #f1f5f9',
                      background: '#f8fafc'
                    }}
                  >
                    <img
                      src={item.image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300'}
                      alt={item.title || item.name}
                      style={{ width: '70px', height: '70px', borderRadius: '10px', objectFit: 'cover' }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0f172a', margin: '0 0 4px', lineHeight: 1.3 }}>
                          {item.title || item.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '2px' }}
                          title="Remove item"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '6px' }}>
                        {item.woodType || 'Solid Wood'}
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                          <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>
                            ₹{(item.price || 0).toLocaleString('en-IN')}
                          </span>
                          <span style={{ fontSize: '0.75rem', color: '#94a3b8', textDecoration: 'line-through' }}>
                            ₹{((item.originalPrice || Math.round(item.price * 1.6))).toLocaleString('en-IN')}
                          </span>
                        </div>

                        {/* Quantity switcher */}
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #cbd5e1', borderRadius: '6px', background: '#fff' }}>
                          <button
                            onClick={() => onUpdateQuantity(item.id, Math.max(1, (item.quantity || 1) - 1))}
                            style={{ padding: '2px 8px', border: 'none', background: 'transparent', cursor: 'pointer', fontWeight: 800 }}
                          >
                            -
                          </button>
                          <span style={{ padding: '2px 8px', fontSize: '0.8rem', fontWeight: 700 }}>
                            {item.quantity || 1}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, (item.quantity || 1) + 1)}
                            style={{ padding: '2px 8px', border: 'none', background: 'transparent', cursor: 'pointer', fontWeight: 800 }}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo code coupon input */}
              <div style={{ background: '#fdf8f4', border: '1px dashed #fed7aa', padding: '12px', borderRadius: '12px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 700, color: '#8B4513', marginBottom: '8px' }}>
                  <FiTag size={14} /> Apply Discount Coupon:
                </div>
                <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="e.g. WOODENZON500, FESTIVE20"
                    style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', textTransform: 'uppercase' }}
                  />
                  <button
                    type="submit"
                    style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', background: '#8B4513', color: '#fff', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
                  >
                    Apply
                  </button>
                </form>
                {appliedCoupon && (
                  <div style={{ fontSize: '0.75rem', color: '#16a34a', fontWeight: 700, marginTop: '6px' }}>
                    ✅ Coupon '{appliedCoupon}' applied successfully!
                  </div>
                )}
                {couponError && (
                  <div style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '6px' }}>
                    {couponError}
                  </div>
                )}
              </div>

              {/* Price Details Breakdown */}
              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '14px', border: '1px solid #f1f5f9' }}>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0f172a', margin: '0 0 12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Invoice & Price Summary
                </h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', color: '#475569', marginBottom: '8px' }}>
                  <span>Price ({cartItems.length} items)</span>
                  <span>₹{originalSubtotal.toLocaleString('en-IN')}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', color: '#16a34a', marginBottom: '8px' }}>
                  <span>Discount on M.R.P</span>
                  <span>- ₹{mrpDiscount.toLocaleString('en-IN')}</span>
                </div>
                {couponDiscount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', color: '#16a34a', marginBottom: '8px' }}>
                    <span>Coupon Discount ({appliedCoupon})</span>
                    <span>- ₹{couponDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', color: '#475569', marginBottom: '8px' }}>
                  <span>Delivery Charges</span>
                  <span style={{ color: '#16a34a', fontWeight: 700 }}>FREE Delivery</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', color: '#475569', marginBottom: '12px' }}>
                  <span>Carpenter Doorstep Assembly</span>
                  <span style={{ color: '#16a34a', fontWeight: 700 }}>FREE</span>
                </div>
                <div style={{ borderTop: '1px dashed #cbd5e1', paddingTop: '10px', display: 'flex', justifyContent: 'space-between', fontSize: '1rem', fontWeight: 800, color: '#0f172a' }}>
                  <span>Total Amount</span>
                  <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
                <div style={{ fontSize: '0.78rem', color: '#16a34a', fontWeight: 700, marginTop: '8px' }}>
                  🎉 You will save ₹{totalSavings.toLocaleString('en-IN')} on this order!
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Checkout Action */}
        {!orderSuccess && cartItems.length > 0 && checkoutStep !== 'login_required' && (
          <div style={{ padding: '16px 24px', borderTop: '1px solid #f1f5f9', background: '#ffffff' }}>
            {checkoutStep === 'cart' ? (
              <div>
                <button
                  onClick={handleProceedToCheckout}
                  style={{
                    width: '100%',
                    padding: '14px',
                    borderRadius: '12px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #d97706, #b45309)',
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: '1rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    boxShadow: '0 4px 12px rgba(217, 119, 6, 0.3)'
                  }}
                >
                  Proceed to Checkout • ₹{finalTotal.toLocaleString('en-IN')} <FiArrowRight size={18} />
                </button>
                {!auth?.isAuthenticated && (
                  <div style={{ textAlign: 'center', marginTop: '6px', fontSize: '0.74rem', color: '#b45309', fontWeight: 600 }}>
                    🔒 Account login required at next step
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={handlePlaceOrder}
                style={{
                  width: '100%',
                  padding: '14px',
                  borderRadius: '12px',
                  border: 'none',
                  background: '#16a34a',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: '1rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 12px rgba(22, 163, 74, 0.3)'
                }}
              >
                Confirm & Place Order (₹{finalTotal.toLocaleString('en-IN')})
              </button>
            )}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginTop: '8px', fontSize: '0.72rem', color: '#64748b' }}>
              <FiShield size={12} color="#16a34a" /> Safe & Secure 256-bit Encrypted Checkout
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PublicCartDrawer;
