import React, { useState } from 'react';
import {
  FiHelpCircle, FiChevronDown, FiChevronUp, FiSend, FiPhone,
  FiMail, FiMessageSquare, FiShield, FiCheckCircle, FiTool
} from 'react-icons/fi';

const FAQ_SECTIONS = [
  {
    category: '🚚 Orders, Freight & Delivery',
    items: [
      {
        q: 'How long does custom handcrafted wooden furniture take to deliver?',
        a: 'In-stock catalog items ship within 24-48 hours and arrive in 3-5 business days. Bespoke commissioned pieces (custom wardrobes, live-edge dining tables) require 10-18 days for kiln drying, mortise-tenon joinery fabrication, and hand oil polishing.'
      },
      {
        q: 'What is Woodenzon White-Glove Assembled Delivery?',
        a: 'Our certified logistics team brings the furniture into your room of choice, uncrates the shock-proof packaging, performs complete assembly, and removes all packaging debris at zero extra hassle.'
      }
    ]
  },
  {
    category: '🪵 Timber Quality, Seasoning & Warranty',
    items: [
      {
        q: 'How does Woodenzon ensure the wood does not bend or warp over time?',
        a: 'All our timber (Burma Teak, Indian Sheesham, European Oak) undergoes 14-day vacuum kiln seasoning to stabilize internal moisture content strictly between 8% to 10%, guaranteeing zero warping across hot summers and humid monsoons.'
      },
      {
        q: 'What does the 10-Year Structural & Termite Warranty cover?',
        a: 'Our warranty covers frame joint integrity, structural wobbling, natural timber cracking, and termite/borer infestation. We provide free doorstep repair, refinishing, or full replacement.'
      }
    ]
  },
  {
    category: '🔄 Returns, Exchanges & Refunds',
    items: [
      {
        q: 'Can I return a wooden product if the dimensions do not fit my room?',
        a: 'Yes! Woodenzon offers a 30-Day Hassle-Free Doorstep Return policy. Simply click "Return / Refund" under My Orders, and our logistics crew will inspect and collect the item with 100% refund credited within 3-5 business days.'
      }
    ]
  }
];

