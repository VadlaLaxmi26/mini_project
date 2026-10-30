import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../App';
import {
  FiCheckCircle, FiTruck, FiCreditCard, FiMapPin, FiX,
  FiShoppingBag, FiShield, FiTag, FiCheck, FiArrowRight
} from 'react-icons/fi';
import confetti from 'canvas-confetti';

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems = [],
  onClearCart,
  setActiveMenu,
  onSelectTrackOrder,
  darkMode
}) {
  if (!isOpen) return null;

  const { auth } = useContext(AuthContext);

  const [step, setStep] = useState(1); // 1: Address, 2: Delivery, 3: Payment, 4: Review & Pay, 5: Success
  const [selectedAddressId, setSelectedAddressId] = useState(1);
  const [deliveryOption, setDeliveryOption] = useState('whiteglove'); // 'standard' | 'whiteglove' | 'express'
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' | 'upi' | 'wallet' | 'cod'
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [confirmedOrderId, setConfirmedOrderId] = useState('');
  const [placingOrder, setPlacingOrder] = useState(false);

  const addresses = [
    {
      id: 1,
      label: 'Home',
      recipient: auth?.user ? `${auth.user.first_name || ''} ${auth.user.last_name || ''}`.trim() : 'Customer',
      phone: auth?.user?.phone || '+91 98765 43210',
      detail: 'Flat 402, Oakwood Residences, 12th Main, Indiranagar, Bengaluru - 560038'
    },
    {
      id: 2,
      label: 'Office',
      recipient: auth?.user ? `${auth.user.first_name || ''} ${auth.user.last_name || ''}`.trim() : 'Customer',
      phone: auth?.user?.phone || '+91 98765 43210',
      detail: 'Suite 304, Timber Tower, Outer Ring Road, Bellandur, Bengaluru - 560103'
    }
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  const shippingCharge = deliveryOption === 'standard' ? 0 : deliveryOption === 'whiteglove' ? 499 : 999;
  const gstTax = Math.round(subtotal * 0.18);
  const grandTotal = Math.max(0, subtotal + shippingCharge + gstTax - appliedDiscount);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError('');
    const code = couponCode.trim().toUpperCase();
    if (code === 'WOODENZON20' || code === 'WOODENZON20') {
      const disc = Math.round(subtotal * 0.20);
      setAppliedDiscount(disc);
    } else if (code === 'WOODENZON500' || code === 'WELCOME500') {
      setAppliedDiscount(500);
    } else if (code === 'TIMBER15') {
      const disc = Math.round(subtotal * 0.15);
      setAppliedDiscount(disc);
    } else {
      setCouponError('Invalid coupon code. Try WOODENZON20, TIMBER15, or WOODENZON500.');
    }
  };

  const handlePlaceOrder = () => {
    setPlacingOrder(true);

    const newOrderId = `WDZ-${Math.floor(10000 + Math.random() * 90000)}`;
    setConfirmedOrderId(newOrderId);

    // Save order into localStorage for My Orders & Tracking
    const selectedAddr = addresses.find(a => a.id === selectedAddressId) || addresses[0];
    const newOrderRecord = {
      id: newOrderId,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: 'Placed',
      paymentStatus: paymentMethod === 'cod' ? 'Cash on Delivery (Pending)' : 'Paid (Online 256-Bit SSL)',
      paymentMethod: paymentMethod.toUpperCase(),
      shippingAddress: selectedAddr.detail,
      estimatedDelivery: '4 Business Days (White-Glove Assembled)',
      trackingNumber: `TRK-${newOrderId.slice(-5)}-BLUEDART`,
      courier: 'BlueDart Timber Logistics',
      totalAmount: grandTotal,
      items: cartItems.map(item => ({
        id: item.id,
        title: item.title,
        woodType: item.woodType || 'Solid Teak Wood',
        finish: item.finish || 'Natural Honey Polish',
        quantity: item.quantity || 1,
        price: item.price,
        image: item.image
      }))
    };

    try {
      const savedOrders = localStorage.getItem('woodenzon_customer_orders');
      const ordersList = savedOrders ? JSON.parse(savedOrders) : [];
      localStorage.setItem('woodenzon_customer_orders', JSON.stringify([newOrderRecord, ...ordersList]));
    } catch (e) {}

    setTimeout(() => {
      setPlacingOrder(false);
      setStep(5);
      if (onClearCart) onClearCart();

      // Trigger Celebration Confetti
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#8B4513', '#D2691E', '#f59e0b', '#22c55e']
        });
      } catch (e) {}
    }, 1200);
  };

  const cardBg = darkMode ? '#1e293b' : '#ffffff';
  const borderCol = darkMode ? '#334155' : '#e2e8f0';
  const textMain = darkMode ? '#f8fafc' : '#1e293b';
  const textMuted = darkMode ? '#94a3b8' : '#64748b';

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)',
      zIndex: 1200, display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px', backdropFilter: 'blur(6px)'
    }}>
      <div style={{
        background: cardBg, border: `1px solid ${borderCol}`,
        borderRadius: '24px', width: '100%', maxWidth: '850px',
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
            cursor: 'pointer'
          }}
        >
          <FiX size={20} />
        </button>

        {/* Stepper Progress Bar (Steps 1 to 4) */}
        {step < 5 && (
          <div style={{ marginBottom: '28px' }}>
            <h2 style={{ margin: '0 0 6px 0', fontSize: '1.4rem', fontWeight: 800, color: textMain, display: 'flex', alignItems: 'center', gap: '8px' }}>
              🪵 Woodenzon Seamless Multi-Step Checkout
            </h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '16px' }}>
              {[
                { s: 1, label: '1. Shipping' },
                { s: 2, label: '2. Delivery Speed' },
                { s: 3, label: '3. Payment' },
                { s: 4, label: '4. Summary' }
              ].map((st) => (
                <div key={st.s} style={{ flex: 1, textAlign: 'center' }}>
                  <div style={{
                    height: '4px', borderRadius: '2px',
                    background: step >= st.s ? '#8B4513' : borderCol,
                    marginBottom: '6px'
                  }} />
                  <span style={{ fontSize: '0.72rem', fontWeight: step === st.s ? 800 : 600, color: step === st.s ? '#8B4513' : textMuted }}>
                    {st.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 1: Address Selection */}
        {step === 1 && (
          <div>
            <h3 style={{ margin: '0 0 16px 0', color: textMain, fontSize: '1.1rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FiMapPin color="#8B4513" /> Select Delivery Address
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  onClick={() => setSelectedAddressId(addr.id)}
                  style={{
                    background: selectedAddressId === addr.id ? 'rgba(139,69,19,0.06)' : darkMode ? '#0f172a' : '#f8fafc',
                    border: `2px solid ${selectedAddressId === addr.id ? '#8B4513' : borderCol}`,
                    borderRadius: '14px', padding: '18px', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '14px'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <span style={{ background: '#8B4513', color: '#fff', padding: '2px 8px', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 800 }}>
                        {addr.label}
                      </span>
                      <strong style={{ color: textMain, fontSize: '0.95rem' }}>{addr.recipient}</strong>
                    </div>
                    <p style={{ margin: 0, color: textMuted, fontSize: '0.85rem' }}>{addr.detail}</p>
                  </div>
                  <div style={{
                    width: '20px', height: '20px', borderRadius: '50%',
                    border: `2px solid ${selectedAddressId === addr.id ? '#8B4513' : borderCol}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: selectedAddressId === addr.id ? '#8B4513' : 'transparent'
                  }}>
                    {selectedAddressId === addr.id && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fff' }} />}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setStep(2)}
                style={{
                  background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                  color: '#fff', border: 'none', padding: '12px 28px', borderRadius: '12px',
                  fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                Proceed to Delivery Speed <FiArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Delivery Speed */}
        {step === 2 && (
          <div>
            <h3 style={{ margin: '0 0 16px 0', color: textMain, fontSize: '1.1rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FiTruck color="#8B4513" /> Choose Freight & Assembly Option
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
              {[
                { id: 'whiteglove', title: 'White-Glove Assembled Delivery (Recommended)', fee: 499, desc: 'Includes room-of-choice placement, uncrating, full carpenter assembly & debris cleanup.' },
                { id: 'standard', title: 'Standard Freight Delivery', fee: 0, desc: 'Curbside delivery in heavy shock-proof wooden crates (self-assembly required).' },
                { id: 'express', title: 'Express 48-Hour Priority Freight', fee: 999, desc: 'Fast-tracked delivery via air-conditioned timber transport fleet.' }
              ].map((opt) => (
                <div
                  key={opt.id}
                  onClick={() => setDeliveryOption(opt.id)}
                  style={{
                    background: deliveryOption === opt.id ? 'rgba(139,69,19,0.06)' : darkMode ? '#0f172a' : '#f8fafc',
                    border: `2px solid ${deliveryOption === opt.id ? '#8B4513' : borderCol}`,
                    borderRadius: '14px', padding: '18px', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '14px'
                  }}
                >
                  <div>
                    <h4 style={{ margin: '0 0 4px 0', color: textMain, fontSize: '0.95rem', fontWeight: 700 }}>{opt.title}</h4>
                    <p style={{ margin: 0, color: textMuted, fontSize: '0.8rem' }}>{opt.desc}</p>
                  </div>
                  <strong style={{ color: opt.fee === 0 ? '#16a34a' : '#8B4513', fontSize: '1rem', whiteSpace: 'nowrap' }}>
                    {opt.fee === 0 ? 'FREE' : `+ ₹${opt.fee}`}
                  </strong>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button
                onClick={() => setStep(1)}
                style={{ background: 'transparent', border: `1px solid ${borderCol}`, padding: '10px 20px', borderRadius: '10px', color: textMuted, fontWeight: 600, cursor: 'pointer' }}
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                style={{
                  background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                  color: '#fff', border: 'none', padding: '12px 28px', borderRadius: '12px',
                  fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                Proceed to Payment <FiArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Payment Method */}
        {step === 3 && (
          <div>
            <h3 style={{ margin: '0 0 16px 0', color: textMain, fontSize: '1.1rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FiCreditCard color="#8B4513" /> Select Payment Method
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginBottom: '24px' }}>
              {[
                { id: 'card', title: 'Credit / Debit Card', icon: '💳', desc: 'Visa, Mastercard, RuPay' },
                { id: 'upi', title: 'UPI Instant', icon: '⚡', desc: 'Google Pay, PhonePe, Paytm' },
                { id: 'wallet', title: 'Woodenzon Wallet (₹2,500)', icon: '🪵', desc: 'Instant 1-Click Checkout' },
                { id: 'cod', title: 'Cash on Delivery', icon: '💵', desc: 'Pay at Doorstep after Assembly' }
              ].map((p) => (
                <div
                  key={p.id}
                  onClick={() => setPaymentMethod(p.id)}
                  style={{
                    background: paymentMethod === p.id ? 'rgba(139,69,19,0.06)' : darkMode ? '#0f172a' : '#f8fafc',
                    border: `2px solid ${paymentMethod === p.id ? '#8B4513' : borderCol}`,
                    borderRadius: '14px', padding: '18px', cursor: 'pointer', textAlign: 'center'
                  }}
                >
                  <div style={{ fontSize: '1.8rem', marginBottom: '6px' }}>{p.icon}</div>
                  <h4 style={{ margin: '0 0 2px 0', color: textMain, fontSize: '0.9rem', fontWeight: 700 }}>{p.title}</h4>
                  <p style={{ margin: 0, color: textMuted, fontSize: '0.75rem' }}>{p.desc}</p>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button
                onClick={() => setStep(2)}
                style={{ background: 'transparent', border: `1px solid ${borderCol}`, padding: '10px 20px', borderRadius: '10px', color: textMuted, fontWeight: 600, cursor: 'pointer' }}
              >
                Back
              </button>
              <button
                onClick={() => setStep(4)}
                style={{
                  background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                  color: '#fff', border: 'none', padding: '12px 28px', borderRadius: '12px',
                  fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                Review & Confirm Order <FiArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Order Summary, Coupons & Final Confirmation */}
        {step === 4 && (
          <div>
            <h3 style={{ margin: '0 0 16px 0', color: textMain, fontSize: '1.1rem', fontWeight: 800 }}>
              Order Review & Summary
            </h3>

            {/* Items Overview */}
            <div style={{ maxHeight: '160px', overflowY: 'auto', marginBottom: '20px', border: `1px solid ${borderCol}`, borderRadius: '12px', padding: '12px' }}>
              {cartItems.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <img src={item.image} alt="" style={{ width: '40px', height: '40px', borderRadius: '6px', objectFit: 'cover' }} />
                    <div>
                      <strong style={{ color: textMain, fontSize: '0.85rem' }}>{item.title}</strong>
                      <span style={{ display: 'block', fontSize: '0.72rem', color: textMuted }}>Qty: {item.quantity || 1}</span>
                    </div>
                  </div>
                  <span style={{ fontWeight: 700, color: '#8B4513', fontSize: '0.88rem' }}>
                    ₹{(item.price * (item.quantity || 1)).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            {/* Coupon Code Box */}
            <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              <input
                type="text" value={couponCode} onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Promo Code (e.g. WOODENZON20)"
                style={{
                  flex: 1, padding: '10px 14px', borderRadius: '10px',
                  border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                  color: textMain, fontSize: '0.85rem', outline: 'none'
                }}
              />
              <button
                type="submit"
                style={{
                  background: '#8B4513', color: '#fff', border: 'none',
                  padding: '10px 20px', borderRadius: '10px', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer'
                }}
              >
                Apply Coupon
              </button>
            </form>

            {couponError && <p style={{ color: '#ef4444', fontSize: '0.78rem', margin: '0 0 12px 0' }}>{couponError}</p>}
            {appliedDiscount > 0 && <p style={{ color: '#16a34a', fontSize: '0.78rem', margin: '0 0 12px 0', fontWeight: 700 }}>✓ Applied: ₹{appliedDiscount.toLocaleString('en-IN')} discount</p>}

            {/* Cost Breakdown */}
            <div style={{ background: darkMode ? '#0f172a' : '#f8fafc', padding: '16px', borderRadius: '12px', fontSize: '0.85rem', marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ color: textMuted }}>Items Subtotal:</span>
                <span style={{ color: textMain }}>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ color: textMuted }}>Freight & Assembly:</span>
                <span style={{ color: textMain }}>{shippingCharge === 0 ? 'FREE' : `₹${shippingCharge}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ color: textMuted }}>Estimated 18% GST:</span>
                <span style={{ color: textMain }}>₹{gstTax.toLocaleString('en-IN')}</span>
              </div>
              {appliedDiscount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', color: '#16a34a', fontWeight: 700 }}>
                  <span>Discount Applied:</span>
                  <span>- ₹{appliedDiscount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: `1.5px solid ${borderCol}`, paddingTop: '10px', marginTop: '6px' }}>
                <strong style={{ fontSize: '1.05rem', color: textMain }}>Final Total:</strong>
                <strong style={{ fontSize: '1.25rem', color: '#8B4513' }}>₹{grandTotal.toLocaleString('en-IN')}.00</strong>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button
                onClick={() => setStep(3)}
                style={{ background: 'transparent', border: `1px solid ${borderCol}`, padding: '10px 20px', borderRadius: '10px', color: textMuted, fontWeight: 600, cursor: 'pointer' }}
              >
                Back
              </button>
              <button
                onClick={handlePlaceOrder}
                disabled={placingOrder}
                style={{
                  background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                  color: '#fff', border: 'none', padding: '12px 32px', borderRadius: '12px',
                  fontWeight: 800, fontSize: '0.95rem', cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(139,69,19,0.35)'
                }}
              >
                {placingOrder ? 'Processing...' : 'Place Order & Pay Securely'}
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: Order Placed Confetti Success */}
        {step === 5 && (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{
              width: '80px', height: '80px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #16a34a, #15803d)',
              color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 16px auto', boxShadow: '0 8px 24px rgba(22,163,74,0.3)'
            }}>
              <FiCheck size={40} />
            </div>

            <span style={{ background: 'rgba(22,163,74,0.1)', color: '#16a34a', padding: '4px 12px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 800 }}>
              Order Confirmed & Placed!
            </span>

            <h2 style={{ margin: '12px 0 6px 0', fontSize: '1.6rem', fontWeight: 800, color: textMain }}>
              Thank You For Your Woodcraft Order!
            </h2>

            <p style={{ margin: '0 0 20px 0', color: textMuted, fontSize: '0.9rem' }}>
              Order ID: <strong style={{ color: '#8B4513' }}>#{confirmedOrderId}</strong> • A confirmation email & tax receipt have been sent.
            </p>

            <div style={{
              background: darkMode ? '#0f172a' : '#f8fafc',
              border: `1px solid ${borderCol}`, borderRadius: '14px',
              padding: '16px', maxWidth: '450px', margin: '0 auto 24px auto',
              fontSize: '0.85rem', color: textMuted, textAlign: 'left'
            }}>
              <p style={{ margin: '0 0 4px 0' }}>🚚 <strong>Estimated Delivery:</strong> 4 Business Days (White-Glove Assembled)</p>
              <p style={{ margin: 0 }}>📍 <strong>Delivering To:</strong> Indiranagar, Bengaluru</p>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                onClick={() => {
                  onClose();
                  if (onSelectTrackOrder) onSelectTrackOrder(confirmedOrderId);
                  if (setActiveMenu) setActiveMenu('tracking');
                }}
                style={{
                  background: 'linear-gradient(135deg, #0284c7, #0369a1)',
                  color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '12px',
                  fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                <FiTruck size={16} /> Track Order Live
              </button>

              <button
                onClick={() => {
                  onClose();
                  if (setActiveMenu) setActiveMenu('orders');
                }}
                style={{
                  background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                  color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '12px',
                  fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                <FiShoppingBag size={16} /> View in My Orders
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
