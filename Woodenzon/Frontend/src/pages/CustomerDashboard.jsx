import React, { useState, useEffect, useContext, lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import {
  FiHome, FiBookOpen, FiUser, FiMapPin, FiCreditCard,
  FiShoppingBag, FiTruck, FiHeart, FiClock, FiAward,
  FiBell, FiShield, FiLock, FiHelpCircle, FiLogOut, FiTrash2,
  FiMenu, FiX, FiChevronRight, FiSun, FiMoon, FiShoppingCart, FiArrowLeft
} from 'react-icons/fi';
import { cartAPI } from '../services/api';
import CheckoutModal from './customer/CheckoutModal';
import NotificationCenter from '../components/enhancements/NotificationCenter';

// Lazy load modular account tabs
const PersonalizedMarketplaceHome = lazy(() => import('./customer/PersonalizedMarketplaceHome'));
const MarketplaceCatalogTab = lazy(() => import('./customer/MarketplaceCatalogTab'));
const ProfileTab = lazy(() => import('./customer/ProfileTab'));
const AddressesTab = lazy(() => import('./customer/AddressesTab'));
const PaymentsTab = lazy(() => import('./customer/PaymentsTab'));
const OrdersTab = lazy(() => import('./customer/OrdersTab'));
const OrderTrackingTab = lazy(() => import('./customer/OrderTrackingTab'));
const WishlistTab = lazy(() => import('./customer/WishlistTab'));
const BrowsingHistoryTab = lazy(() => import('./customer/BrowsingHistoryTab'));
const SubscriptionsTab = lazy(() => import('./customer/SubscriptionsTab'));
const NotificationsTab = lazy(() => import('./customer/NotificationsTab'));
const SecurityTab = lazy(() => import('./customer/SecurityTab'));
const PrivacyTab = lazy(() => import('./customer/PrivacyTab'));
const HelpSupportTab = lazy(() => import('./customer/HelpSupportTab'));
const CartPage = lazy(() => import('./customer/CartPage'));

const menuGroups = [
  {
    group: 'MARKETPLACE',
    items: [
      { id: 'home', label: 'Marketplace Hub', icon: FiHome },
      { id: 'marketplace', label: 'Wooden Marketplace', icon: FiBookOpen },
      { id: 'cart', label: 'Shopping Cart', icon: FiShoppingBag },
      { id: 'wishlist', label: 'My Wishlist', icon: FiHeart },
      { id: 'history', label: 'Browsing History', icon: FiClock },
    ]
  },
  {
    group: 'MY ORDERS & DELIVERIES',
    items: [
      { id: 'orders', label: 'My Orders', icon: FiShoppingBag },
      { id: 'tracking', label: 'Track Order', icon: FiTruck },
      { id: 'addresses', label: 'My Addresses', icon: FiMapPin },
      { id: 'payments', label: 'Payment Methods', icon: FiCreditCard },
    ]
  },
  {
    group: 'ACCOUNT & PREFERENCES',
    items: [
      { id: 'profile', label: 'Profile & Info', icon: FiUser },
      { id: 'subscriptions', label: 'Artisan Membership', icon: FiAward },
      { id: 'notifications', label: 'Notifications', icon: FiBell },
      { id: 'security', label: 'Login & Security', icon: FiShield },
      { id: 'privacy', label: 'Privacy & Data', icon: FiLock },
      { id: 'help', label: 'Help & Support', icon: FiHelpCircle },
    ]
  }
];

function LoadingSpinner() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '400px' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          width: '48px', height: '48px', border: '4px solid #f1f5f9',
          borderTop: '4px solid #8B4513', borderRadius: '50%',
          animation: 'spin 0.8s linear infinite', margin: '0 auto 16px'
        }} />
        <p style={{ color: '#64748b', fontWeight: 600 }}>Loading woodcraft dashboard...</p>
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  );
}

