import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../App';
import { authAPI, addressAPI } from '../services/api';
import { 
  FiSearch, 
  FiShoppingCart, 
  FiHeart, 
  FiUser, 
  FiMapPin, 
  FiMic, 
  FiCamera, 
  FiChevronDown, 
  FiLogOut, 
  FiShield, 
  FiZap,
  FiX,
  FiTag,
  FiCrosshair,
  FiLock,
  FiAlertCircle,
  FiHome,
  FiCheck
} from 'react-icons/fi';
import { CATEGORIES_LIST, ALL_SAMPLE_PRODUCTS } from '../data/furnitureDataset';

function Navbar({ 
  cartCount = 0, 
  wishlistCount = 0, 
  onOpenCart, 
  onOpenWishlist, 
  onOpenVisualSearch 
}) {
  const { auth, login, logout, openAuthModal } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [searchVal, setSearchVal] = useState('');
  const [deliveryPincode, setDeliveryPincode] = useState(() => {
    return localStorage.getItem('woodenzon_delivery_location') || '';
  });
  const [userSavedAddresses, setUserSavedAddresses] = useState([]);
  const [showPincodeModal, setShowPincodeModal] = useState(false);
  const [newPincode, setNewPincode] = useState('');
  const [locationError, setLocationError] = useState('');
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showSignInBox, setShowSignInBox] = useState(false);
  const [navLoginForm, setNavLoginForm] = useState({ username: '', password: '' });
  const [navLoginLoading, setNavLoginLoading] = useState(false);
  const [navLoginError, setNavLoginError] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleNavInlineLogin = async (e) => {
    e.preventDefault();
    setNavLoginError('');
    if (!navLoginForm.username.trim() || !navLoginForm.password.trim()) {
      setNavLoginError('Please enter username/email and password.');
      return;
    }
    setNavLoginLoading(true);
    try {
      const res = await authAPI.login(navLoginForm);
      login(res.data.user, res.data.access);
      setShowSignInBox(false);
      setNavLoginForm({ username: '', password: '' });
    } catch (err) {
      setNavLoginError(err.response?.data?.error || 'Invalid credentials. Try again.');
    } finally {
      setNavLoginLoading(false);
    }
  };

  // Voice Search State
  const [isListening, setIsListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');

  // Sync searchVal from URL params
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    setSearchVal(searchParams.get('search') || '');
  }, [location.search]);

  // Fetch user addresses on authentication and set default delivery address
  useEffect(() => {
    if (auth.isAuthenticated && auth.user) {
      addressAPI.getAddresses()
        .then(res => {
          if (res.data && Array.isArray(res.data) && res.data.length > 0) {
            setUserSavedAddresses(res.data);
            const defaultAddr = res.data[0];
            const loc = defaultAddr.detail ? defaultAddr.detail.split(',')[0].trim() : (defaultAddr.label || 'Saved Location');
            const currentStored = localStorage.getItem('woodenzon_delivery_location');
            if (!currentStored || currentStored === 'Hyderabad 500081') {
              setDeliveryPincode(loc);
              localStorage.setItem('woodenzon_delivery_location', loc);
            }
          } else if (auth.user.address) {
            const userCity = auth.user.address.split(',')[0].trim();
            setDeliveryPincode(userCity);
            localStorage.setItem('woodenzon_delivery_location', userCity);
          }
        })
        .catch(() => {
          if (auth.user.address) {
            const userCity = auth.user.address.split(',')[0].trim();
            setDeliveryPincode(userCity);
            localStorage.setItem('woodenzon_delivery_location', userCity);
          }
        });
    }
  }, [auth.isAuthenticated, auth.user]);

  // Hide global navbar on all dashboards (customer, carpenter, admin)
  if (location.pathname.startsWith('/dashboard')) {
    return null;
  }

  // Real Geolocation Auto-Detection
  const handleAutoDetectLocation = () => {
    setLocationError('');
    if ('geolocation' in navigator) {
      setIsDetectingLocation(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          try {
            // Free reverse geocoding lookup
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
            const data = await res.json();
            const city = data.address?.city || data.address?.town || data.address?.suburb || data.address?.state_district;
            const postcode = data.address?.postcode || '';
            if (city || postcode) {
              const loc = `${city ? city : ''} ${postcode ? postcode : ''}`.trim();
              setDeliveryPincode(loc);
              localStorage.setItem('woodenzon_delivery_location', loc);
              if (postcode) localStorage.setItem('woodenzon_pincode', postcode);
              setShowPincodeModal(false);
              setLocationError('');
            } else {
              setLocationError('Could not resolve your city name. Please enter your pincode or city manually below.');
            }
          } catch (e) {
            setLocationError('Reverse geocoding network error. Please enter your pincode manually.');
          } finally {
            setIsDetectingLocation(false);
          }
        },
        (error) => {
          setIsDetectingLocation(false);
          setLocationError('Location permission denied or unavailable. You can enter your pincode or click "Use Default Location".');
        },
        { timeout: 10000, enableHighAccuracy: true }
      );
    } else {
      setLocationError('Geolocation is not supported by your browser. Please enter your pincode manually.');
    }
  };

  // Real Web Speech API Voice Search
  const handleVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      // Fallback voice simulation
      setIsListening(true);
      setVoiceTranscript('Listening... Speak now (e.g. Solid Teak Sofa)');
      setTimeout(() => {
        setVoiceTranscript('Solid Teak Sofa');
        setSearchVal('Solid Teak Sofa');
        setTimeout(() => {
          setIsListening(false);
          navigate('/shop?search=Solid%20Teak%20Sofa');
        }, 1200);
      }, 2000);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-IN';
    recognition.interimResults = true;

    setIsListening(true);
    setVoiceTranscript('Listening... Speak furniture name...');

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setVoiceTranscript(transcript);
      setSearchVal(transcript);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
      if (searchVal.trim()) {
        navigate(`/shop?search=${encodeURIComponent(searchVal.trim())}`);
      }
    };

    recognition.start();
  };

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    setShowSuggestions(false);
    if (searchVal.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchVal.trim())}`);
    } else {
      navigate('/shop');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getInitials = () => {
    if (!auth.user) return 'U';
    const name = auth.user.first_name || auth.user.username || '';
    return name.slice(0, 2).toUpperCase();
  };

  // Search suggestions calculation
  const searchSuggestions = searchVal.trim()
    ? ALL_SAMPLE_PRODUCTS.filter(p => 
        p.title.toLowerCase().includes(searchVal.toLowerCase()) ||
        p.category.toLowerCase().includes(searchVal.toLowerCase()) ||
        p.woodType.toLowerCase().includes(searchVal.toLowerCase())
      ).slice(0, 5)
    : [];

  return (
    <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
      
      {/* 1. TOP ANIMATED DEALS & LIVE SCROLLING TICKER */}
      <div
        style={{
          background: 'linear-gradient(90deg, #2b1202 0%, #451a03 50%, #2b1202 100%)',
          color: '#fed7aa',
          padding: '6px 0',
          fontSize: '0.78rem',
          fontWeight: 700,
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <div 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '6px', 
            padding: '2px 14px', 
            whiteSpace: 'nowrap', 
            borderRight: '1.5px solid rgba(254, 215, 170, 0.3)', 
            cursor: 'pointer',
            borderRadius: '6px',
            background: deliveryPincode ? 'transparent' : 'rgba(239, 68, 68, 0.25)',
            border: deliveryPincode ? 'none' : '1px dashed #f87171'
          }} 
          onClick={() => setShowPincodeModal(true)}
          title="Click to detect or change delivery pincode"
        >
          <FiMapPin size={14} color={deliveryPincode ? "#f59e0b" : "#ef4444"} />
          {deliveryPincode ? (
            <span>Deliver to <strong>{deliveryPincode}</strong></span>
          ) : (
            <span style={{ color: '#fecaca', fontWeight: 800 }}>📍 Location Required <span style={{ textDecoration: 'underline', color: '#fed7aa', marginLeft: '4px' }}>Select</span></span>
          )}
        </div>

        {/* Marquee ticker */}
        <div style={{ flex: 1, overflow: 'hidden', whiteSpace: 'nowrap' }}>
          <div className="marquee-content" style={{ display: 'inline-flex', animation: 'marquee 28s linear infinite', gap: '40px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              🔥 <strong>Grand Wood & Iron Fest:</strong> Up to 50% Off on Burma Teak & Wrought Iron Canopy Beds!
            </span>
            <span>•</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              🎉 Use Code <strong style={{ color: '#ffffff', background: '#8B4513', padding: '1px 6px', borderRadius: '4px' }}>WOODENZON500</strong> for Flat ₹500 OFF
            </span>
            <span>•</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              🚚 Free Doorstep Delivery & Assembly by Certified Master Carpenters
            </span>
            <span>•</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              🪵 100% Solid Kiln-Dried Hardwood • 10-Year Anti-Warp Structural Warranty
            </span>
          </div>
        </div>

        <div style={{ padding: '0 20px', whiteSpace: 'nowrap', fontSize: '0.75rem', color: '#fed7aa' }}>
          Helpline: <strong>1800-WOODENZON</strong>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION & SEARCH BAR */}
      <div
        style={{
          background: '#ffffff',
          padding: '12px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
          borderBottom: '1px solid #e2e8f0'
        }}
      >
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }} title="Woodenzon: A vibrant online destination for stylish, durable, and handcrafted wooden furniture.">
          <div style={{ fontSize: '1.8rem' }}>🪵</div>
          <div>
            <span style={{ fontWeight: 900, color: '#8B4513', fontSize: '1.45rem', letterSpacing: '-0.5px' }}>Woodenzon</span>
            <span style={{ fontSize: '0.65rem', fontWeight: 900, background: '#0284c7', color: '#fff', padding: '1px 5px', borderRadius: '3px', marginLeft: '6px', verticalAlign: 'middle' }}>
              ASSURED
            </span>
          </div>
        </Link>

        {/* Global Search Bar */}
        <div style={{ flex: 1, maxWidth: '720px', position: 'relative' }}>
          <form
            onSubmit={handleSearchSubmit}
            style={{
              display: 'flex',
              alignItems: 'center',
              background: '#f8fafc',
              border: '2px solid #8B4513',
              borderRadius: '10px',
              overflow: 'hidden',
              boxShadow: '0 2px 6px rgba(139, 69, 19, 0.08)'
            }}
          >
            {/* Search icon prefix */}
            <div style={{ paddingLeft: '14px', color: '#8B4513', display: 'flex', alignItems: 'center' }}>
              <FiSearch size={18} />
            </div>

            {/* Search text input */}
            <input
              type="text"
              value={searchVal}
              onChange={(e) => {
                setSearchVal(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Search Teak Sofa, Iron Canopy Bed, Live Edge Dining, Bookshelf..."
              style={{
                flex: 1,
                padding: '10px 14px',
                border: 'none',
                background: 'transparent',
                fontSize: '0.9rem',
                outline: 'none',
                color: '#0f172a'
              }}
            />

            {/* Voice and Camera Search icons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingRight: '10px' }}>
              <button
                type="button"
                onClick={handleVoiceSearch}
                style={{
                  background: isListening ? '#fee2e2' : 'none',
                  border: 'none',
                  color: isListening ? '#ef4444' : '#8B4513',
                  cursor: 'pointer',
                  padding: '4px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center'
                }}
                title="Voice Search (Speak now)"
              >
                <FiMic size={18} />
              </button>
              <button
                type="button"
                onClick={onOpenVisualSearch}
                style={{ background: 'none', border: 'none', color: '#8B4513', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center' }}
                title="Visual Image Search (Camera)"
              >
                <FiCamera size={18} />
              </button>
            </div>

            {/* Submit Search button */}
            <button
              type="submit"
              style={{
                background: '#8B4513',
                border: 'none',
                padding: '10px 20px',
                color: '#ffffff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800
              }}
            >
              <FiSearch size={18} />
            </button>
          </form>

          {/* Instant Search Suggestions Dropdown */}
          {showSuggestions && searchSuggestions.length > 0 && (
            <div
              style={{
                position: 'absolute',
                top: '105%',
                left: 0,
                right: 0,
                background: '#ffffff',
                borderRadius: '12px',
                boxShadow: '0 12px 30px rgba(0,0,0,0.15)',
                border: '1.5px solid #e2e8f0',
                padding: '8px',
                zIndex: 99999
              }}
            >
              <div style={{ fontSize: '0.725rem', fontWeight: 800, color: '#8B4513', padding: '4px 8px', textTransform: 'uppercase' }}>
                Related Furniture Suggestions
              </div>
              {searchSuggestions.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    setSearchVal(item.title);
                    setShowSuggestions(false);
                    navigate(`/shop?search=${encodeURIComponent(item.title)}`);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 10px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'background 0.15s'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = '#fdf8f4')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <img src={item.image} alt={item.title} style={{ width: '36px', height: '36px', borderRadius: '6px', objectFit: 'cover' }} />
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0f172a' }}>{item.title}</div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{item.woodType} • {item.category}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 900, color: '#8B4513' }}>
                    ₹{item.price.toLocaleString('en-IN')}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Actions: Wishlist, Cart & Profile */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          
          {/* Wishlist Button */}
          <button
            onClick={onOpenWishlist}
            style={{
              background: 'none',
              border: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              color: '#475569',
              cursor: 'pointer',
              position: 'relative'
            }}
          >
            <FiHeart size={22} />
            <span style={{ fontSize: '0.72rem', fontWeight: 800, marginTop: '2px' }}>Wishlist</span>
            {wishlistCount > 0 && (
              <span style={{ position: 'absolute', top: '-6px', right: '-4px', background: '#ef4444', color: '#fff', fontSize: '0.65rem', fontWeight: 900, borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            style={{
              background: 'none',
              border: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              color: '#8B4513',
              cursor: 'pointer',
              position: 'relative'
            }}
          >
            <FiShoppingCart size={24} />
            <span style={{ fontSize: '0.72rem', fontWeight: 900, marginTop: '2px' }}>Cart</span>
            {cartCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-6px',
                  right: '-6px',
                  background: '#d97706',
                  color: '#ffffff',
                  fontSize: '0.7rem',
                  fontWeight: 900,
                  borderRadius: '10px',
                  padding: '1px 6px',
                  boxShadow: '0 2px 6px rgba(217,119,6,0.4)'
                }}
              >
                {cartCount}
              </span>
            )}
          </button>

          {/* User Account / Open Box Sign In & Sign Out */}
          <div style={{ position: 'relative' }}>
            {auth.isAuthenticated ? (
              <div>
                <div
                  onClick={() => setShowUserDropdown(!showUserDropdown)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    cursor: 'pointer',
                    padding: '6px 12px',
                    borderRadius: '10px',
                    background: showUserDropdown ? '#fef3c7' : '#f8fafc',
                    border: showUserDropdown ? '1.5px solid #8B4513' : '1px solid #e2e8f0',
                    transition: 'all 0.2s ease'
                  }}
                  title="Click to open account and sign out box"
                >
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #8B4513, #A0522D)',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 900,
                      fontSize: '0.8rem'
                    }}
                  >
                    {getInitials()}
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0f172a' }}>
                      {auth.user?.username}
                    </div>
                    <div style={{ fontSize: '0.68rem', color: '#8B4513', fontWeight: 700, textTransform: 'capitalize' }}>
                      {auth.role}
                    </div>
                  </div>
                  <FiChevronDown size={14} color="#8B4513" style={{ transform: showUserDropdown ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                </div>

                {/* Open Box Type of Sign Out & Account Box */}
                {showUserDropdown && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '115%',
                      right: 0,
                      width: '280px',
                      background: '#ffffff',
                      borderRadius: '16px',
                      boxShadow: '0 12px 32px rgba(0, 0, 0, 0.18)',
                      border: '1.5px solid #fed7aa',
                      padding: '16px',
                      zIndex: 99999
                    }}
                  >
                    {/* User Profile Header in Box */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingBottom: '12px', borderBottom: '1px solid #f1f5f9', marginBottom: '10px' }}>
                      <div
                        style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                          color: '#fff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 900,
                          fontSize: '1rem'
                        }}
                      >
                        {getInitials()}
                      </div>
                      <div style={{ overflow: 'hidden' }}>
                        <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                          {auth.user?.first_name ? `${auth.user.first_name} ${auth.user.last_name || ''}`.trim() : auth.user?.username}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: '#64748b', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                          {auth.user?.email || `${auth.user?.username}@woodenzon.com`}
                        </div>
                        <span style={{
                          display: 'inline-block',
                          fontSize: '0.65rem',
                          fontWeight: 800,
                          textTransform: 'uppercase',
                          background: auth.role === 'carpenter' ? '#dbeafe' : auth.role === 'admin' ? '#fee2e2' : '#dcfce7',
                          color: auth.role === 'carpenter' ? '#1d4ed8' : auth.role === 'admin' ? '#b91c1c' : '#15803d',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          marginTop: '2px'
                        }}>
                          {auth.role} Account
                        </span>
                      </div>
                    </div>

                    {/* Quick Nav Links inside Open Box */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '12px' }}>
                      <Link
                        to={auth.role === 'carpenter' ? '/dashboard/carpenter' : auth.role === 'admin' ? '/dashboard/admin' : '/dashboard/customer'}
                        onClick={() => setShowUserDropdown(false)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '8px 10px',
                          borderRadius: '8px',
                          color: '#1e293b',
                          textDecoration: 'none',
                          fontSize: '0.85rem',
                          fontWeight: 700,
                          background: '#f8fafc'
                        }}
                      >
                        📊 <span>Go to Dashboard</span>
                      </Link>

                      <Link
                        to="/shop"
                        onClick={() => setShowUserDropdown(false)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '8px 10px',
                          borderRadius: '8px',
                          color: '#1e293b',
                          textDecoration: 'none',
                          fontSize: '0.85rem',
                          fontWeight: 700
                        }}
                      >
                        🪵 <span>Explore Furniture Store</span>
                      </Link>
                    </div>

                    {/* Open Box Sign Out Button Box */}
                    <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
                      <button
                        onClick={handleLogout}
                        style={{
                          width: '100%',
                          padding: '10px 14px',
                          borderRadius: '10px',
                          border: '1.5px solid #fca5a5',
                          background: '#fff1f2',
                          color: '#e11d48',
                          fontSize: '0.85rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                          transition: 'all 0.2s ease'
                        }}
                      >
                        <FiLogOut size={16} /> <span>Sign Out / Log Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {/* 👤 Customer Account Portal Button */}
                  <button
                    type="button"
                    onClick={() => openAuthModal ? openAuthModal('login', 'customer') : navigate('/login')}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '10px',
                      border: '1.5px solid #cbd5e1',
                      background: '#ffffff',
                      color: '#0f172a',
                      fontWeight: 800,
                      fontSize: '0.825rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      boxShadow: '0 2px 5px rgba(0, 0, 0, 0.04)',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#8B4513';
                      e.currentTarget.style.background = '#fef8f4';
                      e.currentTarget.style.color = '#8B4513';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#cbd5e1';
                      e.currentTarget.style.background = '#ffffff';
                      e.currentTarget.style.color = '#0f172a';
                    }}
                    title="Customer Sign In & Registration Portal"
                  >
                    <span style={{ fontSize: '1rem' }}>👤</span>
                    <span>Customer Account</span>
                  </button>

                  {/* 🪚 Artisan Partner Portal Button */}
                  <button
                    type="button"
                    onClick={() => openAuthModal ? openAuthModal('login', 'carpenter') : navigate('/login-carpenter')}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '10px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #b45309 0%, #78350f 100%)',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '0.825rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      boxShadow: '0 3px 10px rgba(180, 83, 9, 0.25)',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '0.92';
                      e.currentTarget.style.transform = 'translateY(-1px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '1';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                    title="Artisan & Carpenter Partner Workshop Portal"
                  >
                    <span style={{ fontSize: '1rem' }}>🪚</span>
                    <span>Artisan Partner</span>
                  </button>
                </div>

                {/* Open Box Type of Sign In Popover Box */}
                {showSignInBox && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '115%',
                      right: 0,
                      width: '320px',
                      background: '#ffffff',
                      borderRadius: '16px',
                      boxShadow: '0 12px 32px rgba(0, 0, 0, 0.18)',
                      border: '1.5px solid #fed7aa',
                      padding: '20px',
                      zIndex: 99999
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontSize: '1.2rem' }}>🪵</span>
                        <h4 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 900, color: '#8B4513' }}>
                          Sign In to Woodenzon
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowSignInBox(false)}
                        style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '2px' }}
                      >
                        <FiX size={18} />
                      </button>
                    </div>

                    {navLoginError && (
                      <div style={{ background: '#fee2e2', border: '1px solid #fca5a5', color: '#b91c1c', padding: '8px 10px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 600, marginBottom: '10px' }}>
                        ⚠️ {navLoginError}
                      </div>
                    )}

                    {/* Open Box Sign In Form */}
                    <form onSubmit={handleNavInlineLogin} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <div>
                        <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569' }}>Username or Email</label>
                        <input
                          type="text"
                          placeholder="e.g. customer or user@email.com"
                          value={navLoginForm.username}
                          onChange={(e) => {
                            setNavLoginForm({ ...navLoginForm, username: e.target.value });
                            if (navLoginError) setNavLoginError('');
                          }}
                          required
                          style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', marginTop: '3px', outline: 'none' }}
                        />
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569' }}>Password</label>
                          <Link
                            to="/forgot-password"
                            onClick={() => setShowSignInBox(false)}
                            style={{ fontSize: '0.72rem', color: '#8B4513', textDecoration: 'none', fontWeight: 600 }}
                          >
                            Forgot?
                          </Link>
                        </div>
                        <input
                          type="password"
                          placeholder="Enter your password"
                          value={navLoginForm.password}
                          onChange={(e) => {
                            setNavLoginForm({ ...navLoginForm, password: e.target.value });
                            if (navLoginError) setNavLoginError('');
                          }}
                          required
                          style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', marginTop: '3px', outline: 'none' }}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={navLoginLoading}
                        style={{
                          width: '100%',
                          padding: '10px',
                          borderRadius: '8px',
                          border: 'none',
                          background: navLoginLoading ? '#94a3b8' : 'linear-gradient(135deg, #8B4513, #D2691E)',
                          color: '#ffffff',
                          fontWeight: 800,
                          fontSize: '0.88rem',
                          cursor: navLoginLoading ? 'not-allowed' : 'pointer',
                          marginTop: '4px'
                        }}
                      >
                        {navLoginLoading ? 'Signing In...' : 'Sign In'}
                      </button>
                    </form>

                    <div style={{ textAlign: 'center', margin: '12px 0 8px', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
                      <Link
                        to="/signup"
                        onClick={() => setShowSignInBox(false)}
                        style={{
                          display: 'block',
                          padding: '8px',
                          borderRadius: '8px',
                          background: '#fffbeb',
                          border: '1px dashed #fed7aa',
                          color: '#92400e',
                          fontWeight: 700,
                          fontSize: '0.78rem',
                          textDecoration: 'none'
                        }}
                      >
                        ✨ New to Woodenzon? Sign Up with OTP
                      </Link>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', fontSize: '0.72rem', color: '#64748b', marginTop: '6px' }}>
                      <Link to="/login-carpenter" onClick={() => setShowSignInBox(false)} style={{ color: '#0284c7', textDecoration: 'none', fontWeight: 600 }}>
                        👨‍🔧 Artisan Login
                      </Link>
                      <span>•</span>
                      <Link to="/login" onClick={() => setShowSignInBox(false)} style={{ color: '#64748b', textDecoration: 'none' }}>
                        Full Login Page
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. CATEGORY NAVIGATION STRIP */}
      <nav
        style={{
          background: '#fafafa',
          borderBottom: '1px solid #e2e8f0',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          overflowX: 'auto',
          whiteSpace: 'nowrap'
        }}
      >
        <Link
          to="/shop"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '10px 14px',
            fontSize: '0.85rem',
            fontWeight: 900,
            color: '#8B4513',
            textDecoration: 'none',
            borderRight: '1px solid #e2e8f0'
          }}
        >
          <span>☰</span> All Furniture Store
        </Link>

        {[
          { label: '🔥 Mega Deals 50% Off', path: '/shop?discount=40' },
          { label: '⛓️ Wrought Iron & Wood', path: '/shop?category=Iron%20%26%20Wood%20Work' },
          { label: '🛋️ Living Room', path: '/shop?category=Living%20Room' },
          { label: '🛏️ Bedroom & Beds', path: '/shop?category=Bedroom' },
          { label: '🍽️ Dining & Kitchen', path: '/shop?category=Dining' },
          { label: '💼 Office & Study', path: '/shop?category=Office' },
          { label: '🚪 Storage & Mandir', path: '/shop?category=Doors%20%26%20Storage' },
          { label: '🌿 Outdoor Teak & Cast Iron', path: '/shop?category=Outdoor' },
          { label: '🧸 Kids Furniture', path: '/shop?category=Kids%20Furniture' }
        ].map((item) => (
          <Link
            key={item.label}
            to={item.path}
            style={{
              padding: '10px 14px',
              fontSize: '0.825rem',
              fontWeight: 700,
              color: '#475569',
              textDecoration: 'none',
              transition: 'color 0.2s ease'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#8B4513')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#475569')}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Voice Search Listening Pulse Modal */}
      {isListening && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.7)',
            backdropFilter: 'blur(4px)',
            zIndex: 9999999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: '24px',
              padding: '36px',
              textAlign: 'center',
              maxWidth: '420px',
              width: '90%',
              boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
            }}
          >
            <div
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                background: '#fee2e2',
                color: '#ef4444',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
                animation: 'pulse 1.5s infinite'
              }}
            >
              <FiMic size={32} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0f172a', margin: '0 0 8px' }}>
              Listening to Voice...
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#8B4513', fontWeight: 700, minHeight: '30px' }}>
              "{voiceTranscript}"
            </p>
            <button
              onClick={() => setIsListening(false)}
              style={{
                marginTop: '16px',
                padding: '8px 18px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                background: '#f8fafc',
                color: '#475569',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Pincode & Auto-Detect Location Modal */}
      {showPincodeModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(4px)',
            zIndex: 999999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setShowPincodeModal(false)}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              padding: '26px',
              width: '100%',
              maxWidth: '440px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 900, margin: 0, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                📍 Select Delivery Location
              </h3>
              <button
                onClick={() => setShowPincodeModal(false)}
                style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '18px', padding: '4px' }}
              >
                ✕
              </button>
            </div>
            <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '0 0 16px', lineHeight: 1.4 }}>
              Select or detect your delivery location to see accurate shipping times and artisan availability.
            </p>

            {locationError && (
              <div style={{ background: '#fee2e2', border: '1px solid #fca5a5', color: '#b91c1c', padding: '10px 12px', borderRadius: '10px', fontSize: '0.8rem', marginBottom: '14px', fontWeight: 600 }}>
                ⚠️ {locationError}
              </div>
            )}

            {/* GPS Auto-detect Button */}
            <button
              onClick={handleAutoDetectLocation}
              disabled={isDetectingLocation}
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '12px',
                border: 'none',
                background: '#0284c7',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: '0.875rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                marginBottom: '14px',
                boxShadow: '0 2px 8px rgba(2, 132, 199, 0.25)'
              }}
            >
              <FiCrosshair size={18} />
              {isDetectingLocation ? 'Detecting GPS Location...' : '📍 Auto-Detect My Location (GPS)'}
            </button>

            {/* If user has saved addresses in their account */}
            {auth.isAuthenticated && userSavedAddresses.length > 0 && (
              <div style={{ marginBottom: '16px', background: '#f8fafc', padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#475569', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FiHome size={14} color="#8B4513" /> Your Saved Account Addresses:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {userSavedAddresses.map(addr => {
                    const addrText = addr.detail ? addr.detail.split(',')[0].trim() : addr.label;
                    const isSelected = deliveryPincode === addrText;
                    return (
                      <button
                        key={addr.id}
                        onClick={() => {
                          setDeliveryPincode(addrText);
                          localStorage.setItem('woodenzon_delivery_location', addrText);
                          setShowPincodeModal(false);
                          setLocationError('');
                        }}
                        style={{
                          textAlign: 'left',
                          padding: '8px 10px',
                          borderRadius: '8px',
                          border: isSelected ? '1.5px solid #8B4513' : '1px solid #cbd5e1',
                          background: isSelected ? '#fdf8f4' : '#fff',
                          color: '#0f172a',
                          fontSize: '0.8rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between'
                        }}
                      >
                        <div>
                          <strong>{addr.label}:</strong> {addr.detail || 'Default Saved Location'}
                        </div>
                        {isSelected && <FiCheck color="#8B4513" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div style={{ textAlign: 'center', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '12px', fontWeight: 700 }}>
              — OR ENTER PINCODE MANUALLY —
            </div>

            <input
              type="text"
              placeholder="Enter 6-digit Pincode or City (e.g. 560001, Bangalore)"
              value={newPincode}
              onChange={(e) => {
                setNewPincode(e.target.value);
                if (locationError) setLocationError('');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  if (newPincode.trim()) {
                    setDeliveryPincode(newPincode.trim());
                    localStorage.setItem('woodenzon_delivery_location', newPincode.trim());
                    localStorage.setItem('woodenzon_pincode', newPincode.trim());
                    setShowPincodeModal(false);
                    setLocationError('');
                  }
                }
              }}
              style={{
                width: '100%',
                padding: '11px 14px',
                borderRadius: '10px',
                border: locationError ? '1.5px solid #ef4444' : '1.5px solid #cbd5e1',
                fontSize: '0.88rem',
                marginBottom: '14px',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                onClick={() => {
                  if (newPincode.trim()) {
                    setDeliveryPincode(newPincode.trim());
                    localStorage.setItem('woodenzon_delivery_location', newPincode.trim());
                    localStorage.setItem('woodenzon_pincode', newPincode.trim());
                    setShowPincodeModal(false);
                    setLocationError('');
                  } else {
                    setLocationError('Location required: Please enter your pincode or city name.');
                  }
                }}
                style={{
                  flex: 1,
                  minWidth: '120px',
                  padding: '11px',
                  borderRadius: '10px',
                  border: 'none',
                  background: '#8B4513',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: '0.86rem',
                  cursor: 'pointer'
                }}
              >
                Set Location
              </button>

              {auth.isAuthenticated && (
                <button
                  onClick={() => {
                    const defaultLoc = userSavedAddresses.length > 0 
                      ? (userSavedAddresses[0].detail ? userSavedAddresses[0].detail.split(',')[0].trim() : userSavedAddresses[0].label) 
                      : (auth.user?.address ? auth.user.address.split(',')[0].trim() : 'Hyderabad 500081');
                    setDeliveryPincode(defaultLoc);
                    localStorage.setItem('woodenzon_delivery_location', defaultLoc);
                    setShowPincodeModal(false);
                    setLocationError('');
                  }}
                  style={{
                    padding: '11px 12px',
                    borderRadius: '10px',
                    border: '1px solid #fed7aa',
                    background: '#fffbeb',
                    color: '#b45309',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    cursor: 'pointer'
                  }}
                  title="Use Default Address"
                >
                  Use Default ({userSavedAddresses[0]?.label || 'Account Address'})
                </button>
              )}

              <button
                onClick={() => {
                  setShowPincodeModal(false);
                  setLocationError('');
                }}
                style={{
                  padding: '11px 14px',
                  borderRadius: '10px',
                  border: '1px solid #cbd5e1',
                  background: '#f8fafc',
                  color: '#64748b',
                  fontWeight: 700,
                  fontSize: '0.86rem',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Marquee & Pulse Keyframes */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes pulse {
          0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
          70% { transform: scale(1.05); box-shadow: 0 0 0 15px rgba(239, 68, 68, 0); }
          100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
        }
      `}</style>
    </header>
  );
}

export default Navbar;
