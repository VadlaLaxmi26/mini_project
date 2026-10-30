import React, { useState, useEffect } from 'react';
import {
  FiShoppingBag, FiTruck, FiCheckCircle, FiXCircle, FiRotateCcw,
  FiFileText, FiStar, FiRepeat, FiChevronRight, FiSearch, FiCalendar, FiClock
} from 'react-icons/fi';

const SAMPLE_ORDERS = [
  {
    id: 'WUD-98421',
    date: '24 Sep 2026',
    status: 'Shipped', // 'Placed' | 'Confirmed' | 'Processing' | 'Packed' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled' | 'Returned'
    paymentStatus: 'Paid (Online - HDFC Visa)',
    paymentMethod: 'Credit Card',
    shippingAddress: 'Flat 402, Oakwood Residences, 12th Main, Indiranagar, Bengaluru - 560038',
    estimatedDelivery: '28 Sep 2026',
    trackingNumber: 'TRK-98421-BLUEDART',
    courier: 'BlueDart Timber Logistics',
    totalAmount: 24999,
    items: [
      {
        id: 101,
        title: 'Solid Burma Teak Royal 3-Seater Sofa',
        woodType: 'Burma Teak Wood',
        finish: 'Natural Honey Teak Wax',
        quantity: 1,
        price: 24999,
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80'
      }
    ]
  },
  {
    id: 'WUD-97210',
    date: '18 Sep 2026',
    status: 'Delivered',
    paymentStatus: 'Paid (UPI - Google Pay)',
    paymentMethod: 'UPI Instant',
    shippingAddress: 'Suite 304, Timber Tower, Outer Ring Road, Bellandur, Bengaluru - 560103',
    estimatedDelivery: '22 Sep 2026 (Delivered on Time)',
    trackingNumber: 'TRK-97210-DELHIVERY',
    courier: 'Delhivery Heavy Cargo',
    totalAmount: 18999,
    items: [
      {
        id: 105,
        title: 'American Walnut Executive Study Desk with Cable Management',
        woodType: 'American Walnut',
        finish: 'Deep Walnut Satin Wood Lacquer',
        quantity: 1,
        price: 18999,
        image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&q=80'
      }
    ]
  },
  {
    id: 'WUD-95112',
    date: '02 Sep 2026',
    status: 'Delivered',
    paymentStatus: 'Paid (Online - ICICI Mastercard)',
    paymentMethod: 'Debit Card',
    shippingAddress: 'Flat 402, Oakwood Residences, Indiranagar, Bengaluru - 560038',
    estimatedDelivery: '08 Sep 2026',
    trackingNumber: 'TRK-95112-BLUEDART',
    courier: 'BlueDart Express',
    totalAmount: 3798,
    items: [
      {
        id: 112,
        title: 'End-Grain Solid Teak Butcher Block Chopping Board',
        woodType: 'Burma Teak Wood',
        finish: 'Organic Beeswax Polish',
        quantity: 1,
        price: 2499,
        image: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=400&q=80'
      },
      {
        id: 113,
        title: 'Handcrafted Neem Wood 7-Piece Cooking Spoons Set',
        woodType: 'Organic Neem Wood',
        finish: 'Virgin Coconut Oil Cured',
        quantity: 1,
        price: 1299,
        image: 'https://images.unsplash.com/photo-1584269600519-112d071b35e6?w=400&q=80'
      }
    ]
  },
  {
    id: 'WUD-93041',
    date: '14 Aug 2026',
    status: 'Cancelled',
    paymentStatus: 'Refunded (₹3,899 Credited to Source)',
    paymentMethod: 'UPI',
    shippingAddress: 'Flat 402, Oakwood Residences, Indiranagar, Bengaluru - 560038',
    estimatedDelivery: 'Cancelled by Customer on 15 Aug 2026',
    trackingNumber: 'N/A',
    courier: 'N/A',
    totalAmount: 3899,
    items: [
      {
        id: 114,
        title: 'Natural Beechwood Curved Balance Board & Rocker for Kids',
        woodType: 'European White Oak',
        finish: 'Non-Toxic Water-Based Clear Coat',
        quantity: 1,
        price: 3899,
        image: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=400&q=80'
      }
    ]
  },
  {
    id: 'WUD-91880',
    date: '20 Jul 2026',
    status: 'Returned',
    paymentStatus: 'Refund Processed (₹8,499)',
    paymentMethod: 'NetBanking',
    shippingAddress: 'Flat 402, Oakwood Residences, Indiranagar, Bengaluru - 560038',
    estimatedDelivery: 'Item Returned on 26 Jul 2026',
    trackingNumber: 'RET-91880-PICKUP',
    courier: 'Woodenzon Return Logistics',
    totalAmount: 8499,
    items: [
      {
        id: 115,
        title: 'Solid Rosewood Hand-Carved Royal Jharokha Mirror Frame',
        woodType: 'Indian Rosewood',
        finish: 'Distressed Vintage Rosewood & Brass Trim',
        quantity: 1,
        price: 8499,
        image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=400&q=80'
      }
    ]
  }
];

