import React, { useState } from 'react';
import { FiSearch, FiChevronDown, FiChevronUp, FiBook, FiMessageSquare, FiPhone, FiMail } from 'react-icons/fi';

const faqs = [
  {
    category: 'Getting Started',
    items: [
      { q: 'How do I set up my carpenter profile?', a: 'Go to Settings > Profile to fill in your bio, skills, experience, hourly rate, and service area. Upload a profile photo to build trust with customers.' },
      { q: 'How do I add products to my shop?', a: 'Click "Add Product" in the sidebar. Fill in the product name, category, description, price, and stock. You can also add images and tags for better visibility.' },
      { q: 'How does customer booking work?', a: 'Customers browse your profile and click "Book Now". You receive a notification and can accept or decline the booking from the Bookings page.' },
    ]
  },
  {
    category: 'Payments & Earnings',
    items: [
      { q: 'When do I get paid for completed orders?', a: 'Payments are released within 2-3 business days after the customer confirms delivery. You can track all earnings in the Payments section.' },
      { q: 'What is the platform commission?', a: 'Woodenzon charges a 10% commission on each transaction. This covers payment processing, customer support, and platform maintenance.' },
      { q: 'How do I withdraw my earnings?', a: 'Go to Payments > Withdraw. Enter your bank account details and the amount. Withdrawals are processed in 1-2 business days.' },
    ]
  },
  {
    category: 'Products & Inventory',
    items: [
      { q: 'How many products can I list?', a: 'Basic plan allows up to 10 products. Premium allows unlimited product listings.' },
      { q: 'How do I manage my inventory?', a: 'Use the Inventory page to track raw materials and supplies. You can update quantities and get alerts when stock is low.' },
      { q: 'Can customers place custom orders?', a: 'Yes! Enable "Accept custom orders" when adding a product. Customers can message you with custom requirements.' },
    ]
  },
  {
    category: 'Reviews & Reputation',
    items: [
      { q: 'How can I improve my rating?', a: 'Respond to all customer inquiries promptly, deliver work on time, and follow up after completion. Good communication leads to better reviews.' },
      { q: 'Can I respond to negative reviews?', a: 'Yes! Go to Reviews & Feedback and click "Reply to Review". Always respond professionally and try to resolve any issues.' },
    ]
  },
];

const guides = [
  { title: 'Complete Profile Setup Guide', desc: 'Step-by-step guide to setting up your carpenter profile', icon: '📋', time: '5 min' },
  { title: 'How to Take Great Product Photos', desc: 'Photography tips for showcasing your woodwork', icon: '📸', time: '8 min' },
  { title: 'Pricing Your Services Correctly', desc: 'How to set competitive and profitable rates', icon: '💰', time: '6 min' },
  { title: 'Managing Customer Relationships', desc: 'Tips for excellent customer communication', icon: '🤝', time: '7 min' },
  { title: 'Growing Your Business on Woodenzon', desc: 'Strategies to get more orders and increase revenue', icon: '📈', time: '10 min' },
];

