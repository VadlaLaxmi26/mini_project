import React, { useState, useEffect } from 'react';
import { getArtisanStore, saveArtisanStore } from '../../data/artisanPortalData';
import {
  FiShoppingBag, FiSearch, FiFilter, FiCheckCircle, FiClock,
  FiTruck, FiPrinter, FiMessageSquare, FiImage, FiKey, FiAlertCircle,
  FiChevronRight, FiMapPin, FiPhone, FiDollarSign, FiFileText
} from 'react-icons/fi';

const ORDER_STATUS_TABS = [
  { id: 'all', label: 'All Orders' },
  { id: 'In Production', label: 'In Production' },
  { id: 'Out for Delivery', label: 'Out for Delivery' },
  { id: 'Processing in Workshop', label: 'Workshop Processing' },
  { id: 'Delivered', label: 'Delivered' },
  { id: 'Returned', label: 'Returned / Issues' }
];

export default function CustomerOrders({ onNavigate, darkMode }) {
  const [store, setStore] = useState(getArtisanStore());
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrderDetails, setSelectedOrderDetails] = useState(null);
  const [otpVerifyModal, setOtpVerifyModal] = useState(null);
  const [enteredOtp, setEnteredOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [invoiceModalOrder, setInvoiceModalOrder] = useState(null);

  useEffect(() => {
    const handleUpdate = () => setStore(getArtisanStore());
    window.addEventListener('artisan_store_updated', handleUpdate);
    return () => window.removeEventListener('artisan_store_updated', handleUpdate);
  }, []);

  const orders = store.orders || [];

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.productName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'all' || o.shippingStatus === activeTab || (activeTab === 'In Production' && o.shippingStatus.includes('Production'));
    return matchesSearch && matchesTab;
  });

  const handleUpdateShippingStatus = (orderId, newStatus) => {
    const updatedOrders = orders.map(o => {
      if (o.id === orderId) {
        return { ...o, shippingStatus: newStatus };
      }
      return o;
    });
    const updatedStore = { ...store, orders: updatedOrders };
    saveArtisanStore(updatedStore);
    setStore(updatedStore);
    if (selectedOrderDetails && selectedOrderDetails.id === orderId) {
      setSelectedOrderDetails({ ...selectedOrderDetails, shippingStatus: newStatus });
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (!otpVerifyModal) return;

    if (enteredOtp.trim() === otpVerifyModal.deliveryOtp) {
      const updatedOrders = orders.map(o => {
        if (o.id === otpVerifyModal.id) {
          return {
            ...o,
            shippingStatus: 'Delivered',
            productionStatus: 'Completed & Installed',
            progressPercent: 100,
            deliveredDate: new Date().toISOString().split('T')[0]
          };
        }
        return o;
      });

      const updatedStore = { ...store, orders: updatedOrders };
      saveArtisanStore(updatedStore);
      setStore(updatedStore);
      setOtpVerifyModal(null);
      setEnteredOtp('');
      setOtpError('');
      alert(`✅ Order ${otpVerifyModal.id} successfully verified & marked as DELIVERED!`);
    } else {
      setOtpError('Invalid OTP entered. Please ask customer for the 4-digit Woodenzon code.');
    }
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1440px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            🛒 E-Commerce Orders & Delivery Dispatch
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Fulfill orders, track timber production milestones, verify customer OTP delivery, and print tax invoices
          </p>
        </div>
      </div>

      {/* Tabs & Search */}
      <div style={{
        background: darkMode ? '#1e293b' : '#fff',
        borderRadius: '16px', padding: '16px 20px',
        border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
        marginBottom: '24px', display: 'flex', flexWrap: 'wrap', gap: '14px',
        alignItems: 'center', justifyContent: 'space-between'
      }}>
        {/* Status Pills */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', flex: 1 }}>
          {ORDER_STATUS_TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '8px 16px', borderRadius: '10px', border: 'none',
                background: activeTab === tab.id ? '#8B4513' : (darkMode ? '#0f172a' : '#f1f5f9'),
                color: activeTab === tab.id ? '#fff' : (darkMode ? '#94a3b8' : '#64748b'),
                fontWeight: activeTab === tab.id ? 700 : 600, fontSize: '0.82rem',
                cursor: 'pointer', whiteSpace: 'nowrap'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div style={{ position: 'relative', width: '260px' }}>
          <FiSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
          <input
            type="text"
            placeholder="Search by Order ID, customer..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{
              width: '100%', padding: '9px 12px 9px 36px', borderRadius: '10px',
              border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
            }}
          />
        </div>
      </div>

      {/* Orders List / Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {filteredOrders.map(order => {
          const isDelivered = order.shippingStatus === 'Delivered';
          const isOutForDelivery = order.shippingStatus === 'Out for Delivery';

          return (
            <div
              key={order.id}
              style={{
                background: darkMode ? '#1e293b' : '#fff',
                borderRadius: '18px', padding: '24px',
                border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                boxShadow: '0 2px 12px rgba(0,0,0,0.03)'
              }}
            >
              {/* Order Header Row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '16px', borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, paddingBottom: '14px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '1.05rem', fontWeight: 800, color: '#8B4513' }}>{order.id}</span>
                    <span style={{ fontSize: '0.74rem', background: '#f1f5f9', color: '#475569', padding: '3px 8px', borderRadius: '8px', fontWeight: 600 }}>
                      Placed: {new Date(order.orderDate).toLocaleDateString()}
                    </span>
                    <span style={{
                      fontSize: '0.74rem', padding: '3px 10px', borderRadius: '12px', fontWeight: 700,
                      background: isDelivered ? '#dcfce7' : (isOutForDelivery ? '#dbeafe' : '#fef3c7'),
                      color: isDelivered ? '#166534' : (isOutForDelivery ? '#1e40af' : '#92400e')
                    }}>
                      🚚 {order.shippingStatus}
                    </span>
                  </div>
                  <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
                    Client: <strong>{order.customerName}</strong> ({order.customerPhone}) • 📍 {order.shippingAddress}
                  </p>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '1.3rem', fontWeight: 800, color: '#8B4513' }}>₹{order.totalAmount.toLocaleString()}</span>
                  <p style={{ margin: '2px 0 0 0', fontSize: '0.75rem', color: '#16a34a', fontWeight: 700 }}>
                    ● {order.paymentStatus}
                  </p>
                </div>
              </div>

              {/* Product Info & Timeline Progress */}
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr', gap: '24px', alignItems: 'center' }}>
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 6px 0' }}>{order.productName}</h4>
                  <p style={{ margin: '0 0 8px 0', fontSize: '0.8rem', color: '#64748b' }}>
                    Specifications: <strong>{order.customizationDetails}</strong>
                  </p>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: '#475569' }}>
                    Target Delivery: <strong>{order.expectedDeliveryDate}</strong> • Production Phase: <strong style={{ color: '#8B4513' }}>{order.productionStatus}</strong>
                  </p>

                  {/* Progress Meter */}
                  <div style={{ marginTop: '12px' }}>
                    <div style={{ width: '100%', height: '8px', background: darkMode ? '#334155' : '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                      <div style={{ width: `${order.progressPercent}%`, height: '100%', background: 'linear-gradient(90deg, #8B4513, #f59e0b)', borderRadius: '4px' }} />
                    </div>
                  </div>
                </div>

                {/* Quick Actions for Order */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' }}>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                    {isOutForDelivery && (
                      <button
                        onClick={() => {
                          setOtpVerifyModal(order);
                          setOtpError('');
                          setEnteredOtp('');
                        }}
                        style={{
                          padding: '8px 16px', background: '#16a34a', color: '#fff',
                          border: 'none', borderRadius: '10px', fontWeight: 700, fontSize: '0.82rem',
                          cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px',
                          boxShadow: '0 4px 12px rgba(22, 163, 74, 0.3)'
                        }}
                      >
                        <FiKey size={15} /> Confirm OTP Delivery
                      </button>
                    )}

                    <button
                      onClick={() => setInvoiceModalOrder(order)}
                      style={{
                        padding: '8px 14px', background: darkMode ? '#334155' : '#f1f5f9',
                        color: darkMode ? '#f1f5f9' : '#334155', border: 'none', borderRadius: '10px',
                        fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px'
                      }}
                    >
                      <FiPrinter size={15} /> Tax Invoice
                    </button>

                    <button
                      onClick={() => setSelectedOrderDetails(order)}
                      style={{
                        padding: '8px 16px', background: '#8B4513', color: '#fff',
                        border: 'none', borderRadius: '10px', fontWeight: 700, fontSize: '0.8rem',
                        cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px'
                      }}
                    >
                      Timeline & Status <FiChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Customer OTP Verification Modal */}
      {otpVerifyModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)',
          backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000, padding: '20px'
        }}>
          <form onSubmit={handleVerifyOtp} style={{
            background: darkMode ? '#1e293b' : '#fff',
            borderRadius: '24px', padding: '32px', maxWidth: '440px', width: '100%',
            border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, textAlign: 'center',
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
          }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#dcfce7', color: '#166534', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto', fontSize: '1.5rem' }}>
              🔑
            </div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: '0 0 8px 0' }}>Customer Delivery OTP Sign-off</h3>
            <p style={{ fontSize: '0.84rem', color: '#64748b', margin: '0 0 20px 0' }}>
              Ask customer <strong>{otpVerifyModal.customerName}</strong> for the 4-digit verification code sent to their Woodenzon app / SMS.
            </p>

            <input
              type="text"
              maxLength={4}
              placeholder="••••"
              value={enteredOtp}
              onChange={e => setEnteredOtp(e.target.value)}
              style={{
                width: '180px', padding: '12px', fontSize: '1.8rem', textAlign: 'center',
                letterSpacing: '12px', borderRadius: '12px', border: '2px solid #8B4513',
                background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontWeight: 800,
                margin: '0 auto 16px auto', display: 'block'
              }}
            />

            {otpError && (
              <p style={{ color: '#ef4444', fontSize: '0.78rem', fontWeight: 600, margin: '0 0 16px 0' }}>
                {otpError}
              </p>
            )}

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setOtpVerifyModal(null)}
                style={{ flex: 1, padding: '12px', borderRadius: '10px', border: 'none', background: darkMode ? '#334155' : '#e2e8f0', color: 'inherit', fontWeight: 600, cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{ flex: 1, padding: '12px', borderRadius: '10px', border: 'none', background: '#16a34a', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
              >
                Verify & Settle
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tax Invoice Modal */}
      {invoiceModalOrder && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
          backdropFilter: 'blur(5px)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000, padding: '20px'
        }}>
          <div style={{
            background: '#fff', color: '#0f172a',
            borderRadius: '20px', padding: '36px', maxWidth: '650px', width: '100%',
            maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 25px 50px rgba(0,0,0,0.3)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #8B4513', paddingBottom: '16px', marginBottom: '20px' }}>
              <div>
                <h2 style={{ margin: 0, color: '#8B4513', fontSize: '1.4rem' }}>WOODENZON ARTISAN TAX INVOICE</h2>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#64748b' }}>GSTIN: 36AAACW9281A1Z9 • Master Studio Hyderabad</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <strong style={{ fontSize: '0.9rem' }}>Invoice #: INV-{invoiceModalOrder.id}</strong>
                <p style={{ margin: '2px 0 0 0', fontSize: '0.78rem', color: '#64748b' }}>Date: {new Date().toLocaleDateString()}</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px', fontSize: '0.82rem' }}>
              <div>
                <strong style={{ color: '#64748b' }}>BILLED TO:</strong>
                <p style={{ margin: '4px 0 0 0', fontWeight: 700 }}>{invoiceModalOrder.customerName}</p>
                <p style={{ margin: '2px 0 0 0' }}>{invoiceModalOrder.shippingAddress}</p>
                <p style={{ margin: '2px 0 0 0' }}>Phone: {invoiceModalOrder.customerPhone}</p>
              </div>
              <div>
                <strong style={{ color: '#64748b' }}>ARTISAN CRAFTSMAN:</strong>
                <p style={{ margin: '4px 0 0 0', fontWeight: 700 }}>{store.profile.businessName}</p>
                <p style={{ margin: '2px 0 0 0' }}>{store.profile.workshopLocation}</p>
              </div>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '24px', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Item Description</th>
                  <th style={{ padding: '10px', textAlign: 'center' }}>Qty</th>
                  <th style={{ padding: '10px', textAlign: 'right' }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '12px 10px' }}>
                    <strong>{invoiceModalOrder.productName}</strong>
                    <br />
                    <span style={{ fontSize: '0.74rem', color: '#64748b' }}>{invoiceModalOrder.customizationDetails}</span>
                  </td>
                  <td style={{ padding: '12px 10px', textAlign: 'center' }}>1</td>
                  <td style={{ padding: '12px 10px', textAlign: 'right', fontWeight: 700 }}>₹{invoiceModalOrder.totalAmount.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '24px' }}>
              <div style={{ width: '240px', fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span>Subtotal:</span>
                  <span>₹{((invoiceModalOrder.totalAmount * 100) / 118).toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span>GST (18% Timber):</span>
                  <span>₹{((invoiceModalOrder.totalAmount * 18) / 118).toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px solid #8B4513', paddingTop: '8px', fontWeight: 800, fontSize: '1rem', color: '#8B4513' }}>
                  <span>Total Paid:</span>
                  <span>₹{invoiceModalOrder.totalAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => window.print()}
                style={{ flex: 1, padding: '11px', background: '#8B4513', color: '#fff', border: 'none', borderRadius: '10px', fontWeight: 700, cursor: 'pointer' }}
              >
                🖨️ Print Packing Slip & Invoice
              </button>
              <button
                onClick={() => setInvoiceModalOrder(null)}
                style={{ padding: '11px 24px', background: '#f1f5f9', color: '#334155', border: 'none', borderRadius: '10px', fontWeight: 600, cursor: 'pointer' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detailed Order Timeline & Production Stage Update Modal */}
      {selectedOrderDetails && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)',
          backdropFilter: 'blur(5px)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000, padding: '20px'
        }}>
          <div style={{
            background: darkMode ? '#1e293b' : '#fff',
            borderRadius: '24px', padding: '32px', maxWidth: '680px', width: '100%',
            maxHeight: '90vh', overflowY: 'auto', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
              <div>
                <span style={{ fontSize: '0.78rem', color: '#8B4513', fontWeight: 700 }}>ORDER TIMELINE & TIMBER STATUS</span>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '2px 0 0 0' }}>{selectedOrderDetails.id} — {selectedOrderDetails.productName}</h3>
              </div>
              <button onClick={() => setSelectedOrderDetails(null)} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer' }}>✕</button>
            </div>

            {/* Change Status Dropdown */}
            <div style={{ background: darkMode ? '#0f172a' : '#f8fafc', padding: '16px', borderRadius: '14px', marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>Update Shipping & Delivery Status:</label>
              <select
                value={selectedOrderDetails.shippingStatus}
                onChange={e => handleUpdateShippingStatus(selectedOrderDetails.id, e.target.value)}
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: '10px',
                  border: '1.5px solid #8B4513', background: darkMode ? '#1e293b' : '#fff', color: 'inherit', fontWeight: 700
                }}
              >
                <option value="Confirmed">Confirmed</option>
                <option value="In Production">In Production (Workshop)</option>
                <option value="Ready for Dispatch">Ready for Dispatch</option>
                <option value="Shipped">Shipped</option>
                <option value="Out for Delivery">Out for Delivery</option>
                <option value="Delivered">Delivered (Completed)</option>
              </select>
            </div>

            {/* Step-by-Step Timeline */}
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, margin: '0 0 14px 0' }}>Milestone History</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
              {selectedOrderDetails.timeline.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '24px', height: '24px', borderRadius: '50%',
                    background: item.completed ? '#16a34a' : (darkMode ? '#334155' : '#cbd5e1'),
                    color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.75rem', fontWeight: 700, flexShrink: 0
                  }}>
                    {item.completed ? '✓' : idx + 1}
                  </div>
                  <div>
                    <p style={{ margin: 0, fontWeight: 700, fontSize: '0.86rem' }}>{item.step}</p>
                    <span style={{ fontSize: '0.74rem', color: '#64748b' }}>{item.date}</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setSelectedOrderDetails(null)}
              style={{
                width: '100%', padding: '12px', background: '#8B4513', color: '#fff',
                border: 'none', borderRadius: '12px', fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer'
              }}
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