export default function OrdersTab({ darkMode, setActiveMenu, onSelectTrackOrder }) {
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('woodenzon_customer_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [filterTab, setFilterTab] = useState('all'); // 'all' | 'active' | 'completed' | 'cancelled' | 'returned'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [showReturnModal, setShowReturnModal] = useState(null);
  const [returnReason, setReturnReason] = useState('Dimension Mismatch / Space Issue');
  const [reviewOrderModal, setReviewOrderModal] = useState(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  useEffect(() => {
    localStorage.setItem('woodenzon_customer_orders', JSON.stringify(orders));
  }, [orders]);

  const filterOrderList = () => {
    return orders.filter((order) => {
      // Status Filter
      if (filterTab === 'active') {
        if (!['Placed', 'Confirmed', 'Processing', 'Packed', 'Shipped', 'Out for Delivery'].includes(order.status)) {
          return false;
        }
      } else if (filterTab === 'completed') {
        if (order.status !== 'Delivered') return false;
      } else if (filterTab === 'cancelled') {
        if (order.status !== 'Cancelled') return false;
      } else if (filterTab === 'returned') {
        if (order.status !== 'Returned') return false;
      }

      // Search Filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchId = order.id.toLowerCase().includes(q);
        const matchItem = order.items.some((it) => it.title.toLowerCase().includes(q) || it.woodType.toLowerCase().includes(q));
        if (!matchId && !matchItem) return false;
      }

      return true;
    });
  };

  const handleReturnSubmit = (e) => {
    e.preventDefault();
    if (!showReturnModal) return;

    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === showReturnModal.id
          ? {
              ...ord,
              status: 'Returned',
              paymentStatus: `Refund Initiated (₹${ord.totalAmount.toLocaleString('en-IN')})`
            }
          : ord
      )
    );

    alert(`Return request submitted for Order #${showReturnModal.id}. Our logistics specialist will contact you to schedule free doorstep wooden inspection and pickup.`);
    setShowReturnModal(null);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    setReviewSuccess(true);
    setTimeout(() => {
      setReviewSuccess(false);
      setReviewOrderModal(null);
      setReviewComment('');
    }, 1500);
  };

  const filteredOrders = filterOrderList();

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return { bg: '#dcfce7', text: '#166534', icon: FiCheckCircle };
      case 'Shipped':
      case 'Out for Delivery':
        return { bg: '#e0f2fe', text: '#0369a1', icon: FiTruck };
      case 'Processing':
      case 'Packed':
      case 'Confirmed':
      case 'Placed':
        return { bg: '#fef3c7', text: '#92400e', icon: FiClock };
      case 'Cancelled':
        return { bg: '#fee2e2', text: '#991b1b', icon: FiXCircle };
      case 'Returned':
        return { bg: '#f1f5f9', text: '#475569', icon: FiRotateCcw };
      default:
        return { bg: '#f1f5f9', text: '#475569', icon: FiShoppingBag };
    }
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
            <FiShoppingBag color="#8B4513" /> My Furniture Orders
          </h2>
          <p style={{ margin: 0, color: textMuted, fontSize: '0.85rem' }}>
            Track active shipments, view invoices, write verified reviews, and manage order returns.
          </p>
        </div>

        {/* Search Orders */}
        <div style={{ position: 'relative', width: '260px' }}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by order ID or product..."
            style={{
              width: '100%', padding: '9px 14px 9px 36px', borderRadius: '10px',
              border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
              color: textMain, fontSize: '0.85rem', outline: 'none'
            }}
          />
          <FiSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: textMuted }} />
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{
        display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px',
        marginBottom: '20px', borderBottom: `1px solid ${borderCol}`
      }}>
        {[
          { id: 'all', label: 'All Orders', count: orders.length },
          { id: 'active', label: 'Active Orders', count: orders.filter(o => ['Placed', 'Confirmed', 'Processing', 'Packed', 'Shipped', 'Out for Delivery'].includes(o.status)).length },
          { id: 'completed', label: 'Completed', count: orders.filter(o => o.status === 'Delivered').length },
          { id: 'cancelled', label: 'Cancelled', count: orders.filter(o => o.status === 'Cancelled').length },
          { id: 'returned', label: 'Returned / Refunded', count: orders.filter(o => o.status === 'Returned').length },
        ].map((tab) => {
          const isActive = filterTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setFilterTab(tab.id)}
              style={{
                background: isActive ? '#8B4513' : darkMode ? '#1e293b' : '#f1f5f9',
                color: isActive ? '#ffffff' : textMuted,
                border: 'none', padding: '8px 16px', borderRadius: '20px',
                fontSize: '0.82rem', fontWeight: isActive ? 700 : 600,
                cursor: 'pointer', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '6px',
                transition: 'all 0.15s'
              }}
            >
              {tab.label}
              <span style={{
                background: isActive ? 'rgba(255,255,255,0.25)' : darkMode ? '#334155' : '#e2e8f0',
                color: isActive ? '#fff' : textMain,
                padding: '2px 6px', borderRadius: '10px', fontSize: '0.72rem'
              }}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div style={{
          background: cardBg, border: `1px solid ${borderCol}`,
          borderRadius: '16px', padding: '60px 20px', textAlign: 'center'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '12px' }}>📦</div>
          <h3 style={{ margin: '0 0 8px 0', color: textMain, fontSize: '1.25rem', fontWeight: 800 }}>No Orders Placed Yet</h3>
          <p style={{ margin: '0 auto 24px auto', color: textMuted, fontSize: '0.88rem', maxWidth: '480px', lineHeight: '1.5' }}>
            {searchQuery
              ? 'No orders match your search query.'
              : 'You have not placed any orders yet. When you purchase furniture or custom carpentry from Woodenzon, your orders, live tracking, and tax invoices will appear here.'}
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => setActiveMenu && setActiveMenu('marketplace')}
              style={{
                background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                color: '#fff', border: 'none', padding: '11px 24px', borderRadius: '10px',
                fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(139,69,19,0.25)'
              }}
            >
              🛒 Explore Woodenzon Marketplace
            </button>
            <button
              onClick={() => {
                setOrders(SAMPLE_ORDERS);
                localStorage.setItem('woodenzon_customer_orders', JSON.stringify(SAMPLE_ORDERS));
              }}
              style={{
                background: darkMode ? '#334155' : '#f1f5f9',
                color: textMain, border: `1px solid ${borderCol}`,
                padding: '11px 20px', borderRadius: '10px',
                fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer'
              }}
            >
              ✨ Load Sample Orders for Testing
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {filteredOrders.map((order) => {
            const statusConfig = getStatusBadge(order.status);
            const StatusIcon = statusConfig.icon;
            return (
              <div
                key={order.id}
                style={{
                  background: cardBg, border: `1px solid ${borderCol}`,
                  borderRadius: '16px', overflow: 'hidden',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
                }}
              >
                {/* Order Header */}
                <div style={{
                  background: darkMode ? '#0f172a' : '#f8fafc',
                  borderBottom: `1px solid ${borderCol}`,
                  padding: '16px 20px',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  flexWrap: 'wrap', gap: '12px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                    <div>
                      <span style={{ fontSize: '0.72rem', color: textMuted, textTransform: 'uppercase', fontWeight: 700 }}>Order ID</span>
                      <p style={{ margin: 0, color: textMain, fontWeight: 800, fontSize: '0.95rem' }}>#{order.id}</p>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.72rem', color: textMuted, textTransform: 'uppercase', fontWeight: 700 }}>Order Date</span>
                      <p style={{ margin: 0, color: textMain, fontWeight: 600, fontSize: '0.85rem' }}>{order.date}</p>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.72rem', color: textMuted, textTransform: 'uppercase', fontWeight: 700 }}>Total Paid</span>
                      <p style={{ margin: 0, color: '#8B4513', fontWeight: 800, fontSize: '0.95rem' }}>
                        ₹{order.totalAmount.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{
                      background: statusConfig.bg, color: statusConfig.text,
                      padding: '5px 12px', borderRadius: '20px', fontSize: '0.78rem',
                      fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '5px'
                    }}>
                      <StatusIcon size={14} /> {order.status}
                    </span>
                  </div>
                </div>

                {/* Items List */}
                <div style={{ padding: '20px' }}>
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        gap: '16px', flexWrap: 'wrap',
                        borderBottom: idx < order.items.length - 1 ? `1px solid ${borderCol}` : 'none',
                        paddingBottom: idx < order.items.length - 1 ? '16px' : 0,
                        marginBottom: idx < order.items.length - 1 ? '16px' : 0
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <img
                          src={item.image} alt={item.title}
                          style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '10px' }}
                        />
                        <div>
                          <h4 style={{ margin: '0 0 4px 0', color: textMain, fontSize: '0.95rem', fontWeight: 700 }}>
                            {item.title}
                          </h4>
                          <p style={{ margin: '0 0 4px 0', color: textMuted, fontSize: '0.78rem' }}>
                            🪵 Wood: <strong>{item.woodType}</strong> • Finish: <strong>{item.finish}</strong>
                          </p>
                          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: textMain }}>
                            Qty: {item.quantity} × ₹{item.price.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      {/* Item Specific Actions */}
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {order.status === 'Delivered' && (
                          <button
                            onClick={() => setReviewOrderModal(item)}
                            style={{
                              background: 'transparent', border: `1px solid ${borderCol}`,
                              padding: '6px 12px', borderRadius: '8px', color: '#8B4513',
                              fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer',
                              display: 'flex', alignItems: 'center', gap: '4px'
                            }}
                          >
                            <FiStar size={13} /> Write Review
                          </button>
                        )}
                        <button
                          onClick={() => {
                            if (setActiveMenu) setActiveMenu('marketplace');
                          }}
                          style={{
                            background: darkMode ? '#0f172a' : '#f8fafc',
                            border: `1px solid ${borderCol}`, padding: '6px 12px',
                            borderRadius: '8px', color: textMain, fontSize: '0.78rem',
                            fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px'
                          }}
                        >
                          <FiRepeat size={13} /> Buy Again
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Delivery & Shipping Info Bar */}
                  <div style={{
                    marginTop: '16px', paddingTop: '14px', borderTop: `1px solid ${borderCol}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    flexWrap: 'wrap', gap: '12px', fontSize: '0.82rem', color: textMuted
                  }}>
                    <div>
                      📍 <strong>Shipping To:</strong> {order.shippingAddress}
                    </div>
                    <div style={{ color: order.status === 'Delivered' ? '#16a34a' : '#0369a1', fontWeight: 700 }}>
                      🚚 {order.status === 'Delivered' ? 'Delivered Date: ' : 'Est. Delivery: '}
                      {order.estimatedDelivery}
                    </div>
                  </div>
                </div>

                {/* Order Action Buttons Footer */}
                <div style={{
                  background: darkMode ? '#0f172a' : '#f8fafc',
                  borderTop: `1px solid ${borderCol}`,
                  padding: '12px 20px',
                  display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
                  gap: '10px', flexWrap: 'wrap'
                }}>
                  {['Shipped', 'Out for Delivery', 'Processing', 'Packed', 'Placed'].includes(order.status) && (
                    <button
                      onClick={() => {
                        if (onSelectTrackOrder) {
                          onSelectTrackOrder(order.id);
                        } else if (setActiveMenu) {
                          setActiveMenu('tracking');
                        }
                      }}
                      style={{
                        background: 'linear-gradient(135deg, #0284c7, #0369a1)',
                        color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '8px',
                        fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer',
                        display: 'flex', alignItems: 'center', gap: '6px'
                      }}
                    >
                      <FiTruck size={14} /> Track Order Live
                    </button>
                  )}

                  <button
                    onClick={() => setSelectedInvoice(order)}
                    style={{
                      background: 'transparent', border: `1px solid ${borderCol}`,
                      color: textMain, padding: '8px 14px', borderRadius: '8px',
                      fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: '6px'
                    }}
                  >
                    <FiFileText size={14} /> Tax Invoice
                  </button>

                  {order.status === 'Delivered' && (
                    <button
                      onClick={() => setShowReturnModal(order)}
                      style={{
                        background: 'transparent', border: '1px solid rgba(239,68,68,0.3)',
                        color: '#ef4444', padding: '8px 14px', borderRadius: '8px',
                        fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer',
                        display: 'flex', alignItems: 'center', gap: '6px'
                      }}
                    >
                      <FiRotateCcw size={14} /> Return / Refund
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tax Invoice Modal */}
      {selectedInvoice && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
          zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '20px', backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            background: cardBg, border: `1px solid ${borderCol}`,
            borderRadius: '20px', width: '100%', maxWidth: '580px',
            padding: '32px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)', position: 'relative'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `2px solid ${borderCol}`, paddingBottom: '16px', marginBottom: '20px' }}>
              <div>
                <h3 style={{ margin: '0 0 4px 0', color: '#8B4513', fontSize: '1.4rem', fontWeight: 900 }}>🪵 Woodenzon Furnishings</h3>
                <p style={{ margin: 0, fontSize: '0.75rem', color: textMuted }}>Official GST Tax Invoice • Solid Wood Guarantee</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 800, color: textMain }}>INVOICE #{selectedInvoice.id}</span>
                <p style={{ margin: '2px 0 0 0', fontSize: '0.75rem', color: textMuted }}>Date: {selectedInvoice.date}</p>
              </div>
            </div>

            <div style={{ marginBottom: '20px', fontSize: '0.85rem' }}>
              <strong style={{ color: textMain, display: 'block', marginBottom: '4px' }}>Billed & Shipped To:</strong>
              <p style={{ margin: 0, color: textMuted, lineHeight: '1.4' }}>{selectedInvoice.shippingAddress}</p>
              <p style={{ margin: '6px 0 0 0', color: textMuted }}>Payment: <strong>{selectedInvoice.paymentStatus}</strong></p>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${borderCol}`, color: textMuted, textAlign: 'left' }}>
                  <th style={{ padding: '8px 0' }}>Item Description</th>
                  <th style={{ padding: '8px 0', textAlign: 'center' }}>Qty</th>
                  <th style={{ padding: '8px 0', textAlign: 'right' }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {selectedInvoice.items.map((it, i) => (
                  <tr key={i} style={{ borderBottom: `1px solid ${borderCol}`, color: textMain }}>
                    <td style={{ padding: '10px 0' }}>
                      <strong>{it.title}</strong>
                      <span style={{ display: 'block', fontSize: '0.75rem', color: textMuted }}>{it.woodType}</span>
                    </td>
                    <td style={{ padding: '10px 0', textAlign: 'center' }}>{it.quantity}</td>
                    <td style={{ padding: '10px 0', textAlign: 'right', fontWeight: 700 }}>₹{it.price.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: `2px solid ${borderCol}`, paddingTop: '12px', marginBottom: '24px' }}>
              <span style={{ fontWeight: 800, fontSize: '1rem', color: textMain }}>Grand Total (Inclusive of 18% GST):</span>
              <span style={{ fontWeight: 800, fontSize: '1.2rem', color: '#8B4513' }}>₹{selectedInvoice.totalAmount.toLocaleString('en-IN')}.00</span>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setSelectedInvoice(null)}
                style={{
                  background: 'transparent', border: `1px solid ${borderCol}`,
                  padding: '8px 18px', borderRadius: '10px', color: textMuted, fontWeight: 600, cursor: 'pointer'
                }}
              >
                Close
              </button>
              <button
                onClick={() => {
                  window.print();
                }}
                style={{
                  background: '#8B4513', color: '#fff', border: 'none',
                  padding: '8px 20px', borderRadius: '10px', fontWeight: 700, cursor: 'pointer'
                }}
              >
                Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Return / Refund Modal */}
      {showReturnModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
          zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '20px', backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            background: cardBg, border: `1px solid ${borderCol}`,
            borderRadius: '20px', width: '100%', maxWidth: '480px',
            padding: '28px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
          }}>
            <h3 style={{ margin: '0 0 12px 0', color: textMain, fontSize: '1.2rem', fontWeight: 800 }}>
              Request Return for Order #{showReturnModal.id}
            </h3>
            <p style={{ margin: '0 0 16px 0', color: textMuted, fontSize: '0.85rem' }}>
              Woodenzon offers a 30-day hassle-free return guarantee for all handcrafted furniture.
            </p>

            <form onSubmit={handleReturnSubmit}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>Reason for Return</label>
                <select
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  style={{
                    width: '100%', padding: '10px', borderRadius: '10px',
                    border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                    color: textMain, fontSize: '0.88rem', outline: 'none'
                  }}
                >
                  <option value="Dimension Mismatch / Space Issue">Dimension Mismatch / Room Space Issue</option>
                  <option value="Wood Color / Grain Variation">Wood Color / Natural Grain Texture Preference</option>
                  <option value="Minor Polish Scuff During Freight">Polish Scuff or Packaging Damage</option>
                  <option value="Ordered By Mistake">Ordered By Mistake</option>
                  <option value="Other Reason">Other Specific Reason</option>
                </select>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>Additional Comments (Optional)</label>
                <textarea
                  rows={3} placeholder="Provide details for our quality inspection team..."
                  style={{
                    width: '100%', padding: '10px', borderRadius: '10px',
                    border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                    color: textMain, fontSize: '0.88rem', outline: 'none', resize: 'vertical'
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button
                  type="button" onClick={() => setShowReturnModal(null)}
                  style={{
                    background: 'transparent', border: `1px solid ${borderCol}`,
                    padding: '8px 18px', borderRadius: '10px', color: textMuted, fontWeight: 600, cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    background: '#ef4444', color: '#fff', border: 'none',
                    padding: '8px 20px', borderRadius: '10px', fontWeight: 700, cursor: 'pointer'
                  }}
                >
                  Confirm Return Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Review Modal */}
      {reviewOrderModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
          zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '20px', backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            background: cardBg, border: `1px solid ${borderCol}`,
            borderRadius: '20px', width: '100%', maxWidth: '480px',
            padding: '28px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
          }}>
            <h3 style={{ margin: '0 0 12px 0', color: textMain, fontSize: '1.2rem', fontWeight: 800 }}>
              Review {reviewOrderModal.title}
            </h3>

            {reviewSuccess ? (
              <div style={{ textAlign: 'center', padding: '20px 0', color: '#16a34a' }}>
                <FiCheckCircle size={40} style={{ marginBottom: '10px' }} />
                <h4 style={{ margin: 0 }}>Thank you for your review!</h4>
                <p style={{ margin: '6px 0 0 0', fontSize: '0.85rem' }}>Your verified feedback helps fellow woodcraft lovers.</p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit}>
                <div style={{ marginBottom: '16px', textAlign: 'center' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: textMuted, marginBottom: '8px' }}>Your Overall Rating</label>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star} type="button" onClick={() => setReviewRating(star)}
                        style={{
                          background: 'none', border: 'none', fontSize: '1.8rem',
                          color: star <= reviewRating ? '#f59e0b' : '#cbd5e1', cursor: 'pointer'
                        }}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>Your Review & Timber Experience</label>
                  <textarea
                    rows={4} required value={reviewComment} onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share thoughts on wood grain, joinery durability, and finish quality..."
                    style={{
                      width: '100%', padding: '10px', borderRadius: '10px',
                      border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                      color: textMain, fontSize: '0.88rem', outline: 'none', resize: 'vertical'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                  <button
                    type="button" onClick={() => setReviewOrderModal(null)}
                    style={{
                      background: 'transparent', border: `1px solid ${borderCol}`,
                      padding: '8px 18px', borderRadius: '10px', color: textMuted, fontWeight: 600, cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    style={{
                      background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                      color: '#fff', border: 'none', padding: '8px 20px', borderRadius: '10px', fontWeight: 700, cursor: 'pointer'
                    }}
                  >
                    Submit Review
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
