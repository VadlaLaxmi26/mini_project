import React, { useState, useEffect, useContext } from 'react';
import {
  FiUser, FiLock, FiSave, FiCamera, FiAlertCircle, FiMapPin,
  FiCreditCard, FiAward, FiShield, FiHelpCircle, FiSettings, FiPhone, FiBookOpen
} from 'react-icons/fi';
import { authAPI, addressAPI, cardAPI, inventoryAPI, loyaltyAPI, usersAPI } from '../../services/api';
import { AuthContext } from '../../App';

const tabs = [
  { id: 'profile', label: 'Profile Settings', icon: FiUser },
  { id: 'addresses', label: 'Addresses & Cards', icon: FiMapPin },
  { id: 'security', label: 'Security & Sessions', icon: FiShield },
  { id: 'loyalty', label: 'Loyalty & Scratch Cards', icon: FiAward },
  { id: 'inventory', label: 'Furniture Inventory', icon: FiSettings },
  { id: 'help', label: 'Help & Care Manual', icon: FiHelpCircle }
];

const faqItems = [
  { q: 'How long does custom furniture take to build?', a: 'Standard items take 7-10 business days. Large custom orders (wardrobes/modular kitchens) can take up to 21 days.' },
  { q: 'Can I cancel or reschedule a booking?', a: 'Yes. You can reschedule or cancel for free up to 24 hours before the slot. Go to "My Bookings" and click details.' },
  { q: 'What wood type should I use for outdoor furniture?', a: 'Teak wood is highly recommended due to its natural oils that resist rain, weather, and insect damage.' }
];

const careTips = [
  { wood: 'Teak Wood', tip: 'Clean with mild soapy water. Apply teak oil once a year to prevent drying.' },
  { wood: 'Oak Wood', tip: 'Avoid direct heat sources. Use coasters and dust weekly with a dry cloth.' },
  { wood: 'Polished Finish', tip: 'Never use harsh chemical sprays. Polish with natural beeswax every 6 months.' }
];

