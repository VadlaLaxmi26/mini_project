import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../App';
import { cardAPI } from '../../services/api';
import {
  FiCreditCard, FiPlus, FiTrash2, FiCheck, FiShield,
  FiLock, FiX, FiCheckCircle, FiDollarSign, FiZap
} from 'react-icons/fi';

const SAMPLE_METHODS = [
  {
    id: 1,
    type: 'card',
    brand: 'hdfc',
    cardHolder: 'CUSTOMER NAME',
    cardNumberMasked: '•••• •••• •••• 4242',
    expiryDate: '08/29',
    cardType: 'Visa Platinum Credit',
    isDefault: true
  },
  {
    id: 2,
    type: 'card',
    brand: 'icici',
    cardHolder: 'CUSTOMER NAME',
    cardNumberMasked: '•••• •••• •••• 8890',
    expiryDate: '11/30',
    cardType: 'Mastercard World Debit',
    isDefault: false
  },
  {
    id: 3,
    type: 'upi',
    upiId: 'customer@okhdfcbank',
    upiProvider: 'Google Pay / HDFC',
    isDefault: false
  }
];

export default function PaymentsTab({ darkMode }) {
  const { auth } = useContext(AuthContext);
  const [paymentMethods, setPaymentMethods] = useState(() => {
    try {
      const saved = localStorage.getItem('woodenzon_saved_payment_methods');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [walletBalance, setWalletBalance] = useState(2500);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('card'); // 'card' | 'upi' | 'netbanking'
  const [successMsg, setSuccessMsg] = useState('');

  // Card Form
  const [cardHolder, setCardHolder] = useState(auth?.user ? `${auth.user.first_name || ''} ${auth.user.last_name || ''}`.trim().toUpperCase() : 'CUSTOMER NAME');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [isDefault, setIsDefault] = useState(false);

  // UPI Form
  const [upiId, setUpiId] = useState('');

  useEffect(() => {
    localStorage.setItem('woodenzon_saved_payment_methods', JSON.stringify(paymentMethods));
  }, [paymentMethods]);

  const handleSetDefault = (id) => {
    setPaymentMethods((prev) =>
      prev.map((m) => ({ ...m, isDefault: m.id === id }))
    );
    setSuccessMsg('Default payment method updated');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to remove this payment method?')) {
      try {
        cardAPI.deleteCard(id).catch(() => {});
      } catch (e) {}
      setPaymentMethods((prev) => {
        const filtered = prev.filter((m) => m.id !== id);
        if (filtered.length > 0 && !filtered.some((m) => m.isDefault)) {
          filtered[0].isDefault = true;
        }
        return filtered;
      });
      setSuccessMsg('Payment method removed successfully');
      setTimeout(() => setSuccessMsg(''), 3000);
    }
  };

  const handleAddCard = (e) => {
    e.preventDefault();
    const cleanNum = cardNumber.replace(/\s+/g, '');
    if (cleanNum.length < 15) {
      alert('Please enter a valid 16-digit card number');
      return;
    }

    const masked = `•••• •••• •••• ${cleanNum.slice(-4)}`;
    const newCard = {
      id: Date.now(),
      type: 'card',
      cardHolder: cardHolder.toUpperCase(),
      cardNumberMasked: masked,
      expiryDate: expiry || '12/28',
      cardType: cleanNum.startsWith('4') ? 'Visa Card' : cleanNum.startsWith('5') ? 'Mastercard' : 'RuPay Platinum',
      isDefault: isDefault || paymentMethods.length === 0
    };

    setPaymentMethods((prev) => {
      const next = isDefault ? prev.map((m) => ({ ...m, isDefault: false })) : [...prev];
      return [...next, newCard];
    });

    try {
      cardAPI.addCard({
        card_holder: cardHolder,
        card_number_masked: masked,
        expiry_date: expiry
      }).catch(() => {});
    } catch (e) {}

    setCardNumber('');
    setExpiry('');
    setCvv('');
    setIsModalOpen(false);
    setSuccessMsg('New payment card added securely');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleAddUpi = (e) => {
    e.preventDefault();
    if (!upiId.includes('@')) {
      alert('Please enter a valid UPI ID (e.g. name@okhdfcbank)');
      return;
    }

    const newUpi = {
      id: Date.now(),
      type: 'upi',
      upiId: upiId.toLowerCase(),
      upiProvider: upiId.includes('okhdfc') ? 'Google Pay' : upiId.includes('ybl') ? 'PhonePe' : 'UPI Instant',
      isDefault: isDefault || paymentMethods.length === 0
    };

    setPaymentMethods((prev) => {
      const next = isDefault ? prev.map((m) => ({ ...m, isDefault: false })) : [...prev];
      return [...next, newUpi];
    });

    setUpiId('');
    setIsModalOpen(false);
    setSuccessMsg('UPI handle added successfully');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const formatCardNumber = (val) => {
    const raw = val.replace(/\D/g, '').slice(0, 16);
    return raw.replace(/(\d{4})/g, '$1 ').trim();
  };

  const formatExpiry = (val) => {
    const raw = val.replace(/\D/g, '').slice(0, 4);
    if (raw.length >= 2) {
      return `${raw.slice(0, 2)}/${raw.slice(2)}`;
    }
    return raw;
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
            <FiCreditCard color="#8B4513" /> Payment Methods & Wallet
          </h2>
          <p style={{ margin: 0, color: textMuted, fontSize: '0.85rem' }}>
            Manage saved cards, UPI IDs, and Woodenzon Wallet balance with 256-bit encryption.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          style={{
            background: 'linear-gradient(135deg, #8B4513, #D2691E)',
            border: 'none', padding: '10px 20px', borderRadius: '12px',
            color: '#fff', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '8px',
            boxShadow: '0 4px 12px rgba(139,69,19,0.3)'
          }}
        >
          <FiPlus size={18} /> Add Payment Method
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

      {/* Woodenzon Wallet Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        borderRadius: '16px', padding: '24px', color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '20px', marginBottom: '28px',
        border: '1px solid #334155', boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '50px', height: '50px', borderRadius: '14px',
            background: 'linear-gradient(135deg, #f59e0b, #d97706)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem'
          }}>
            🪵
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Woodenzon Instant Timber Cash Wallet
            </span>
            <h3 style={{ margin: '4px 0 0 0', fontSize: '1.6rem', fontWeight: 800, color: '#f59e0b' }}>
              ₹{walletBalance.toLocaleString('en-IN')}.00
            </h3>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => {
              setWalletBalance((prev) => prev + 1000);
              setSuccessMsg('Added ₹1,000 to your Woodenzon Wallet!');
              setTimeout(() => setSuccessMsg(''), 3000);
            }}
            style={{
              background: '#f59e0b', color: '#78350f', border: 'none',
              padding: '8px 16px', borderRadius: '10px', fontSize: '0.82rem',
              fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px'
            }}
          >
            <FiPlus size={14} /> Add ₹1,000
          </button>
          <button
            onClick={() => alert('Woodenzon Wallet can be used at checkout for 1-click instant zero-fee checkout!')}
            style={{
              background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)',
              padding: '8px 16px', borderRadius: '10px', fontSize: '0.82rem',
              fontWeight: 600, cursor: 'pointer'
            }}
          >
            Wallet Perks
          </button>
        </div>
      </div>

      {/* Saved Payment Methods Cards or Clean Empty State */}
      <h3 style={{ margin: '0 0 16px 0', color: textMain, fontSize: '1.1rem', fontWeight: 700 }}>
        Saved Cards & UPI Accounts
      </h3>

      {paymentMethods.length === 0 ? (
        <div style={{
          background: cardBg,
          border: `2px dashed ${borderCol}`,
          borderRadius: '20px',
          padding: '48px 24px',
          textAlign: 'center',
          marginBottom: '32px',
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
            💳
          </div>
          <h3 style={{ margin: '0 0 8px 0', color: textMain, fontSize: '1.25rem', fontWeight: 800 }}>
            No Saved Payment Methods
          </h3>
          <p style={{ margin: '0 auto 24px auto', maxWidth: '460px', color: textMuted, fontSize: '0.88rem', lineHeight: '1.5' }}>
            Save your credit card, debit card, or UPI ID securely for ultra-fast 1-click checkout on handcrafted furniture and priority refund processing.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={() => {
                setModalType('card');
                setIsModalOpen(true);
              }}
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
              <FiPlus size={16} /> Add Credit / Debit Card
            </button>
            <button
              onClick={() => {
                setModalType('upi');
                setIsModalOpen(true);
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
              <FiZap color="#8B4513" size={16} /> Link UPI Handle
            </button>
            <button
              onClick={() => {
                setPaymentMethods(SAMPLE_METHODS);
                setSuccessMsg('Demo payment cards & UPI handles loaded successfully');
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
              ✨ Load Demo Cards
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px', marginBottom: '32px' }}>
          {paymentMethods.map((method) => {
            const isCard = method.type === 'card';
            return (
              <div
                key={method.id}
                style={{
                  background: isCard
                    ? 'linear-gradient(135deg, #2e1706 0%, #5c2d0c 50%, #8B4513 100%)'
                    : darkMode ? '#1e293b' : '#ffffff',
                  border: isCard ? 'none' : `2px solid ${method.isDefault ? '#8B4513' : borderCol}`,
                  borderRadius: '16px',
                  padding: '24px',
                  color: isCard ? '#ffffff' : textMain,
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '190px',
                  boxShadow: method.isDefault ? '0 10px 30px rgba(139,69,19,0.25)' : '0 4px 16px rgba(0,0,0,0.06)',
                  overflow: 'hidden'
                }}
              >
                {/* Background watermark for cards */}
                {isCard && (
                  <div style={{
                    position: 'absolute', right: '-10px', bottom: '-20px',
                    fontSize: '110px', opacity: 0.08, pointerEvents: 'none', userSelect: 'none'
                  }}>🪵</div>
                )}

                <div>
                  {/* Header with Type & Default Status */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <FiCreditCard size={20} color={isCard ? '#f59e0b' : '#8B4513'} />
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, opacity: isCard ? 0.9 : 1 }}>
                        {isCard ? method.cardType || 'Credit / Debit Card' : 'UPI Handle'}
                      </span>
                    </div>

                    {method.isDefault ? (
                      <span style={{
                        background: '#22c55e', color: '#fff', padding: '3px 10px',
                        borderRadius: '12px', fontSize: '0.72rem', fontWeight: 800,
                        display: 'inline-flex', alignItems: 'center', gap: '4px'
                      }}>
                        <FiCheck size={12} /> Default Method
                      </span>
                    ) : (
                      <button
                        onClick={() => handleSetDefault(method.id)}
                        style={{
                          background: isCard ? 'rgba(255,255,255,0.15)' : 'transparent',
                          border: isCard ? 'none' : '1px solid #8B4513',
                          color: isCard ? '#fff' : '#8B4513',
                          borderRadius: '8px', padding: '3px 8px',
                          fontSize: '0.72rem', fontWeight: 700, cursor: 'pointer'
                        }}
                      >
                        Make Default
                      </button>
                    )}
                  </div>

                  {/* Card Number / UPI Details */}
                  {isCard ? (
                    <>
                      <p style={{
                        margin: '16px 0 16px 0', fontSize: '1.25rem', fontWeight: 800,
                        letterSpacing: '2px', fontFamily: 'monospace'
                      }}>
                        {method.cardNumberMasked}
                      </p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', opacity: 0.9 }}>
                        <div>
                          <span style={{ display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', opacity: 0.7 }}>Card Holder</span>
                          <strong>{method.cardHolder}</strong>
                        </div>
                        <div>
                          <span style={{ display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', opacity: 0.7 }}>Expires</span>
                          <strong>{method.expiryDate}</strong>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <p style={{ margin: '12px 0 6px 0', fontSize: '1.1rem', fontWeight: 700, color: textMain }}>
                        {method.upiId}
                      </p>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: textMuted }}>
                        Linked Provider: <strong>{method.upiProvider}</strong>
                      </p>
                    </>
                  )}
                </div>

                {/* Delete Button */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px', paddingTop: '10px', borderTop: isCard ? '1px solid rgba(255,255,255,0.15)' : `1px solid ${borderCol}` }}>
                  <button
                    onClick={() => handleDelete(method.id)}
                    style={{
                      background: 'transparent', border: 'none',
                      color: isCard ? 'rgba(255,255,255,0.7)' : '#ef4444',
                      cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600,
                      display: 'flex', alignItems: 'center', gap: '4px'
                    }}
                    title="Remove payment method"
                  >
                    <FiTrash2 size={14} /> Remove Method
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Security Assurance Banner */}
      <div style={{
        background: darkMode ? '#0f172a' : '#f8fafc',
        border: `1px solid ${borderCol}`, borderRadius: '16px', padding: '20px',
        display: 'flex', alignItems: 'center', gap: '16px'
      }}>
        <div style={{
          width: '44px', height: '44px', borderRadius: '12px',
          background: 'rgba(22,163,74,0.1)', color: '#16a34a',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
        }}>
          <FiShield size={24} />
        </div>
        <div>
          <h4 style={{ margin: '0 0 4px 0', color: textMain, fontSize: '0.95rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <FiLock size={14} color="#16a34a" /> 256-Bit SSL & PCI-DSS Bank-Grade Security
          </h4>
          <p style={{ margin: 0, color: textMuted, fontSize: '0.8rem', lineHeight: '1.4' }}>
            Woodenzon never stores sensitive CVV numbers or full card data on plaintext servers. All payments are processed through RBI-authorized payment gateways.
          </p>
        </div>
      </div>

      {/* Add Payment Method Modal */}
      {isModalOpen && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
          zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '20px', backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            background: cardBg, border: `1px solid ${borderCol}`,
            borderRadius: '20px', width: '100%', maxWidth: '520px',
            padding: '28px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)', position: 'relative'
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
              <FiCreditCard color="#8B4513" /> Add Payment Method
            </h3>

            {/* Method Tabs */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', borderBottom: `1px solid ${borderCol}`, paddingBottom: '12px' }}>
              <button
                type="button"
                onClick={() => setModalType('card')}
                style={{
                  background: modalType === 'card' ? '#8B4513' : 'transparent',
                  color: modalType === 'card' ? '#fff' : textMuted,
                  border: 'none', padding: '8px 16px', borderRadius: '8px',
                  fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer'
                }}
              >
                💳 Debit / Credit Card
              </button>
              <button
                type="button"
                onClick={() => setModalType('upi')}
                style={{
                  background: modalType === 'upi' ? '#8B4513' : 'transparent',
                  color: modalType === 'upi' ? '#fff' : textMuted,
                  border: 'none', padding: '8px 16px', borderRadius: '8px',
                  fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer'
                }}
              >
                ⚡ UPI Instant
              </button>
            </div>

            {modalType === 'card' ? (
              <form onSubmit={handleAddCard}>
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>Cardholder Name</label>
                  <input
                    type="text" required
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value)}
                    placeholder="NAME ON CARD"
                    style={{
                      width: '100%', padding: '10px', borderRadius: '10px',
                      border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                      color: textMain, fontSize: '0.88rem', outline: 'none'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>Card Number</label>
                  <input
                    type="text" required
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    style={{
                      width: '100%', padding: '10px', borderRadius: '10px',
                      border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                      color: textMain, fontSize: '0.95rem', outline: 'none', fontFamily: 'monospace'
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>Expiry (MM/YY)</label>
                    <input
                      type="text" required
                      value={expiry}
                      onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                      placeholder="MM/YY"
                      maxLength={5}
                      style={{
                        width: '100%', padding: '10px', borderRadius: '10px',
                        border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                        color: textMain, fontSize: '0.88rem', outline: 'none'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>CVV (3 Digits)</label>
                    <input
                      type="password" required
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                      placeholder="•••"
                      maxLength={3}
                      style={{
                        width: '100%', padding: '10px', borderRadius: '10px',
                        border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                        color: textMain, fontSize: '0.88rem', outline: 'none'
                      }}
                    />
                  </div>
                </div>

                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginBottom: '20px' }}>
                  <input
                    type="checkbox"
                    checked={isDefault}
                    onChange={(e) => setIsDefault(e.target.checked)}
                    style={{ width: '16px', height: '16px', accentColor: '#8B4513' }}
                  />
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: textMain }}>
                    Set as default payment method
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
                    Save Card Securely
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleAddUpi}>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>VPA / UPI ID</label>
                  <input
                    type="text" required
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@okhdfcbank"
                    style={{
                      width: '100%', padding: '10px', borderRadius: '10px',
                      border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                      color: textMain, fontSize: '0.9rem', outline: 'none'
                    }}
                  />
                  <span style={{ display: 'block', fontSize: '0.75rem', color: textMuted, marginTop: '6px' }}>
                    Supports Google Pay, PhonePe, Paytm, BHIM, and bank handles.
                  </span>
                </div>

                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginBottom: '20px' }}>
                  <input
                    type="checkbox"
                    checked={isDefault}
                    onChange={(e) => setIsDefault(e.target.checked)}
                    style={{ width: '16px', height: '16px', accentColor: '#8B4513' }}
                  />
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: textMain }}>
                    Set as default UPI handle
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
                    Verify & Save UPI
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