function HelpCenter() {
  const [search, setSearch] = useState('');
  const [openFaqs, setOpenFaqs] = useState({});
  const [activeCategory, setActiveCategory] = useState('all');

  const toggleFaq = (catIdx, itemIdx) => {
    const key = `${catIdx}-${itemIdx}`;
    setOpenFaqs(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredFaqs = faqs.map(cat => ({
    ...cat,
    items: cat.items.filter(item =>
      !search || item.q.toLowerCase().includes(search.toLowerCase()) || item.a.toLowerCase().includes(search.toLowerCase())
    )
  })).filter(cat => cat.items.length > 0);

  return (
    <div style={{ padding: '24px' }}>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, #8B4513, #A0522D)', borderRadius: '20px', padding: '40px', textAlign: 'center', color: '#fff', marginBottom: '28px' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '12px' }}>How can we help? 🪵</h2>
        <p style={{ opacity: 0.85, marginBottom: '24px', fontSize: '1rem' }}>Find answers to common questions or contact our support team</p>
        <div style={{ position: 'relative', maxWidth: '480px', margin: '0 auto' }}>
          <FiSearch style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search for help..." style={{
              width: '100%', padding: '14px 14px 14px 44px', border: 'none',
              borderRadius: '12px', fontSize: '0.95rem', outline: 'none', background: '#fff', color: '#1e293b'
            }} />
        </div>
      </div>

      {/* Quick Links */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', marginBottom: '28px' }}>
        {[
          { icon: '📚', title: 'Documentation', desc: 'Detailed guides and tutorials' },
          { icon: '💬', title: 'Live Chat', desc: 'Chat with support team' },
          { icon: '📞', title: 'Call Us', desc: '+91-1800-XXX-XXXX (Free)' },
        ].map((item, i) => (
          <div key={i} style={{ background: '#fff', borderRadius: '14px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9', cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'; }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>{item.icon}</div>
            <p style={{ fontWeight: 700, color: '#1e293b' }}>{item.title}</p>
            <p style={{ color: '#64748b', fontSize: '0.82rem', marginTop: '4px' }}>{item.desc}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '28px' }}>
        {/* FAQs */}
        <div>
          <h3 style={{ fontWeight: 700, color: '#1e293b', marginBottom: '16px', fontSize: '1.1rem' }}>❓ Frequently Asked Questions</h3>
          {filteredFaqs.map((cat, catIdx) => (
            <div key={catIdx} style={{ marginBottom: '20px' }}>
              <h4 style={{ fontWeight: 700, color: '#8B4513', marginBottom: '10px', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{cat.category}</h4>
              {cat.items.map((item, itemIdx) => {
                const key = `${catIdx}-${itemIdx}`;
                const isOpen = openFaqs[key];
                return (
                  <div key={itemIdx} style={{ background: '#fff', borderRadius: '12px', marginBottom: '8px', border: '1px solid #f1f5f9', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                    <button onClick={() => toggleFaq(catIdx, itemIdx)} style={{
                      width: '100%', padding: '14px 16px', background: 'none', border: 'none', cursor: 'pointer',
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'left'
                    }}>
                      <span style={{ fontWeight: 600, color: '#1e293b', fontSize: '0.88rem', lineHeight: 1.4 }}>{item.q}</span>
                      {isOpen ? <FiChevronUp style={{ color: '#8B4513', flexShrink: 0, marginLeft: '8px' }} /> : <FiChevronDown style={{ color: '#94a3b8', flexShrink: 0, marginLeft: '8px' }} />}
                    </button>
                    {isOpen && (
                      <div style={{ padding: '0 16px 14px', color: '#64748b', fontSize: '0.87rem', lineHeight: 1.7, borderTop: '1px solid #f1f5f9' }}>
                        <p style={{ marginTop: '12px' }}>{item.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Guides */}
        <div>
          <h3 style={{ fontWeight: 700, color: '#1e293b', marginBottom: '16px', fontSize: '1.1rem' }}>📖 Guides & Tutorials</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {guides.map((guide, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: '12px', padding: '16px', border: '1px solid #f1f5f9', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', cursor: 'pointer', display: 'flex', gap: '14px', alignItems: 'center', transition: 'all 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = '#fef9f0'}
                onMouseLeave={e => e.currentTarget.style.background = '#fff'}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0 }}>
                  {guide.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 700, color: '#1e293b', fontSize: '0.88rem' }}>{guide.title}</p>
                  <p style={{ color: '#64748b', fontSize: '0.78rem', marginTop: '2px' }}>{guide.desc}</p>
                </div>
                <span style={{ background: '#f1f5f9', color: '#64748b', padding: '4px 8px', borderRadius: '8px', fontSize: '0.72rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  📖 {guide.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div style={{ background: '#fff', borderRadius: '16px', padding: '28px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9' }}>
        <h3 style={{ fontWeight: 700, color: '#1e293b', marginBottom: '20px', fontSize: '1.1rem', textAlign: 'center' }}>
          Still need help? Contact our support team 🙋
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {[
            { icon: FiMessageSquare, label: 'Live Chat', value: 'Chat Now', desc: 'Avg. response: 2 min', action: true },
            { icon: FiPhone, label: 'Phone Support', value: '+91-1800-XXX-XXXX', desc: 'Mon-Sat, 9AM-6PM', action: false },
            { icon: FiMail, label: 'Email Support', value: 'support@woodenzon.com', desc: 'Response within 24 hours', action: false },
          ].map((contact, i) => {
            const Icon = contact.icon;
            return (
              <div key={i} style={{ textAlign: 'center', padding: '20px', background: '#f8fafc', borderRadius: '12px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, #8B4513, #A0522D)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                  <Icon style={{ color: '#fff' }} size={20} />
                </div>
                <p style={{ fontWeight: 700, color: '#1e293b', fontSize: '0.9rem' }}>{contact.label}</p>
                <p style={{ color: contact.action ? '#8B4513' : '#374151', fontWeight: contact.action ? 700 : 500, fontSize: '0.87rem', margin: '6px 0' }}>{contact.value}</p>
                <p style={{ color: '#94a3b8', fontSize: '0.75rem' }}>{contact.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default HelpCenter;
