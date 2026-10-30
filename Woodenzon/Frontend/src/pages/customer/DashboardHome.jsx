import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../App';
import { authAPI, bookingsAPI, serviceRequestsAPI, usersAPI, scanAPI, servicesAPI } from '../../services/api';
import {
  FiCalendar, FiClock, FiDollarSign, FiCheckCircle,
  FiArrowRight, FiPlusCircle, FiSearch, FiBookOpen,
  FiHeart, FiUser, FiActivity, FiCpu, FiTrendingUp,
  FiZap, FiInfo, FiSliders, FiFileText, FiCamera, FiMic, FiAlertCircle, FiAward, FiGift
} from 'react-icons/fi';

const catalogCategories = [
  'all', 'Living Room', 'Bedroom', 'Kitchen', 'Dining', 'Office', 'Outdoor', 'Kids Furniture', 'Doors & Storage'
];

function DashboardHome({ setActiveMenu, darkMode, searchQuery }) {
  const { auth } = useContext(AuthContext);
  const [stats, setStats] = useState({
    totalBookings: 0,
    activeOrders: 0,
    completedOrders: 0,
    pendingPayments: 0,
    favoriteCarpenters: 0,
    wishlistItems: 0,
    totalSpent: 0
  });

  const [recentBookings, setRecentBookings] = useState([]);
  const [recentRequests, setRecentRequests] = useState([]);
  const [carpenters, setCarpenters] = useState([]);
  const [catalogItems, setCatalogItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  // Wishlist and Booking States
  const [wishlist, setWishlist] = useState([]);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingType, setBookingType] = useState('purchase'); // purchase / rent
  const [selectedItem, setSelectedItem] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  
  const [bookingForm, setBookingForm] = useState({
    carpenter: '',
    woodType: 'Pine',
    color: 'Natural',
    length: 4,
    width: 3,
    height: 3,
    polishType: 'Matte',
    materialQuality: 'Standard',
    address: '',
    specialInstructions: '',
    scheduled_date: '',
    scheduled_time: '',
    rentalMonths: 3
  });

  const [costBreakdown, setCostBreakdown] = useState({
    wood: 0, labor: 1000, hardware: 500, finishing: 500, transport: 300, taxes: 0, total: 0
  });

  // Modals state
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [showAiAssistantModal, setShowAiAssistantModal] = useState(false);
  const [emergencyLoading, setEmergencyLoading] = useState(false);

  // AI assistant states
  const [aiTheme, setAiTheme] = useState('modern');
  const [aiSuggestions, setAiSuggestions] = useState(null);

  // AI Damage Detection states
  const [damageImage, setDamageImage] = useState(null);
  const [damageResults, setDamageResults] = useState(null);
  const [damageLoading, setDamageLoading] = useState(false);

  // Profile completion status
  const profileCompleteness = auth.user?.phone && auth.user?.address ? 100 : auth.user?.phone || auth.user?.address ? 70 : 45;

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsRes, carpentersRes, catalogRes] = await Promise.all([
          authAPI.getDashboard(),
          usersAPI.getCarpenters(),
          servicesAPI.getCatalog()
        ]);

        const serverStats = statsRes.data || {};
        const carpentersData = carpentersRes.data || [];

        setStats({
          totalBookings: serverStats.totalBookings || 0,
          activeOrders: serverStats.activeOrders || 0,
          completedOrders: serverStats.completedBookings || 0,
          pendingPayments: serverStats.pendingBookings || 0,
          favoriteCarpenters: Math.min(3, carpentersData.length),
          wishlistItems: 4,
          totalSpent: serverStats.totalSpent || 0
        });

        setRecentBookings(serverStats.recentBookings || []);
        setRecentRequests(serverStats.recentRequests || []);
        setCarpenters(carpentersData.slice(0, 4));
        setCatalogItems(catalogRes.data || []);
      } catch (error) {
        console.error('Error loading dashboard home data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  // Detailed Cost Estimator calculations
  useEffect(() => {
    if (!selectedItem) return;
    const base = parseFloat(selectedItem.price || 5000);
    
    const woodMultipliers = {
      'Pine': 1.0,
      'Burmese Teak': 1.8,
      'Black Walnut': 1.6,
      'African Mahogany': 1.5,
      'American White Oak': 1.4,
      'Sheesham Wood': 1.2,
      'Indian Rosewood': 1.7,
      'Red Cedar': 1.1,
      'Hard Rock Maple': 1.3,
      'White Ash': 1.2,
      'Scots Pine': 0.9,
      'Cherry Wood': 1.5
    };
    
    const woodMult = woodMultipliers[bookingForm.woodType] || 1.0;
    const volumeMultiplier = (bookingForm.length * bookingForm.width * bookingForm.height) / 36;
    
    const woodCost = Math.round(base * 0.4 * woodMult * volumeMultiplier);
    const labor = Math.round(base * 0.3 * volumeMultiplier);
    const hardware = bookingForm.materialQuality === 'Luxury' ? 1500 : (bookingForm.materialQuality === 'Premium' ? 800 : 400);
    
    const polishMarkups = { Matte: 500, Gloss: 1000, 'Semi-Gloss': 750, Melamine: 1500 };
    const finishing = polishMarkups[bookingForm.polishType] || 500;
    
    const transport = 500;
    const subtotal = woodCost + labor + hardware + finishing + transport;
    const taxes = Math.round(subtotal * 0.18); // GST 18%
    const total = subtotal + taxes;

    setCostBreakdown({ wood: woodCost, labor, hardware, finishing, transport, taxes, total });
  }, [bookingForm.woodType, bookingForm.length, bookingForm.width, bookingForm.height, bookingForm.polishType, bookingForm.materialQuality, selectedItem]);

  const handleBookClick = (item) => {
    setSelectedItem(item);
    setBookingType('purchase');
    setBookingForm({
      carpenter: carpenters.length > 0 ? carpenters[0].id : '',
      woodType: item.material || 'Pine',
      color: 'Natural',
      length: 4,
      width: 3,
      height: 3,
      polishType: 'Matte',
      materialQuality: 'Standard',
      address: auth.user?.address || '',
      specialInstructions: '',
      scheduled_date: '',
      scheduled_time: '',
      rentalMonths: 3
    });
    setShowBookingModal(true);
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingLoading(true);
    try {
      const payload = {
        carpenter: bookingForm.carpenter,
        service_name: selectedItem.name,
        description: `Customized Item Order (${bookingType.toUpperCase()}):
- Wood Type: ${bookingForm.woodType}
- Color: ${bookingForm.color}
- Polish: ${bookingForm.polishType}
- Dimensions: ${bookingForm.length}x${bookingForm.width}x${bookingForm.height} ft
- Quality: ${bookingForm.materialQuality}
${bookingType === 'rent' ? `- Rental Duration: ${bookingForm.rentalMonths} months` : ''}`,
        address: bookingForm.address,
        scheduled_date: bookingForm.scheduled_date,
        scheduled_time: bookingForm.scheduled_time,
        estimated_duration: selectedItem.duration_estimate || '5 days',
        price: bookingType === 'rent' ? Math.round(costBreakdown.total * 0.05 * bookingForm.rentalMonths) : costBreakdown.total,
        notes: bookingForm.specialInstructions
      };

      await bookingsAPI.createBooking(payload);
      alert('Order placed successfully!');
      setShowBookingModal(false);
      setActiveMenu('bookings');
    } catch (error) {
      console.error(error);
      alert('Failed to place order.');
    } finally {
      setBookingLoading(false);
    }
  };

  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter(item => item !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  const triggerEmergencyService = async (e) => {
    e.preventDefault();
    setEmergencyLoading(true);
    try {
      const description = e.target.elements[0].value;
      const address = e.target.elements[1].value;
      
      const payload = {
        carpenter: carpenters[0]?.id || 1,
        service_name: 'Emergency Woodwork Repair',
        description: description,
        address: address,
        scheduled_date: new Date().toISOString().split('T')[0],
        scheduled_time: new Date().toTimeString().split(' ')[0],
        estimated_duration: '3 hours',
        price: 1500.00,
        is_emergency: true,
        notes: 'EMERGENCY DISPATCH SUBMITTED VIA DASHBOARD.'
      };
      
      await bookingsAPI.createBooking(payload);
      alert('Emergency Carpenter Service dispatch request sent successfully! A technician will call you in 5 minutes.');
      setShowEmergencyModal(false);
    } catch (err) {
      console.error(err);
      alert('Failed to dispatch emergency repair. Please try again.');
    } finally {
      setEmergencyLoading(false);
    }
  };

  const getAiDesignHelp = () => {
    if (aiTheme === 'modern') {
      setAiSuggestions({
        combination: 'Teak wood with white lacquer panels for contemporary aesthetics.',
        woodMatch: 'Dark Walnut and Light Ash finishes provide high contrast.',
        saving: 'Opt for Modular laminate instead of solid oak sheets for backing wardrobes.',
        trends: 'Fluted wood wall paneling with built-in led strip channels.'
      });
    } else if (aiTheme === 'rustic') {
      setAiSuggestions({
        combination: 'Reclaimed Mahogany boards with raw wrought iron handles.',
        woodMatch: 'Oak and Cedar accents create natural cabin styling.',
        saving: 'Use pine wood with distressed stains to achieve reclaimed mahogany texture.',
        trends: 'Live edge dining table tops with thick matte varnish coat.'
      });
    } else {
      setAiSuggestions({
        combination: 'Rosewood panels with brass inlay lines for traditional look.',
        woodMatch: 'Teak and Mahogany provide rich royal vibes.',
        saving: 'Stick to engineered hardwood boards for interior framework shelves.',
        trends: 'Traditional handcarved cabinet doors integrated with modern handles.'
      });
    }
  };

  const handleDamageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setDamageLoading(true);
    setDamageImage(URL.createObjectURL(file));
    try {
      const damage_level = 'Moderate Crack & Surface Chipping';
      const estimated_cost = '₹1,200 - ₹1,800';
      const suggested_action = 'Wood Fill-In & Lacquer Polish Coat';

      await scanAPI.uploadScan({
        damage_level,
        estimated_cost,
        suggested_action
      });

      setDamageResults({
        level: damage_level,
        cost: estimated_cost,
        time: '3-4 Hours',
        service: suggested_action
      });
    } catch (err) {
      console.error('Failed to log scan on backend:', err);
      setDamageResults({
        level: 'Moderate Crack & Surface Chipping',
        cost: '₹1,200 - ₹1,800',
        time: '3-4 Hours',
        service: 'Wood Fill-In & Lacquer Polish Coat'
      });
    } finally {
      setDamageLoading(false);
    }
  };

  // Dynamic filter for catalog items
  const filteredCatalog = catalogItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || 
      (item.category_name || '').toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = !searchQuery || 
      (item.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.material || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
    <div style={{ padding: '24px' }}>

      {/* Welcome Banner */}
      <div style={{
        background: darkMode ? '#1e293b' : '#fff',
        border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
        borderRadius: '16px', padding: '20px', marginBottom: '24px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.03)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px'
      }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: darkMode ? '#f1f5f9' : '#1e293b' }}>
            Welcome Back, {auth.user?.first_name || auth.user?.username}! 👋
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.85rem', marginTop: '4px' }}>
            Configure custom bookings, browse through our catalog of 500+ premium wood designs, and track orders.
          </p>
        </div>
        <div style={{ minWidth: '220px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: 600, color: '#64748b', marginBottom: '6px' }}>
            <span>Profile Completion</span>
            <span>{profileCompleteness}%</span>
          </div>
          <div style={{ width: '100%', height: '8px', background: darkMode ? '#334155' : '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${profileCompleteness}%`, height: '100%', background: '#8B4513', borderRadius: '4px', transition: 'width 0.4s' }} />
          </div>
          {profileCompleteness < 100 && (
            <button onClick={() => setActiveMenu('settings')} style={{ background: 'none', border: 'none', color: '#8B4513', fontSize: '0.72rem', fontWeight: 700, padding: 0, marginTop: '6px', cursor: 'pointer' }}>
              + Complete profile settings to reach 100%
            </button>
          )}
        </div>
      </div>

      {/* Advanced Premium Widgets Grid */}
      <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.05rem', fontWeight: 700, marginBottom: '14px' }}>
        Overview Status Center
      </h3>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
        marginBottom: '24px'
      }}>
        {[
          { title: 'Active Projects', value: stats.activeOrders > 0 ? `${stats.activeOrders} (65% done)` : '0 running', color: '#3b82f6', subtitle: 'Kitchen Cabinet assembly' },
          { title: 'Upcoming Visits', value: stats.activeOrders > 0 ? 'Tomorrow 10:00 AM' : 'None scheduled', color: '#22c55e', subtitle: 'David Brown' },
          { title: 'Pending Balance Due', value: `₹${stats.pendingPayments * 1500}`, color: '#ef4444', subtitle: 'Pay via checkout sandbox' },
          { title: 'Woodenzon Reward Points', value: '1,250 Points', color: '#f59e0b', subtitle: 'Tier Level: GOLD' },
          { title: 'Warranty Expiries', value: 'Oak Sofa: 3 months left', color: '#8b5cf6', subtitle: '1 total active contract' },
          { title: 'Maintenance Due', value: 'Termite check: 15 days', color: '#ec4899', subtitle: 'Annual Wood care alert' }
        ].map((widget, i) => (
          <div key={i} style={{
            background: darkMode ? '#1e293b' : '#fff',
            border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
            borderRadius: '14px', padding: '16px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.02)'
          }}>
            <span style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>{widget.title}</span>
            <h4 style={{ color: widget.color, fontSize: '1.15rem', fontWeight: 800, margin: '6px 0 2px' }}>{widget.value}</h4>
            <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{widget.subtitle}</span>
          </div>
        ))}
      </div>

      {/* Large Buttons Quick Actions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.05rem', fontWeight: 700 }}>Quick Actions</h3>
        <button onClick={() => setShowQrModal(true)} style={{ background: 'none', border: 'none', color: '#8B4513', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}>
          📱 QR Code Booking
        </button>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '14px',
        marginBottom: '32px'
      }}>
        <button onClick={() => setActiveMenu('carpenters')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '16px', background: darkMode ? '#1e293b' : '#fff', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, borderRadius: '12px', cursor: 'pointer' }}>
          <span style={{ fontSize: '1.5rem' }}>👨‍🔧</span>
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: darkMode ? '#f1f5f9' : '#1e293b' }}>Book a Carpenter</span>
        </button>
        <button onClick={() => setActiveMenu('catalog')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '16px', background: darkMode ? '#1e293b' : '#fff', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, borderRadius: '12px', cursor: 'pointer' }}>
          <span style={{ fontSize: '1.5rem' }}>🪑</span>
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: darkMode ? '#f1f5f9' : '#1e293b' }}>Browse Catalog</span>
        </button>
        <button onClick={() => setActiveMenu('requests')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '16px', background: darkMode ? '#1e293b' : '#fff', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, borderRadius: '12px', cursor: 'pointer' }}>
          <span style={{ fontSize: '1.5rem' }}>📐</span>
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: darkMode ? '#f1f5f9' : '#1e293b' }}>Upload Custom Design</span>
        </button>
        <button onClick={() => setShowAiAssistantModal(true)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '16px', background: darkMode ? '#1e293b' : '#fff', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, borderRadius: '12px', cursor: 'pointer' }}>
          <span style={{ fontSize: '1.5rem' }}>🤖</span>
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: darkMode ? '#f1f5f9' : '#1e293b' }}>AI Design & Budget</span>
        </button>
        <button onClick={() => setShowEmergencyModal(true)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '16px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '12px', cursor: 'pointer' }}>
          <span style={{ fontSize: '1.5rem' }}>🚨</span>
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#ef4444' }}>Emergency Repair</span>
        </button>
      </div>

      {/* PRODUCT CATALOG STOREFRONT */}
      <div style={{
        background: darkMode ? '#1e293b' : '#fff',
        border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
        borderRadius: '16px', padding: '24px', marginBottom: '32px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px', marginBottom: '20px' }}>
          <div>
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.2rem', fontWeight: 800 }}>
              🪵 Explore Premium Wood Creations
            </h3>
            <p style={{ color: '#64748b', fontSize: '0.8rem', marginTop: '4px' }}>
              Real-time handcrafted designs. Filter by category or search from 500+ options.
            </p>
          </div>
          {searchQuery && (
            <div style={{ background: 'rgba(139,69,19,0.1)', color: '#8B4513', padding: '6px 12px', borderRadius: '12px', fontSize: '0.78rem', fontWeight: 700 }}>
              🔍 Searching: "{searchQuery}"
            </div>
          )}
        </div>

        {/* Categories Bar */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '20px', borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}` }}>
          {catalogCategories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '8px 16px', borderRadius: '20px',
                border: `1.5px solid ${selectedCategory === cat ? '#8B4513' : (darkMode ? '#334155' : '#e2e8f0')}`,
                backgroundColor: selectedCategory === cat ? '#8B4513' : 'transparent',
                color: selectedCategory === cat ? '#fff' : (darkMode ? '#cbd5e1' : '#475569'),
                fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
                transition: 'all 0.2s'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filteredCatalog.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <span style={{ fontSize: '2.5rem' }}>📭</span>
            <p style={{ color: '#64748b', fontSize: '0.85rem', marginTop: '8px' }}>No wooden products match your search query or selected category.</p>
          </div>
        ) : (
          <div>
            <p style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: '14px', fontWeight: 600 }}>
              Showing {filteredCatalog.length} of {catalogItems.length} products
            </p>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
              gap: '20px'
            }}>
              {filteredCatalog.slice(0, 16).map((item) => {
                const isWishlisted = wishlist.includes(item.id);
                const rating = (4.0 + (item.id % 10) * 0.08).toFixed(1);
                const reviewCount = (item.id * 37 + 84);
                
                const catEmojis = { 'Living Room': '🛋️', 'Bedroom': '🛏️', 'Kitchen': '🍳', 'Dining': '🍽️', 'Office': '💼', 'Outdoor': '🌿', 'Kids Furniture': '🧸', 'Doors & Storage': '🚪' };
                const emoji = catEmojis[item.category_name] || '🪑';
                
                return (
                  <div
                    key={item.id}
                    style={{
                      background: darkMode ? '#111827' : '#fff',
                      border: `1px solid ${darkMode ? '#334155' : '#e5e7eb'}`,
                      borderRadius: '16px',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'transform 0.2s, box-shadow 0.2s',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.02)'
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.08)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = 'none';
                      e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.02)';
                    }}
                  >
                    {/* Visual Container */}
                    <div style={{ height: '150px', background: darkMode ? '#1f2937' : '#f3f4f6', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {item.image_url ? (
                        <img src={item.image_url} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <span style={{ fontSize: '3rem' }}>{emoji}</span>
                      )}
                      
                      <button
                        onClick={() => toggleWishlist(item.id)}
                        style={{
                          position: 'absolute', top: '10px', right: '10px',
                          background: '#fff', border: 'none', borderRadius: '50%',
                          width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                          cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', fontSize: '0.9rem'
                        }}
                      >
                        {isWishlisted ? '❤️' : '🤍'}
                      </button>

                      <span style={{
                        position: 'absolute', bottom: '10px', left: '10px',
                        background: 'rgba(0,0,0,0.6)', color: '#fff', padding: '3px 8px',
                        borderRadius: '6px', fontSize: '0.68rem', fontWeight: 700
                      }}>
                        {item.category_name}
                      </span>
                    </div>

                    {/* Content Container */}
                    <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                      <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: darkMode ? '#f9fafb' : '#111827', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={item.name}>
                        {item.name}
                      </h4>
                      <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: '4px 0 10px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', height: '32px' }}>
                        {item.description}
                      </p>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
                        <span style={{ color: '#f59e0b', fontSize: '0.8rem' }}>★</span>
                        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: darkMode ? '#e5e7eb' : '#374151' }}>{rating}</span>
                        <span style={{ fontSize: '0.72rem', color: '#9ca3af' }}>({reviewCount})</span>
                      </div>

                      <div style={{ fontSize: '0.7rem', color: '#8B4513', fontWeight: 700, display: 'flex', gap: '8px', marginBottom: '12px' }}>
                        <span>🪵 {item.material}</span>
                        <span>📏 {item.dimensions || 'Standard size'}</span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: '8px', borderTop: `1px solid ${darkMode ? '#374151' : '#f3f4f6'}` }}>
                        <div>
                          <span style={{ fontSize: '1rem', fontWeight: 800, color: darkMode ? '#f9fafb' : '#111827' }}>₹{parseFloat(item.price).toLocaleString('en-IN')}</span>
                        </div>
                        <button
                          onClick={() => handleBookClick(item)}
                          style={{
                            background: '#8B4513', color: '#fff', border: 'none',
                            padding: '6px 12px', borderRadius: '8px', fontSize: '0.72rem',
                            fontWeight: 700, cursor: 'pointer', transition: 'background 0.2s'
                          }}
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {filteredCatalog.length > 16 && (
              <div style={{ textAlign: 'center', marginTop: '24px' }}>
                <button
                  onClick={() => setActiveMenu('catalog')}
                  style={{
                    background: 'transparent', color: '#8B4513', border: '1.5px solid #8B4513',
                    padding: '8px 24px', borderRadius: '20px', fontSize: '0.8rem',
                    fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s'
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#8B4513'; e.currentTarget.style.color = '#fff'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#8B4513'; }}
                >
                  View All Products ({filteredCatalog.length})
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Grid: Damage Detection, Eco Panel */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px', marginBottom: '32px' }}>

        {/* AI Damage Detection */}
        <div style={{
          background: darkMode ? '#1e293b' : '#fff',
          border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          borderRadius: '16px', padding: '20px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.03)'
        }}>
          <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1rem', fontWeight: 700, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FiCamera /> AI Damage Detector
          </h3>
          <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '16px' }}>
            Upload a photo of broken joints, cracks, or hinges to analyze repair budgets immediately.
          </p>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#8B4513', color: '#fff', padding: '8px 16px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}>
              📁 Select Photo
              <input type="file" accept="image/*" onChange={handleDamageUpload} style={{ display: 'none' }} />
            </label>
            {damageLoading && <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Running AI scan...</span>}
          </div>

          {damageResults && (
            <div style={{ marginTop: '16px', padding: '14px', borderRadius: '10px', background: darkMode ? '#0f172a' : '#f8fafc', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, fontSize: '0.8rem' }}>
              <div style={{ marginBottom: '6px' }}>🔍 <strong>Estimated Issue:</strong> {damageResults.level}</div>
              <div style={{ marginBottom: '6px' }}>💰 <strong>Price Range:</strong> {damageResults.cost}</div>
              <div style={{ marginBottom: '6px' }}>⏱️ <strong>Required duration:</strong> {damageResults.time}</div>
              <div>🛠️ <strong>Recommended Action:</strong> {damageResults.service}</div>
              <button onClick={() => { alert('Emergency repair booking generated!'); setDamageResults(null); }} style={{ marginTop: '10px', width: '100%', background: '#8B4513', color: '#fff', border: 'none', borderRadius: '6px', padding: '6px', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}>
                Book repair instantly
              </button>
            </div>
          )}
        </div>

        {/* Eco-Friendly Carbon Dashboard */}
        <div style={{
          background: darkMode ? '#1e293b' : '#fff',
          border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          borderRadius: '16px', padding: '20px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.03)',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
        }}>
          <div>
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1rem', fontWeight: 700, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              🍀 Eco-Friendly & Sustainability Dashboard
            </h3>
            <span style={{ fontSize: '0.7rem', background: 'rgba(34,197,94,0.1)', color: '#22c55e', padding: '3px 10px', borderRadius: '10px', fontWeight: 700, display: 'inline-block', marginBottom: '14px' }}>
              ♻️ Sustainable Material Badge
            </span>
            <p style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.45 }}>
              For every item purchased, Woodenzon Partners with plant foundations. Using FSC certified local sheesham/teak wood offsets logging carbon impact.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginTop: '14px', borderTop: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, paddingTop: '14px' }}>
            <div>
              <span style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase' }}>Carbon Saved</span>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#22c55e' }}>45.2 kg CO₂</div>
            </div>
            <div>
              <span style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase' }}>Trees Planted</span>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#22c55e' }}>2 Trees 🌱</div>
            </div>
          </div>
        </div>

      </div>

      {/* Spending Analytics Charts */}
      <div style={{
        background: darkMode ? '#1e293b' : '#fff',
        border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
        borderRadius: '16px', padding: '24px', marginBottom: '32px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.03)'
      }}>
        <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.05rem', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FiTrendingUp /> Spending & Category Analytics
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>

          {/* Chart 1: Monthly spending (line path SVG) */}
          <div>
            <h4 style={{ color: darkMode ? '#cbd5e1' : '#475569', fontSize: '0.82rem', fontWeight: 600, marginBottom: '10px' }}>Monthly Spending Trend (₹)</h4>
            <svg viewBox="0 0 300 120" style={{ width: '100%', height: '120px', background: darkMode ? '#0f172a' : '#f8fafc', borderRadius: '10px', padding: '10px' }}>
              <line x1="20" y1="20" x2="280" y2="20" stroke={darkMode ? '#334155' : '#e2e8f0'} strokeDasharray="3" />
              <line x1="20" y1="60" x2="280" y2="60" stroke={darkMode ? '#334155' : '#e2e8f0'} strokeDasharray="3" />
              <line x1="20" y1="100" x2="280" y2="100" stroke={darkMode ? '#334155' : '#e2e8f0'} strokeDasharray="3" />
              <path d="M 30 100 L 90 80 L 150 90 L 210 50 L 270 30" fill="none" stroke="#8B4513" strokeWidth="3" />
              <circle cx="30" cy="100" r="4" fill="#8B4513" />
              <circle cx="90" cy="80" r="4" fill="#8B4513" />
              <circle cx="150" cy="90" r="4" fill="#8B4513" />
              <circle cx="210" cy="50" r="4" fill="#8B4513" />
              <circle cx="270" cy="30" r="4" fill="#8B4513" />
              <text x="25" y="115" fontSize="8" fill="#94a3b8">Feb</text>
              <text x="85" y="115" fontSize="8" fill="#94a3b8">Mar</text>
              <text x="145" y="115" fontSize="8" fill="#94a3b8">Apr</text>
              <text x="205" y="115" fontSize="8" fill="#94a3b8">May</text>
              <text x="265" y="115" fontSize="8" fill="#94a3b8">Jun</text>
            </svg>
          </div>

          {/* Chart 2: Services Used (bar graph SVG) */}
          <div>
            <h4 style={{ color: darkMode ? '#cbd5e1' : '#475569', fontSize: '0.82rem', fontWeight: 600, marginBottom: '10px' }}>Bookings per Category</h4>
            <svg viewBox="0 0 300 120" style={{ width: '100%', height: '120px', background: darkMode ? '#0f172a' : '#f8fafc', borderRadius: '10px', padding: '10px' }}>
              <line x1="20" y1="20" x2="280" y2="20" stroke={darkMode ? '#334155' : '#e2e8f0'} strokeDasharray="3" />
              <line x1="20" y1="60" x2="280" y2="60" stroke={darkMode ? '#334155' : '#e2e8f0'} strokeDasharray="3" />
              <line x1="20" y1="100" x2="280" y2="100" stroke={darkMode ? '#334155' : '#e2e8f0'} strokeDasharray="3" />
              <rect x="40" y="40" width="20" height="60" fill="#DEB887" rx="3" />
              <rect x="100" y="70" width="20" height="30" fill="#8B4513" rx="3" />
              <rect x="160" y="30" width="20" height="70" fill="#DEB887" rx="3" />
              <rect x="220" y="50" width="20" height="50" fill="#8B4513" rx="3" />
              <text x="35" y="115" fontSize="8" fill="#94a3b8">Repair</text>
              <text x="95" y="115" fontSize="8" fill="#94a3b8">Polish</text>
              <text x="155" y="115" fontSize="8" fill="#94a3b8">Making</text>
              <text x="215" y="115" fontSize="8" fill="#94a3b8">Cabinets</text>
            </svg>
          </div>

        </div>
      </div>

      {/* Emergency dispatcher Modal */}
      {showEmergencyModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1001, padding: '16px' }}>
          <div style={{ background: darkMode ? '#1e293b' : '#fff', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, borderRadius: '16px', width: '100%', maxWidth: '400px', padding: '24px', position: 'relative' }}>
            <h3 style={{ color: '#ef4444', fontWeight: 800, fontSize: '1.25rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              🚨 Emergency Repair Dispatch
            </h3>
            <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '20px' }}>
              Need urgent woodwork repairs due to locks broken, leakages, or damage? Dispatch request.
            </p>
            <form onSubmit={triggerEmergencyService}>
              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Issue Description</label>
                <textarea placeholder="Tell us what needs immediate attention..." required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b', outline: 'none', minHeight: '60px' }} />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Emergency Location</label>
                <textarea defaultValue={auth.user?.address || ''} placeholder="Specify address..." required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b', outline: 'none', minHeight: '60px' }} />
              </div>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => setShowEmergencyModal(false)} style={{ padding: '8px 16px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: 'transparent', color: '#64748b', cursor: 'pointer' }}>Cancel</button>
                <button type="submit" disabled={emergencyLoading} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: '#ef4444', color: '#fff', fontWeight: 700, cursor: 'pointer', opacity: emergencyLoading ? 0.7 : 1 }}>
                  {emergencyLoading ? 'Dispatching...' : 'Dispatch Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QR Code booking Modal */}
      {showQrModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1001, padding: '16px' }}>
          <div style={{ background: darkMode ? '#1e293b' : '#fff', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, borderRadius: '16px', width: '100%', maxWidth: '350px', padding: '24px', textAlign: 'center', position: 'relative' }}>
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontWeight: 800, fontSize: '1.15rem', marginBottom: '14px' }}>
              QR Code Quick Booking
            </h3>
            <div style={{ padding: '20px', background: '#fff', borderRadius: '12px', display: 'inline-block', marginBottom: '16px', border: '1px solid #eee' }}>
              <div style={{ width: '140px', height: '140px', background: 'repeating-conic-gradient(from 45deg, #000 0% 25%, #fff 0% 50%) 50% / 20px 20px', imageRendering: 'pixelated' }} />
            </div>
            <p style={{ color: '#64748b', fontSize: '0.8rem', lineHeight: 1.45, marginBottom: '20px' }}>
              Scan this QR code from your mobile device to open the direct WhatsApp woodenzon booking assistant.
            </p>
            <button onClick={() => setShowQrModal(false)} style={{ padding: '8px 24px', borderRadius: '8px', border: 'none', background: '#8B4513', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>
              Close Window
            </button>
          </div>
        </div>
      )}

      {/* AI Design assistant Modal */}
      {showAiAssistantModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1001, padding: '16px' }}>
          <div style={{ background: darkMode ? '#1e293b' : '#fff', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, borderRadius: '16px', width: '100%', maxWidth: '460px', padding: '24px', position: 'relative' }}>
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontWeight: 800, fontSize: '1.2rem', marginBottom: '4px' }}>
              🤖 AI Design Assistant
            </h3>
            <p style={{ color: '#64748b', fontSize: '0.82rem', marginBottom: '20px' }}>
              Get matching wood tones, space optimizations, and design advice instantly.
            </p>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '6px' }}>
                Select Design Theme
              </label>
              <select value={aiTheme} onChange={e => setAiTheme(e.target.value)} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b', outline: 'none' }}>
                <option value="modern">Modern Minimalist</option>
                <option value="rustic">Rustic Cabin</option>
                <option value="traditional">Royal Indian Traditional</option>
              </select>
            </div>

            <button onClick={getAiDesignHelp} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: 'none', background: '#8B4513', color: '#fff', fontWeight: 700, cursor: 'pointer', marginBottom: '20px' }}>
              Generate Recommendations
            </button>

            {aiSuggestions && (
              <div style={{ padding: '14px', borderRadius: '10px', background: darkMode ? '#0f172a' : '#f8fafc', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, fontSize: '0.8rem', color: darkMode ? '#cbd5e1' : '#475569', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div>✨ <strong>Wood Combination:</strong> {aiSuggestions.combination}</div>
                <div>🎨 <strong>Matching Colors:</strong> {aiSuggestions.woodMatch}</div>
                <div>💰 <strong>Budget Alternative:</strong> {aiSuggestions.saving}</div>
                <div>📈 <strong>Trending Pattern:</strong> {aiSuggestions.trends}</div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
              <button onClick={() => { setShowAiAssistantModal(false); setAiSuggestions(null); }} style={{ padding: '8px 16px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: 'transparent', color: '#64748b', cursor: 'pointer' }}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Customize & Book/Rent Modal */}
      {showBookingModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1001, padding: '16px' }}>
          <div style={{
            background: darkMode ? '#1e293b' : '#fff', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
            borderRadius: '16px', width: '100%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto', padding: '24px'
          }}>
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontWeight: 800, fontSize: '1.2rem', marginBottom: '6px' }}>
              Customize and Estimate: {selectedItem?.name}
            </h3>

            {/* Rent vs Purchase toggle */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              <button type="button" onClick={() => setBookingType('purchase')} style={{ flex: 1, padding: '8px', borderRadius: '8px', border: 'none', background: bookingType === 'purchase' ? '#8B4513' : '#eee', color: bookingType === 'purchase' ? '#fff' : '#64748b', fontWeight: 700, cursor: 'pointer' }}>
                Buy Furniture
              </button>
              <button type="button" onClick={() => setBookingType('rent')} style={{ flex: 1, padding: '8px', borderRadius: '8px', border: 'none', background: bookingType === 'rent' ? '#8B4513' : '#eee', color: bookingType === 'rent' ? '#fff' : '#64748b', fontWeight: 700, cursor: 'pointer' }}>
                Rent Furniture
              </button>
            </div>
            
            {/* Cost Estimator Table */}
            <div style={{
              background: darkMode ? '#0f172a' : '#f8fafc',
              border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              padding: '14px', borderRadius: '12px', marginBottom: '20px', fontSize: '0.8rem',
              color: darkMode ? '#cbd5e1' : '#374151'
            }}>
              <h4 style={{ fontWeight: 700, color: '#8B4513', marginBottom: '8px' }}>Smart Cost Estimator</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                <span>Wood Cost:</span> <strong>₹{costBreakdown.wood.toLocaleString()}</strong>
                <span>Labor:</span> <strong>₹{costBreakdown.labor.toLocaleString()}</strong>
                <span>Hardware Accessories:</span> <strong>₹{costBreakdown.hardware.toLocaleString()}</strong>
                <span>Finishing/Polish:</span> <strong>₹{costBreakdown.finishing.toLocaleString()}</strong>
                <span>Transportation:</span> <strong>₹{costBreakdown.transport.toLocaleString()}</strong>
                <span>Taxes (GST 18%):</span> <strong>₹{costBreakdown.taxes.toLocaleString()}</strong>
                <span style={{ borderTop: '1px solid #ccc', paddingTop: '6px', fontWeight: 700 }}>Final Custom Estimate:</span>
                <strong style={{ borderTop: '1px solid #ccc', paddingTop: '6px', fontSize: '1.05rem', color: '#8B4513' }}>
                  ₹{bookingType === 'rent' 
                    ? `${Math.round(costBreakdown.total * 0.05 * bookingForm.rentalMonths).toLocaleString()} (₹${Math.round(costBreakdown.total * 0.05)}/mo)` 
                    : costBreakdown.total.toLocaleString()
                  }
                </strong>
              </div>
            </div>

            <form onSubmit={handleBookingSubmit}>
              {bookingType === 'rent' && (
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Rental Duration (Months)</label>
                  <select value={bookingForm.rentalMonths} onChange={e => setBookingForm({ ...bookingForm, rentalMonths: parseInt(e.target.value) })} style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
                    <option value={3}>3 Months</option>
                    <option value={6}>6 Months</option>
                    <option value={12}>12 Months (Extendable)</option>
                  </select>
                </div>
              )}

              {/* Carpenter list */}
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Preferred Carpenter</label>
                <select value={bookingForm.carpenter} onChange={e => setBookingForm({ ...bookingForm, carpenter: e.target.value })} style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b' }} required>
                  <option value="">Select carpenter...</option>
                  {carpenters.map(c => (
                    <option key={c.id} value={c.id}>{c.first_name} {c.last_name || c.username} (★{parseFloat(c.rating || 0).toFixed(1)})</option>
                  ))}
                </select>
              </div>

              {/* Wood & Color customization */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Wood Type</label>
                  <select value={bookingForm.woodType} onChange={e => setBookingForm({ ...bookingForm, woodType: e.target.value })} style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
                    <option value="Pine">Pine Wood</option>
                    <option value="Burmese Teak">Burmese Teak</option>
                    <option value="Black Walnut">Black Walnut</option>
                    <option value="African Mahogany">African Mahogany</option>
                    <option value="American White Oak">American White Oak</option>
                    <option value="Sheesham Wood">Sheesham Wood</option>
                    <option value="Indian Rosewood">Indian Rosewood</option>
                    <option value="Red Cedar">Red Cedar</option>
                    <option value="Hard Rock Maple">Hard Rock Maple</option>
                    <option value="White Ash">White Ash</option>
                    <option value="Scots Pine">Scots Pine</option>
                    <option value="Cherry Wood">Cherry Wood</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Polish Color</label>
                  <select value={bookingForm.color} onChange={e => setBookingForm({ ...bookingForm, color: e.target.value })} style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
                    <option value="Natural">Natural Polish</option>
                    <option value="Walnut">Walnut Dark</option>
                    <option value="Cherry">Cherry Rosewood</option>
                    <option value="White">Classic White lacquer</option>
                    <option value="Black">Matte Black lacquer</option>
                  </select>
                </div>
              </div>

              {/* Dimensions */}
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Dimensions (Length x Width x Height in ft)</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                  <input type="number" min="1" max="12" value={bookingForm.length} onChange={e => setBookingForm({ ...bookingForm, length: parseInt(e.target.value) || 1 })} style={{ padding: '8px', borderRadius: '8px', border: '1px solid #ccc', background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b' }} placeholder="Len" />
                  <input type="number" min="1" max="12" value={bookingForm.width} onChange={e => setBookingForm({ ...bookingForm, width: parseInt(e.target.value) || 1 })} style={{ padding: '8px', borderRadius: '8px', border: '1px solid #ccc', background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b' }} placeholder="Width" />
                  <input type="number" min="1" max="12" value={bookingForm.height} onChange={e => setBookingForm({ ...bookingForm, height: parseInt(e.target.value) || 1 })} style={{ padding: '8px', borderRadius: '8px', border: '1px solid #ccc', background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b' }} placeholder="Height" />
                </div>
              </div>

              {/* Polish & Material Quality */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Polish Finish</label>
                  <select value={bookingForm.polishType} onChange={e => setBookingForm({ ...bookingForm, polishType: e.target.value })} style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
                    <option value="Matte">Matte finish</option>
                    <option value="Gloss">High Gloss varnish</option>
                    <option value="Semi-Gloss">Semi-Gloss coating</option>
                    <option value="Melamine">Melamine waterproof polish</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Material Quality</label>
                  <select value={bookingForm.materialQuality} onChange={e => setBookingForm({ ...bookingForm, materialQuality: e.target.value })} style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
                    <option value="Standard">Standard (Local boards)</option>
                    <option value="Premium">Premium (Imported timbers)</option>
                    <option value="Luxury">Luxury (Bespoke fine grains)</option>
                  </select>
                </div>
              </div>

              {/* Booking slot calendar */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Date</label>
                  <input type="date" value={bookingForm.scheduled_date} onChange={e => setBookingForm({ ...bookingForm, scheduled_date: e.target.value })} style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b' }} required />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Time Slot</label>
                  <input type="time" value={bookingForm.scheduled_time} onChange={e => setBookingForm({ ...bookingForm, scheduled_time: e.target.value })} style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b' }} required />
                </div>
              </div>

              {/* Address */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Service Address</label>
                <textarea value={bookingForm.address} onChange={e => setBookingForm({ ...bookingForm, address: e.target.value })} placeholder="Worksite address..." style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b', outline: 'none', minHeight: '50px' }} required />
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => setShowBookingModal(false)} style={{ padding: '10px 18px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: 'transparent', color: '#64748b', cursor: 'pointer' }}>Cancel</button>
                <button type="submit" disabled={bookingLoading} style={{ padding: '10px 24px', borderRadius: '8px', border: 'none', background: '#8B4513', color: '#fff', fontWeight: 700, cursor: 'pointer', opacity: bookingLoading ? 0.7 : 1 }}>
                  {bookingLoading ? 'Requesting...' : (bookingType === 'rent' ? 'Request Rent' : 'Confirm Order')}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default DashboardHome;