function Settings({ darkMode, setActiveMenu }) {
  const { auth } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('profile');
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // Profile fields
  const [profile, setProfile] = useState({
    firstName: '', lastName: '', email: '', phone: '', address: '', profileImage: null
  });

  // Multiple Addresses
  const [addresses, setAddresses] = useState([]);
  const [newAddrLabel, setNewAddrLabel] = useState('');
  const [newAddrDetail, setNewAddrDetail] = useState('');

  // Saved Cards
  const [savedCards, setSavedCards] = useState([]);
  const [newCard, setNewCard] = useState({ holder: '', number: '', exp: '', cvv: '' });

  // Security variables
  const [security, setSecurity] = useState({ currentPwd: '', newPwd: '', confirmPwd: '' });
  const [twoFactor, setTwoFactor] = useState(false);

  // Account activity log
  const [activityLog] = useState([
    { action: 'Changed account password', ip: '192.168.1.45', time: 'Today 22:30' },
    { action: 'Added Work Address', ip: '192.168.1.45', time: 'Yesterday 11:15' }
  ]);

  const [sessions, setSessions] = useState([
    { id: 1, device: 'Chrome / Windows 11', location: 'Bangalore, KA', status: 'Active Session' },
    { id: 2, device: 'Firefox / Android 13', location: 'Chennai, TN', status: 'Last active 3 days ago' }
  ]);

  // Home Furniture Inventory
  const [inventory, setInventory] = useState([]);
  const [newInv, setNewInv] = useState({ name: '', date: '', warranty: '1 Year', value: '' });

  // Loyalty rewards scratch cards
  const [scratched, setScratched] = useState(false);
  const [rewardPoints, setRewardPoints] = useState(1250);

  // Support complaint state
  const [complaintText, setComplaintText] = useState('');
  const [complaintsList, setComplaintsList] = useState([]);

  // Expanded FAQ state
  const [expandedFaq, setExpandedFaq] = useState(null);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const [userRes, addressRes, cardsRes, loyaltyRes, inventoryRes] = await Promise.all([
        authAPI.getCurrentUser(),
        addressAPI.getAddresses().catch(() => ({ data: [] })),
        cardAPI.getCards().catch(() => ({ data: [] })),
        loyaltyAPI.getProfile().catch(() => ({ data: null })),
        inventoryAPI.getInventory().catch(() => ({ data: [] }))
      ]);

      const user = userRes.data?.user || userRes.data;

      setProfile({
        firstName: user.first_name || '',
        lastName: user.last_name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        profileImage: user.profile_image || null
      });

      if (addressRes.data && addressRes.data.length > 0) {
        setAddresses(addressRes.data);
      } else {
        setAddresses([
          { id: 1, label: 'Home Address', detail: 'Flat 405, Oakwood apartments, Bangalore, KA - 560001' },
          { id: 2, label: 'Office Address', detail: 'Tech Park, Tower C, 2nd floor, Bangalore, KA - 560037' }
        ]);
      }

      if (cardsRes.data && cardsRes.data.length > 0) {
        const mappedCards = cardsRes.data.map(c => ({
          id: c.id,
          type: 'Visa',
          last4: c.card_number_masked.slice(-4),
          holder: c.card_holder,
          exp: c.expiry_date
        }));
        setSavedCards(mappedCards);
      } else {
        setSavedCards([
          { id: 1, type: 'Visa', last4: '4111', holder: 'John Doe', exp: '12/28' }
        ]);
      }

      if (loyaltyRes.data) {
        setRewardPoints(loyaltyRes.data.points);
        setScratched(loyaltyRes.data.scratched);
      }

      if (inventoryRes.data && inventoryRes.data.length > 0) {
        setInventory(inventoryRes.data);
      } else {
        setInventory([
          { id: 1, name: 'Bespoke Oak Dining Table', date: '2026-02-14', warranty: '2 Years (Active)', value: 24000, maintenance: 'Polished' },
          { id: 2, name: 'Minimalist TV Stand', date: '2025-11-05', warranty: '1 Year (Active)', value: 8500, maintenance: 'Due for dusting' }
        ]);
      }
    } catch (err) {
      console.error('Failed to load profile settings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError('');
      const payload = {
        first_name: profile.firstName,
        last_name: profile.lastName,
        phone: profile.phone,
        address: profile.address
      };
      const res = await authAPI.updateProfile(payload);
      if (res.data?.user) {
        localStorage.setItem('user', JSON.stringify(res.data.user));
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error(err);
      setError('Failed to update details.');
    } finally {
      setSaving(false);
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('profile_image', file);
    try {
      setSaving(true);
      setError('');
      const res = await authAPI.updateProfileImage(formData);
      const updatedUser = res.data?.user || res.data;
      setProfile(prev => ({ ...prev, profileImage: updatedUser.profile_image }));
      localStorage.setItem('user', JSON.stringify(updatedUser));
      alert('Avatar uploaded successfully!');
    } catch (err) {
      console.error(err);
      setError('Failed to upload avatar.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    if (!newAddrLabel || !newAddrDetail) return;
    try {
      const payload = { label: newAddrLabel, detail: newAddrDetail };
      const res = await addressAPI.addAddress(payload);
      setAddresses([...addresses, res.data]);
      setNewAddrLabel('');
      setNewAddrDetail('');
      alert('Address added to your Saved Delivery Locations.');
    } catch (err) {
      console.error(err);
      alert('Failed to save address.');
    }
  };

  const handleAddCard = async (e) => {
    e.preventDefault();
    if (!newCard.holder || !newCard.number || !newCard.exp) return;
    try {
      const payload = {
        card_holder: newCard.holder,
        card_number_masked: newCard.number,
        expiry_date: newCard.exp
      };
      const res = await cardAPI.addCard(payload);
      setSavedCards([...savedCards, {
        id: res.data.id,
        type: 'Visa',
        last4: res.data.card_number_masked.slice(-4),
        holder: res.data.card_holder,
        exp: res.data.expiry_date
      }]);
      setNewCard({ holder: '', number: '', exp: '', cvv: '' });
      alert('Payment Method registered.');
    } catch (err) {
      console.error(err);
      alert('Failed to register payment card.');
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (security.newPwd !== security.confirmPwd) {
      setError('Passwords do not match.');
      return;
    }
    try {
      setSaving(true);
      setError('');
      await authAPI.changePassword({
        current_password: security.currentPwd,
        new_password: security.newPwd,
        confirm_password: security.confirmPwd
      });
      setSecurity({ currentPwd: '', newPwd: '', confirmPwd: '' });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error(err);
      setError('Incorrect current password.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddInventory = async (e) => {
    e.preventDefault();
    if (!newInv.name || !newInv.value) return;
    try {
      const payload = {
        name: newInv.name,
        purchase_date: newInv.date || new Date().toISOString().split('T')[0],
        warranty: `${newInv.warranty} (Active)`,
        value: parseFloat(newInv.value),
        maintenance: 'Healthy'
      };
      const res = await inventoryAPI.addInventoryItem(payload);
      setInventory([...inventory, res.data]);
      setNewInv({ name: '', date: '', warranty: '1 Year', value: '' });
      alert('Furniture item added to your Home Inventory.');
    } catch (err) {
      console.error(err);
      alert('Failed to add item to inventory.');
    }
  };

  const handleRevokeSession = (id) => {
    setSessions(sessions.filter(s => s.id !== id));
    alert('Session revoked successfully.');
  };

  const scratchCardReward = async () => {
    if (scratched) return;
    try {
      const res = await loyaltyAPI.scratchCard();
      setScratched(true);
      setRewardPoints(res.data.profile.points);
      alert('Congratulations! You scratched and won 150 Loyalty points!');
    } catch (err) {
      console.error(err);
      alert('Failed to claim scratch card.');
    }
  };

  const handleComplaintSubmit = async (e) => {
    e.preventDefault();
    if (!complaintText) return;
    try {
      const payload = {
        name: `${profile.firstName} ${profile.lastName}`,
        email: profile.email,
        subject: 'Woodenzon Customer Dashboard Complaint Ticket',
        message: complaintText
      };
      await usersAPI.contactQuery(payload);
      setComplaintsList([...complaintsList, { id: Date.now(), date: new Date().toLocaleDateString(), text: complaintText, status: 'Open' }]);
      setComplaintText('');
      alert('Complaint ticket filed and email notifications successfully dispatched!');
    } catch (err) {
      console.error(err);
      alert('Failed to submit complaint ticket.');
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '300px' }}>
        <div style={{
          width: '40px', height: '40px', border: '3px solid #f1f5f9',
          borderTop: '3px solid #8B4513', borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px', display: 'flex', gap: '24px', flexWrap: 'wrap' }}>

      {/* Settings Navigation sidebar */}
      <div style={{
        width: '100%', maxWidth: '240px', background: darkMode ? '#1e293b' : '#fff',
        borderRadius: '16px', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
        padding: '16px', height: 'fit-content', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.03)'
      }}>
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setError(''); }}
              style={{
                width: '100%', padding: '12px 16px', display: 'flex', alignItems: 'center',
                gap: '12px', border: 'none', borderRadius: '10px', cursor: 'pointer',
                fontWeight: isActive ? 700 : 500, fontSize: '0.88rem',
                backgroundColor: isActive ? '#8B4513' : 'transparent',
                color: isActive ? '#fff' : (darkMode ? '#cbd5e1' : '#475569'),
                marginBottom: '4px', textAlign: 'left', transition: 'all 0.15s'
              }}
            >
              <Icon size={18} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Settings Forms Content */}
      <div style={{
        flex: 1, minWidth: '320px', background: darkMode ? '#1e293b' : '#fff',
        borderRadius: '16px', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
        padding: '24px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.03)'
      }}>

        {error && (
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', padding: '12px 16px', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: '10px', border: '1px solid rgba(239, 68, 68, 0.2)', marginBottom: '20px', fontSize: '0.85rem' }}>
            <FiAlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {saved && (
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', padding: '12px 16px', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '10px', border: '1px solid rgba(16, 185, 129, 0.2)', marginBottom: '20px', fontSize: '0.85rem' }}>
            <span>✓ Operation complete successfully!</span>
          </div>
        )}

        {/* Tab 1: Profile Settings */}
        {activeTab === 'profile' && (
          <div>
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.1rem', fontWeight: 700, marginBottom: '20px' }}>
              Edit Profile Information
            </h3>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '28px' }}>
              <div style={{ position: 'relative' }}>
                {profile.profileImage ? (
                  <img src={profile.profileImage} alt="Profile Avatar" onError={(e) => { e.currentTarget.style.display = 'none'; }} style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #8B4513' }} />
                ) : (
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, #8B4513, #A0522D)', color: '#fff', fontWeight: 700, fontSize: '1.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {profile.firstName?.[0] || 'C'}
                  </div>
                )}
                <label style={{ position: 'absolute', bottom: '0', right: '0', backgroundColor: '#8B4513', color: '#fff', borderRadius: '50%', width: '26px', height: '26px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: '2px solid #fff' }}>
                  <FiCamera size={14} />
                  <input type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
                </label>
              </div>
              <div>
                <h4 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontWeight: 700 }}>Profile Picture</h4>
                <p style={{ color: '#64748b', fontSize: '0.78rem', marginTop: '4px' }}>Upload custom JPEG or PNG.</p>
              </div>
            </div>

            <form onSubmit={handleSaveProfile}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: darkMode ? '#cbd5e1' : '#475569', marginBottom: '6px' }}>First Name</label>
                  <input type="text" value={profile.firstName} onChange={e => setProfile({ ...profile, firstName: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b', outline: 'none' }} required />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: darkMode ? '#cbd5e1' : '#475569', marginBottom: '6px' }}>Last Name</label>
                  <input type="text" value={profile.lastName} onChange={e => setProfile({ ...profile, lastName: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b', outline: 'none' }} required />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: darkMode ? '#cbd5e1' : '#475569', marginBottom: '6px' }}>Email</label>
                  <input type="email" value={profile.email} disabled style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#334155' : '#e2e8f0', color: '#888', cursor: 'not-allowed' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: darkMode ? '#cbd5e1' : '#475569', marginBottom: '6px' }}>Phone</label>
                  <input type="text" value={profile.phone} onChange={e => setProfile({ ...profile, phone: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b', outline: 'none' }} />
                </div>
              </div>

              <button type="submit" disabled={saving} style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#8B4513', color: '#fff', border: 'none', borderRadius: '10px', padding: '10px 20px', fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer', opacity: saving ? 0.7 : 1 }}>
                <FiSave /> {saving ? 'Saving...' : 'Save Settings'}
              </button>
            </form>
          </div>
        )}

        {/* Tab 2: Addresses & Saved Payment Cards */}
        {activeTab === 'addresses' && (
          <div>
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>
              Saved Address Book
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
              {addresses.map(addr => (
                <div key={addr.id} style={{ padding: '14px', borderRadius: '10px', background: darkMode ? '#0f172a' : '#f8fafc', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  <FiMapPin style={{ color: '#8B4513', marginTop: '3px' }} />
                  <div>
                    <strong>{addr.label}</strong>
                    <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '2px' }}>{addr.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddAddress} style={{ marginBottom: '32px', paddingBottom: '24px', borderBottom: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}` }}>
              <h4 style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '10px' }}>Add Location</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '10px', marginBottom: '10px' }}>
                <input type="text" placeholder="e.g. Work Cabin" value={newAddrLabel} onChange={e => setNewAddrLabel(e.target.value)} style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #ccc' }} required />
                <input type="text" placeholder="Complete street name, floor, city..." value={newAddrDetail} onChange={e => setNewAddrDetail(e.target.value)} style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #ccc' }} required />
              </div>
              <button type="submit" style={{ padding: '8px 16px', background: '#8B4513', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}>
                Save Location
              </button>
            </form>

            {/* Saved Cards */}
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>
              Saved Credit / Debit Cards
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginBottom: '20px' }}>
              {savedCards.map(card => (
                <div key={card.id} style={{ width: '180px', padding: '14px', borderRadius: '10px', background: 'linear-gradient(135deg, #1e293b, #0f172a)', color: '#fff', border: '1px solid #334155' }}>
                  <div style={{ fontSize: '0.7rem', opacity: 0.8, textTransform: 'uppercase' }}>{card.type}</div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, margin: '8px 0' }}>•••• •••• •••• {card.last4}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem' }}>
                    <span>{card.holder}</span>
                    <span>{card.exp}</span>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddCard}>
              <h4 style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '10px' }}>Add Card</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '8px', marginBottom: '10px' }}>
                <input type="text" placeholder="Cardholder Name" value={newCard.holder} onChange={e => setNewCard({ ...newCard, holder: e.target.value })} style={{ padding: '8px', borderRadius: '8px', border: '1px solid #ccc' }} required />
                <input type="text" placeholder="Card Number" value={newCard.number} onChange={e => setNewCard({ ...newCard, number: e.target.value })} style={{ padding: '8px', borderRadius: '8px', border: '1px solid #ccc' }} required />
                <input type="text" placeholder="MM/YY" value={newCard.exp} onChange={e => setNewCard({ ...newCard, exp: e.target.value })} style={{ padding: '8px', borderRadius: '8px', border: '1px solid #ccc' }} required />
              </div>
              <button type="submit" style={{ padding: '8px 16px', background: '#8B4513', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}>
                Register Payment Method
              </button>
            </form>
          </div>
        )}

        {/* Tab 3: Security & Session Log */}
        {activeTab === 'security' && (
          <div>
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.1rem', fontWeight: 700, marginBottom: '20px' }}>
              Change Password
            </h3>
            <form onSubmit={handleChangePassword} style={{ marginBottom: '32px', paddingBottom: '24px', borderBottom: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}` }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px', marginBottom: '14px' }}>
                <input type="password" placeholder="Current Password" value={security.currentPwd} onChange={e => setSecurity({ ...security, currentPwd: e.target.value })} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }} required />
                <input type="password" placeholder="New Password" value={security.newPwd} onChange={e => setSecurity({ ...security, newPwd: e.target.value })} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }} required />
                <input type="password" placeholder="Confirm Password" value={security.confirmPwd} onChange={e => setSecurity({ ...security, confirmPwd: e.target.value })} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }} required />
              </div>
              <button type="submit" style={{ padding: '8px 20px', background: '#8B4513', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}>Update Password</button>
            </form>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', paddingBottom: '24px', borderBottom: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}` }}>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>Two-Factor Authentication (2FA)</h4>
                <p style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>Verify sign-ins using email verification codes.</p>
              </div>
              <label style={{ cursor: 'pointer', display: 'flex', gap: '6px', fontSize: '0.82rem' }}>
                <input type="checkbox" checked={twoFactor} onChange={e => setTwoFactor(e.target.checked)} />
                {twoFactor ? 'Enabled' : 'Disabled'}
              </label>
            </div>

            {/* Session Management */}
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>
              Device Session Management
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '32px' }}>
              {sessions.map(sess => (
                <div key={sess.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: darkMode ? '#0f172a' : '#f8fafc', borderRadius: '8px', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, fontSize: '0.8rem' }}>
                  <div>
                    <strong>{sess.device}</strong>
                    <div style={{ color: '#64748b', fontSize: '0.72rem' }}>{sess.location} | {sess.status}</div>
                  </div>
                  <button onClick={() => handleRevokeSession(sess.id)} style={{ border: 'none', background: '#ef4444', color: '#fff', fontSize: '0.7rem', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer' }}>
                    Revoke
                  </button>
                </div>
              ))}
            </div>

            {/* Account Activity log */}
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.1rem', fontWeight: 700, marginBottom: '14px' }}>
              Account Activity Log
            </h3>
            <table style={{ width: '100%', fontSize: '0.8rem', textAlign: 'left' }}>
              <thead>
                <tr>
                  <th>Action</th>
                  <th>IP Address</th>
                  <th>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {activityLog.map((log, idx) => (
                  <tr key={idx}>
                    <td>{log.action}</td>
                    <td>{log.ip}</td>
                    <td>{log.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 4: Loyalty Program Scratch Card */}
        {activeTab === 'loyalty' && (
          <div>
            <div style={{
              background: 'linear-gradient(135deg, #8B4513, #CD7F32)', color: '#fff',
              padding: '20px', borderRadius: '16px', marginBottom: '24px'
            }}>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', background: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: '10px' }}>
                Loyalty Tier level
              </span>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '6px 0 10px' }}>🌟 PLATINUM TIER</h3>
              <div style={{ fontSize: '0.85rem' }}>Reward Points Balance: <strong>{rewardPoints} pts</strong></div>
            </div>

            {/* Interactive Scratch card */}
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.1rem', fontWeight: 700, marginBottom: '12px' }}>
              Milestone Reward Scratch Card
            </h3>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
              <div
                onClick={scratchCardReward}
                style={{
                  width: '240px', height: '140px', borderRadius: '14px',
                  background: scratched ? '#fff' : 'repeating-linear-gradient(45deg, #ccc, #ccc 10px, #bbb 10px, #bbb 20px)',
                  color: scratched ? '#8B4513' : '#64748b', border: '2px dashed #8B4513',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 800, fontSize: scratched ? '1.4rem' : '1rem',
                  cursor: scratched ? 'default' : 'pointer', textAlign: 'center', transition: 'all 0.3s'
                }}
              >
                {scratched ? (
                  <div>
                    🎉 YOU WON
                    <div style={{ fontSize: '1.8rem', fontWeight: 900 }}>150 Points!</div>
                  </div>
                ) : (
                  '👉 Scratch here to reveal reward!'
                )}
              </div>
            </div>

            {/* Referral generator code */}
            <div style={{
              border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, borderRadius: '14px',
              padding: '16px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}>
              <div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700 }}>Referral Code</h4>
                <p style={{ fontSize: '0.78rem', color: '#64748b' }}>Refer a friend to earn 100 points instantly.</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ background: '#8B4513', color: '#fff', padding: '6px 12px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 700 }}>REF-WOOD-92A</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Home Furniture Inventory */}
        {activeTab === 'inventory' && (
          <div>
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>
              Home Furniture Inventory Directory
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
              {inventory.map(item => (
                <div key={item.id} style={{ padding: '14px', borderRadius: '10px', background: darkMode ? '#0f172a' : '#f8fafc', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong>{item.name}</strong>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '2px' }}>Bought: {item.date} | Warranty: {item.warranty}</div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Maintenance status: <span style={{ color: '#22c55e', fontWeight: 700 }}>{item.maintenance}</span></div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#8B4513' }}>₹{item.value.toLocaleString()}</div>
                    <span style={{ fontSize: '0.68rem', color: '#94a3b8' }}>Est. Value</span>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddInventory}>
              <h4 style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '10px' }}>Register Owned Furniture</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '8px', marginBottom: '10px' }}>
                <input type="text" placeholder="Furniture Name (e.g. Mahogany cabinet)" value={newInv.name} onChange={e => setNewInv({ ...newInv, name: e.target.value })} style={{ padding: '8px', borderRadius: '8px', border: '1px solid #ccc' }} required />
                <input type="number" placeholder="Est. Value (₹)" value={newInv.value} onChange={e => setNewInv({ ...newInv, value: e.target.value })} style={{ padding: '8px', borderRadius: '8px', border: '1px solid #ccc' }} required />
                <input type="date" value={newInv.date} onChange={e => setNewInv({ ...newInv, date: e.target.value })} style={{ padding: '8px', borderRadius: '8px', border: '1px solid #ccc' }} />
              </div>
              <button type="submit" style={{ padding: '8px 16px', background: '#8B4513', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}>
                Add to Inventory List
              </button>
            </form>
          </div>
        )}

        {/* Tab 6: Help, care manuals, support consults */}
        {activeTab === 'help' && (
          <div>
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.1rem', fontWeight: 700, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FiBookOpen /> Wood Furniture Care Guidelines
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
              {careTips.map((tip, i) => (
                <div key={i} style={{ padding: '12px 16px', borderRadius: '10px', background: darkMode ? '#0f172a' : '#f8fafc', borderLeft: '4px solid #8B4513' }}>
                  <strong>{tip.wood}:</strong>
                  <p style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>{tip.tip}</p>
                </div>
              ))}
            </div>

            {/* Video Consultation Request */}
            <div style={{ padding: '16px', background: 'rgba(139,69,19,0.05)', border: '1.5px solid #8B4513', borderRadius: '12px', marginBottom: '28px' }}>
              <h4 style={{ fontWeight: 700, color: '#8B4513', marginBottom: '4px' }}>🎥 Request Video Design Consultation</h4>
              <p style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: '10px' }}>Schedule a live 1-on-1 virtual walkthrough video call with our senior interior consultants.</p>
              <button onClick={() => alert('Video design consultation requested! Our lead stylist will email you meeting link times.')} style={{ padding: '6px 12px', background: '#8B4513', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}>
                Schedule Consultation
              </button>
            </div>

            {/* FAQs */}
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.1rem', fontWeight: 700, marginBottom: '14px' }}>
              Help Center FAQs
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
              {faqItems.map((item, idx) => (
                <div key={idx} style={{ borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
                  <button onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)} style={{ width: '100%', border: 'none', background: 'none', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
                    <span>{item.q}</span>
                    <span>{expandedFaq === idx ? '▲' : '▼'}</span>
                  </button>
                  {expandedFaq === idx && (
                    <p style={{ padding: '8px 0', fontSize: '0.78rem', color: '#64748b' }}>{item.a}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Raise complaint tickets */}
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.1rem', fontWeight: 700, marginBottom: '14px' }}>
              Raise Complaint Ticket
            </h3>
            <form onSubmit={handleComplaintSubmit} style={{ marginBottom: '20px' }}>
              <textarea placeholder="Describe details of the complaint ticket..." value={complaintText} onChange={e => setComplaintText(e.target.value)} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, outline: 'none', minHeight: '60px', fontSize: '0.8rem' }} />
              <button type="submit" style={{ padding: '8px 16px', background: '#8B4513', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer', marginTop: '6px' }}>Submit Complaint</button>
            </form>

            {complaintsList.length > 0 && (
              <div style={{ marginTop: '14px' }}>
                <h4 style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>Submitted Tickets</h4>
                {complaintsList.map(comp => (
                  <div key={comp.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px dashed #eee', fontSize: '0.75rem' }}>
                    <span style={{ color: '#64748b' }}>{comp.date} - {comp.text}</span>
                    <strong style={{ color: '#f39c12' }}>{comp.status}</strong>
                  </div>
                ))}
              </div>
            )}

            {/* Support hotline */}
            <div style={{ display: 'flex', gap: '14px', marginTop: '24px', flexWrap: 'wrap', paddingTop: '16px', borderTop: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#8B4513' }}>
                <FiPhone /> <strong>Support Line:</strong> 1800-419-WOODENZON
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default Settings;