export default function HelpSupportTab({ darkMode }) {
  const [expandedIndex, setExpandedIndex] = useState('0-0');
  const [ticketCategory, setTicketCategory] = useState('Order & Delivery Tracking');
  const [ticketOrder, setTicketOrder] = useState('');
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketSuccess, setTicketSuccess] = useState(false);
  const [tickets, setTickets] = useState(() => {
    try {
      const saved = localStorage.getItem('woodenzon_customer_tickets');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const handleTicketSubmit = (e) => {
    e.preventDefault();
    const newTkt = {
      id: `TKT-${Math.floor(1000 + Math.random() * 9000)}`,
      category: ticketCategory,
      orderId: ticketOrder || 'General Inquiry',
      subject: ticketSubject,
      message: ticketMessage,
      status: 'In Progress (Guild Master Assigned)',
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    };
    const updated = [newTkt, ...tickets];
    setTickets(updated);
    localStorage.setItem('woodenzon_customer_tickets', JSON.stringify(updated));
    setTicketSuccess(true);
    setTicketOrder('');
    setTicketSubject('');
    setTicketMessage('');
    setTimeout(() => setTicketSuccess(false), 5000);
  };

  const toggleAccordion = (id) => {
    setExpandedIndex(expandedIndex === id ? null : id);
  };

  const cardBg = darkMode ? '#1e293b' : '#ffffff';
  const borderCol = darkMode ? '#334155' : '#e2e8f0';
  const textMain = darkMode ? '#f8fafc' : '#1e293b';
  const textMuted = darkMode ? '#94a3b8' : '#64748b';

  return (
    <div style={{ padding: '24px', maxWidth: '1100px', margin: '0 auto' }}>
      {/* Header bar */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ margin: '0 0 4px 0', color: textMain, fontSize: '1.4rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FiHelpCircle color="#8B4513" /> Help, FAQs & Customer Support
        </h2>
        <p style={{ margin: 0, color: textMuted, fontSize: '0.85rem' }}>
          Find answers to timber care questions, track service requests, or chat directly with our woodcraft specialists.
        </p>
      </div>

      {/* Direct Contact Channels */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '28px' }}>
        <div style={{
          background: cardBg, border: `1px solid ${borderCol}`,
          borderRadius: '14px', padding: '20px', display: 'flex', alignItems: 'center', gap: '14px'
        }}>
          <div style={{
            width: '44px', height: '44px', borderRadius: '12px',
            background: 'rgba(139,69,19,0.1)', color: '#8B4513',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <FiPhone size={20} />
          </div>
          <div>
            <span style={{ fontSize: '0.72rem', color: textMuted, textTransform: 'uppercase', fontWeight: 700 }}>24/7 Helpline</span>
            <h4 style={{ margin: '2px 0 0 0', color: textMain, fontSize: '0.95rem', fontWeight: 800 }}>+91 1800 425 9663</h4>
          </div>
        </div>

        <div style={{
          background: cardBg, border: `1px solid ${borderCol}`,
          borderRadius: '14px', padding: '20px', display: 'flex', alignItems: 'center', gap: '14px'
        }}>
          <div style={{
            width: '44px', height: '44px', borderRadius: '12px',
            background: 'rgba(22,163,74,0.1)', color: '#16a34a',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <FiMessageSquare size={20} />
          </div>
          <div>
            <span style={{ fontSize: '0.72rem', color: textMuted, textTransform: 'uppercase', fontWeight: 700 }}>WhatsApp Support</span>
            <h4 style={{ margin: '2px 0 0 0', color: textMain, fontSize: '0.95rem', fontWeight: 800 }}>+91 98450 77112</h4>
          </div>
        </div>

        <div style={{
          background: cardBg, border: `1px solid ${borderCol}`,
          borderRadius: '14px', padding: '20px', display: 'flex', alignItems: 'center', gap: '14px'
        }}>
          <div style={{
            width: '44px', height: '44px', borderRadius: '12px',
            background: 'rgba(2,132,199,0.1)', color: '#0284c7',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <FiMail size={20} />
          </div>
          <div>
            <span style={{ fontSize: '0.72rem', color: textMuted, textTransform: 'uppercase', fontWeight: 700 }}>Email Guild Desk</span>
            <h4 style={{ margin: '2px 0 0 0', color: textMain, fontSize: '0.95rem', fontWeight: 800 }}>support@woodenzon.com</h4>
          </div>
        </div>
      </div>

      {/* Raised Support Tickets List */}
      {tickets.length > 0 && (
        <div style={{
          background: cardBg, border: `1px solid ${borderCol}`,
          borderRadius: '20px', padding: '24px', marginBottom: '28px',
          boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
        }}>
          <h3 style={{ margin: '0 0 16px 0', color: textMain, fontSize: '1.15rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FiCheckCircle color="#22c55e" /> My Active Support Inquiries ({tickets.length})
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
            {tickets.map((tkt) => (
              <div
                key={tkt.id}
                style={{
                  background: darkMode ? '#0f172a' : '#f8fafc',
                  border: `1px solid ${borderCol}`,
                  borderRadius: '12px', padding: '16px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#8B4513' }}>
                    #{tkt.id}
                  </span>
                  <span style={{
                    background: '#dcfce7', color: '#166534',
                    padding: '2px 8px', borderRadius: '10px', fontSize: '0.68rem', fontWeight: 800
                  }}>
                    {tkt.status}
                  </span>
                </div>
                <h5 style={{ margin: '0 0 4px 0', color: textMain, fontSize: '0.88rem', fontWeight: 700 }}>
                  {tkt.subject}
                </h5>
                <p style={{ margin: '0 0 8px 0', color: textMuted, fontSize: '0.78rem' }}>
                  Category: <strong>{tkt.category}</strong> • Order: {tkt.orderId}
                </p>
                <p style={{ margin: 0, color: textMuted, fontSize: '0.72rem' }}>
                  Submitted on: {tkt.date}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
        {/* FAQs Accordion */}
        <div>
          <h3 style={{ margin: '0 0 16px 0', color: textMain, fontSize: '1.15rem', fontWeight: 800 }}>
            Frequently Asked Questions
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {FAQ_SECTIONS.map((sec, secIdx) => (
              <div key={secIdx}>
                <h4 style={{ margin: '0 0 10px 0', color: '#8B4513', fontSize: '0.9rem', fontWeight: 800 }}>
                  {sec.category}
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {sec.items.map((item, itemIdx) => {
                    const key = `${secIdx}-${itemIdx}`;
                    const isExpanded = expandedIndex === key;
                    return (
                      <div
                        key={itemIdx}
                        style={{
                          background: cardBg, border: `1px solid ${borderCol}`,
                          borderRadius: '12px', overflow: 'hidden'
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => toggleAccordion(key)}
                          style={{
                            width: '100%', padding: '14px 18px', textAlign: 'left',
                            background: 'transparent', border: 'none', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            color: textMain, fontWeight: 700, fontSize: '0.88rem'
                          }}
                        >
                          <span>{item.q}</span>
                          {isExpanded ? <FiChevronUp size={16} color="#8B4513" /> : <FiChevronDown size={16} color={textMuted} />}
                        </button>

                        {isExpanded && (
                          <div style={{ padding: '0 18px 16px 18px', color: textMuted, fontSize: '0.82rem', lineHeight: '1.6' }}>
                            {item.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Submit Support Ticket Form */}
        <div>
          <div style={{
            background: cardBg, border: `1px solid ${borderCol}`,
            borderRadius: '20px', padding: '28px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
          }}>
            <h3 style={{ margin: '0 0 8px 0', color: textMain, fontSize: '1.15rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FiTool color="#8B4513" /> Submit a Support Ticket / Inquiry
            </h3>
            <p style={{ margin: '0 0 20px 0', color: textMuted, fontSize: '0.82rem' }}>
              Our senior woodworking team responds within 2 business hours.
            </p>

            {ticketSuccess && (
              <div style={{
                background: '#dcfce7', border: '1px solid #86efac', color: '#166534',
                padding: '12px 16px', borderRadius: '10px', marginBottom: '20px',
                fontWeight: 600, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px'
              }}>
                <FiCheckCircle size={16} /> Support ticket created! Reference ID: <strong>#TKT-{Math.floor(1000 + Math.random() * 9000)}</strong>
              </div>
            )}

            <form onSubmit={handleTicketSubmit}>
              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>Issue Category</label>
                <select
                  value={ticketCategory} onChange={(e) => setTicketCategory(e.target.value)}
                  style={{
                    width: '100%', padding: '10px', borderRadius: '10px',
                    border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                    color: textMain, fontSize: '0.88rem', outline: 'none'
                  }}
                >
                  <option value="Order & Delivery Tracking">Order & Delivery Freight Inquiries</option>
                  <option value="Custom Woodworking Consultation">Custom Woodworking & Blueprinting</option>
                  <option value="Return / Replacement Request">Return or Replacement Request</option>
                  <option value="Warranty Claim & Wood Care">10-Year Warranty Claim & Termite Check</option>
                  <option value="Payment / Invoice Query">Payment / Invoice Inquiry</option>
                </select>
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>Order ID (Optional)</label>
                <input
                  type="text" value={ticketOrder} onChange={(e) => setTicketOrder(e.target.value)}
                  placeholder="e.g. WDZ-98421"
                  style={{
                    width: '100%', padding: '10px', borderRadius: '10px',
                    border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                    color: textMain, fontSize: '0.88rem', outline: 'none'
                  }}
                />
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>Subject</label>
                <input
                  type="text" required value={ticketSubject} onChange={(e) => setTicketSubject(e.target.value)}
                  placeholder="Brief summary of your inquiry"
                  style={{
                    width: '100%', padding: '10px', borderRadius: '10px',
                    border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                    color: textMain, fontSize: '0.88rem', outline: 'none'
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>Message Details</label>
                <textarea
                  rows={4} required value={ticketMessage} onChange={(e) => setTicketMessage(e.target.value)}
                  placeholder="Describe your furniture request or issue in detail..."
                  style={{
                    width: '100%', padding: '10px', borderRadius: '10px',
                    border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                    color: textMain, fontSize: '0.88rem', outline: 'none', resize: 'vertical'
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  width: '100%', background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                  color: '#fff', border: 'none', padding: '12px', borderRadius: '10px',
                  fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  boxShadow: '0 4px 12px rgba(139,69,19,0.3)'
                }}
              >
                <FiSend size={16} /> Submit Ticket
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