export default function CustomerDashboard() {
  const navigate = useNavigate();
  const { auth, logout } = useContext(AuthContext);
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeMenu, setActiveMenu] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [selectedTrackingId, setSelectedTrackingId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Global Cart State
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('woodenzon_guest_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Global Wishlist State
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('woodenzon_guest_wishlist');
      return saved ? JSON.parse(saved) : [101, 103, 107];
    } catch {
      return [101, 103, 107];
    }
  });

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('darkMode');
    setDarkMode(savedTheme === 'true');
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('woodenzon_guest_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('woodenzon_guest_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Cart operations
  const handleAddToCart = (product, quantity = 1) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex((item) => item.id === product.id);
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx].quantity = (updated[existingIdx].quantity || 1) + quantity;
        return updated;
      } else {
        return [...prev, { ...product, quantity }];
      }
    });
  };

  const handleBuyNow = (product, quantity = 1) => {
    handleAddToCart(product, quantity);
    setIsCheckoutOpen(true);
  };

  const handleUpdateQuantity = (productId, newQty) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveCartItem = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleToggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);
  const initials = `${auth?.user?.first_name?.[0] || auth?.user?.username?.[0] || 'C'}${auth?.user?.last_name?.[0] || 'U'}`.toUpperCase();

  const textMuted = darkMode ? '#94a3b8' : '#64748b';
  const textMain = darkMode ? '#f1f5f9' : '#1e293b';
  const cardBg = darkMode ? '#1e293b' : '#ffffff';
  const borderCol = darkMode ? '#334155' : '#e2e8f0';

  const renderActivePage = () => {
    switch (activeMenu) {
      case 'home':
        return (
          <PersonalizedMarketplaceHome
            darkMode={darkMode}
            setActiveMenu={setActiveMenu}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onSelectCategory={(catId) => {
              setSelectedCategory(catId);
              setActiveMenu('marketplace');
            }}
          />
        );
      case 'marketplace':
        return (
          <MarketplaceCatalogTab
            darkMode={darkMode}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            initialCategory={selectedCategory}
          />
        );
      case 'profile':
        return <ProfileTab darkMode={darkMode} setActiveMenu={setActiveMenu} />;
      case 'addresses':
        return <AddressesTab darkMode={darkMode} />;
      case 'payments':
        return <PaymentsTab darkMode={darkMode} />;
      case 'orders':
        return (
          <OrdersTab
            darkMode={darkMode}
            setActiveMenu={setActiveMenu}
            onSelectTrackOrder={(orderId) => {
              setSelectedTrackingId(orderId);
              setActiveMenu('tracking');
            }}
          />
        );
      case 'tracking':
        return <OrderTrackingTab darkMode={darkMode} initialTrackingId={selectedTrackingId} />;
      case 'wishlist':
        return (
          <WishlistTab
            darkMode={darkMode}
            setActiveMenu={setActiveMenu}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
          />
        );
      case 'history':
        return (
          <BrowsingHistoryTab
            darkMode={darkMode}
            setActiveMenu={setActiveMenu}
            onAddToCart={handleAddToCart}
            onSelectProduct={(p) => {
              setActiveMenu('marketplace');
            }}
          />
        );
      case 'subscriptions':
        return <SubscriptionsTab darkMode={darkMode} />;
      case 'notifications':
        return <NotificationsTab darkMode={darkMode} />;
      case 'security':
        return <SecurityTab darkMode={darkMode} />;
      case 'privacy':
        return <PrivacyTab darkMode={darkMode} />;
      case 'help':
        return <HelpSupportTab darkMode={darkMode} />;
      case 'cart':
        return (
          <CartPage
            darkMode={darkMode}
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveCartItem}
            onClearCart={handleClearCart}
            onProceedToCheckout={() => setIsCheckoutOpen(true)}
            setActiveMenu={setActiveMenu}
          />
        );
      default:
        return (
          <PersonalizedMarketplaceHome
            darkMode={darkMode}
            setActiveMenu={setActiveMenu}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
          />
        );
    }
  };

  return (
    <div style={{
      display: 'flex', height: '100vh', overflow: 'hidden',
      background: darkMode ? '#0f172a' : '#f8fafc',
      fontFamily: "'Inter', 'Segoe UI', sans-serif"
    }}>
      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 998 }}
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Layout */}
      <aside style={{
        width: sidebarCollapsed ? '75px' : '260px',
        background: darkMode ? '#1e293b' : '#ffffff',
        borderRight: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
        display: 'flex', flexDirection: 'column',
        transition: 'width 0.25s ease',
        zIndex: 999, flexShrink: 0, overflow: 'hidden',
        boxShadow: '4px 0 20px rgba(0,0,0,0.05)'
      }}>
        {/* Sidebar Header */}
        <div style={{
          padding: sidebarCollapsed ? '16px 14px' : '18px 20px',
          borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          minHeight: '68px'
        }}>
          {!sidebarCollapsed && (
            <div
              style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
              onClick={() => navigate('/')}
              title="Click to visit Woodenzon Landing Page"
            >
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.2rem', boxShadow: '0 2px 8px rgba(139,69,19,0.3)'
              }}>
                🪵
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontWeight: 900, color: darkMode ? '#f1f5f9' : '#8B4513', fontSize: '1.22rem', letterSpacing: '-0.3px', lineHeight: 1 }}>
                  Woodenzon
                </span>
                <span style={{ fontSize: '0.62rem', color: textMuted, fontWeight: 600, marginTop: '2px' }}>
                  Handcrafted Furniture
                </span>
              </div>
            </div>
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            style={{
              background: darkMode ? '#334155' : '#f8fafc', border: 'none', borderRadius: '8px',
              padding: '7px', cursor: 'pointer', color: darkMode ? '#94a3b8' : '#64748b',
              display: 'flex', alignItems: 'center', transition: 'all 0.2s',
              ...(sidebarCollapsed && { margin: '0 auto' })
            }}
          >
            {sidebarCollapsed ? <FiMenu size={18} /> : <FiX size={18} />}
          </button>
        </div>

        {/* User Profile Badge */}
        {!sidebarCollapsed && (
          <div
            onClick={() => setActiveMenu('profile')}
            style={{
              padding: '16px 20px', borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`,
              cursor: 'pointer', background: activeMenu === 'profile' ? 'rgba(139,69,19,0.06)' : 'transparent',
              transition: 'background 0.2s'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '42px', height: '42px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontWeight: 800, fontSize: '0.95rem', flexShrink: 0,
                boxShadow: '0 2px 8px rgba(139,69,19,0.2)'
              }}>
                {initials}
              </div>
              <div style={{ overflow: 'hidden' }}>
                <p style={{ margin: 0, fontWeight: 700, color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '0.88rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {auth?.user ? `${auth.user.first_name || ''} ${auth.user.last_name || ''}`.trim() || auth.user.username : 'Customer Account'}
                </p>
                <span style={{ color: '#d97706', fontSize: '0.72rem', fontWeight: 700 }}>
                  👑 Artisan VIP Member
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Grouped Sidebar Navigation Links */}
        <nav style={{ flex: 1, overflowY: 'auto', padding: '12px 10px', scrollbarWidth: 'thin' }}>
          {menuGroups.map((grp, gIdx) => (
            <div key={gIdx} style={{ marginBottom: '14px' }}>
              {!sidebarCollapsed && (
                <div style={{
                  fontSize: '0.68rem', fontWeight: 800, color: textMuted,
                  letterSpacing: '0.8px', padding: '6px 12px 4px 12px', textTransform: 'uppercase'
                }}>
                  {grp.group}
                </div>
              )}
              {grp.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeMenu === item.id;
                const isCart = item.id === 'cart';
                const isWishlist = item.id === 'wishlist';

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveMenu(item.id);
                      setMobileOpen(false);
                    }}
                    style={{
                      width: '100%', padding: sidebarCollapsed ? '10px' : '9px 12px',
                      display: 'flex', alignItems: 'center', gap: '10px',
                      background: isActive ? 'linear-gradient(135deg, #8B4513, #A0522D)' : 'transparent',
                      color: isActive ? '#fff' : (darkMode ? '#94a3b8' : '#475569'),
                      border: 'none', borderRadius: '10px', cursor: 'pointer',
                      fontWeight: isActive ? 700 : 500, fontSize: '0.85rem',
                      textAlign: 'left', marginBottom: '2px', transition: 'all 0.15s',
                      justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
                      position: 'relative'
                    }}
                    onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = darkMode ? '#334155' : '#f8fafc'; }}
                    onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
                    title={sidebarCollapsed ? item.label : ''}
                  >
                    <Icon size={17} style={{ flexShrink: 0 }} />
                    {!sidebarCollapsed && <span style={{ flex: 1 }}>{item.label}</span>}

                    {!sidebarCollapsed && isActive && <FiChevronRight size={14} style={{ opacity: 0.8 }} />}

                    {isCart && totalCartCount > 0 && (
                      <span style={{
                        background: '#ef4444', color: '#fff', borderRadius: '10px',
                        padding: '1px 6px', fontSize: '0.65rem', fontWeight: 800,
                        marginLeft: sidebarCollapsed ? 0 : 'auto'
                      }}>
                        {totalCartCount}
                      </span>
                    )}

                    {isWishlist && wishlist.length > 0 && (
                      <span style={{
                        background: 'rgba(239,68,68,0.15)', color: '#ef4444', borderRadius: '10px',
                        padding: '1px 6px', fontSize: '0.65rem', fontWeight: 800,
                        marginLeft: sidebarCollapsed ? 0 : 'auto'
                      }}>
                        {wishlist.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Sidebar Footer / Logout */}
        <div style={{ padding: '12px 10px', borderTop: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}` }}>
          <button
            onClick={() => {
              if (window.confirm('Are you sure you want to securely logout from your Woodenzon account?')) {
                logout();
              }
            }}
            style={{
              width: '100%', padding: sidebarCollapsed ? '10px' : '9px 12px',
              display: 'flex', alignItems: 'center', gap: '10px',
              background: 'transparent', color: '#ef4444',
              border: '1px solid rgba(239,68,68,0.2)', borderRadius: '10px', cursor: 'pointer',
              fontWeight: 600, fontSize: '0.85rem', justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
              transition: 'all 0.2s'
            }}
            title={sidebarCollapsed ? 'Logout' : ''}
          >
            <FiLogOut size={16} />
            {!sidebarCollapsed && 'Logout'}
          </button>
        </div>
      </aside>

      {/* Main Right Content Layout */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Top Navigation Bar */}
        <header style={{
          background: darkMode ? '#1e293b' : '#ffffff',
          borderBottom: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          padding: '0 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: '68px', flexShrink: 0, boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
        }}>
          {/* Left: Store Landing Link & Catalog Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={() => navigate('/')}
              style={{
                background: darkMode ? '#334155' : '#f8fafc',
                color: darkMode ? '#f1f5f9' : '#8B4513',
                border: `1px solid ${borderCol}`,
                padding: '7px 14px', borderRadius: '10px',
                fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '6px',
                transition: 'all 0.15s'
              }}
              title="Return to Woodenzon Home Landing Page"
            >
              🪵 Woodenzon Store
            </button>

            <button
              onClick={() => setActiveMenu('marketplace')}
              style={{
                background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                color: '#fff', border: 'none', padding: '7px 16px', borderRadius: '10px',
                fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '6px',
                boxShadow: '0 2px 8px rgba(139,69,19,0.2)'
              }}
            >
              🛒 Browse Catalog
            </button>
          </div>

          {/* Right: Cart, Notifications, Theme, User Avatar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Cart Button */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setActiveMenu('cart')}
                style={{
                  background: activeMenu === 'cart' ? '#8B4513' : (darkMode ? '#334155' : '#f1f5f9'),
                  border: 'none', borderRadius: '10px', padding: '8px 12px', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '6px',
                  color: activeMenu === 'cart' ? '#fff' : textMain,
                  fontSize: '0.82rem', fontWeight: 700
                }}
              >
                <FiShoppingCart size={16} />
                <span>Cart ({totalCartCount})</span>
              </button>
            </div>

            {/* Dark Mode switcher */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              style={{
                background: darkMode ? '#334155' : '#f1f5f9', border: 'none', borderRadius: '10px',
                padding: '8px', cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center'
              }}
              title="Toggle Theme"
            >
              {darkMode ? <FiSun color="#f59e0b" /> : <FiMoon color="#64748b" />}
            </button>

            {/* Notifications Dropdown Toggle */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowNotif(!showNotif)}
                style={{
                  background: darkMode ? '#334155' : '#f1f5f9', border: 'none', borderRadius: '10px',
                  padding: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', position: 'relative'
                }}
              >
                <FiBell size={16} color={darkMode ? '#94a3b8' : '#64748b'} />
                <span style={{ position: 'absolute', top: '4px', right: '4px', width: '7px', height: '7px', background: '#ef4444', borderRadius: '50%' }} />
              </button>
              {showNotif && <NotificationCenter onClose={() => setShowNotif(false)} />}
            </div>

            {/* User Avatar */}
            <div
              onClick={() => setActiveMenu('profile')}
              style={{
                width: '36px', height: '36px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontWeight: 800, fontSize: '0.85rem', cursor: 'pointer',
                boxShadow: '0 2px 6px rgba(139,69,19,0.2)'
              }}
              title="Profile Settings"
            >
              {initials}
            </div>
          </div>
        </header>

        {/* Dynamic Tab Body */}
        <main style={{
          flex: 1, overflowY: 'auto',
          background: darkMode ? '#0f172a' : '#f8fafc'
        }}>
          <Suspense fallback={<LoadingSpinner />}>
            {renderActivePage()}
          </Suspense>
        </main>
      </div>

      {/* Global Multi-Step Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onClearCart={handleClearCart}
        setActiveMenu={setActiveMenu}
        onSelectTrackOrder={(orderId) => {
          setSelectedTrackingId(orderId);
          setActiveMenu('tracking');
        }}
        darkMode={darkMode}
      />
    </div>
  );
}
