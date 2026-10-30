import React, { useState, useEffect, useContext, lazy, Suspense } from 'react';
import { AuthContext } from '../App';
import { getArtisanStore } from '../data/artisanPortalData';
import {
  FiHome, FiPackage, FiPlusSquare, FiClock, FiCalendar, FiUsers,
  FiDollarSign, FiTrendingUp, FiBox, FiMessageSquare, FiBell,
  FiStar, FiSettings, FiHelpCircle, FiLogOut, FiMenu, FiX,
  FiShoppingBag, FiChevronRight, FiEye, FiTool, FiShield,
  FiAlertCircle, FiAward, FiFileText, FiLayers
} from 'react-icons/fi';

// Lazy load all artisan modules
const DashboardHome = lazy(() => import('./carpenter/DashboardHome'));
const ArtisanStorefrontPreview = lazy(() => import('./carpenter/ArtisanStorefrontPreview'));
const Products = lazy(() => import('./carpenter/Products'));
const AddProduct = lazy(() => import('./carpenter/AddProduct'));
const CustomerOrders = lazy(() => import('./carpenter/CustomerOrders'));
const CustomOrders = lazy(() => import('./carpenter/CustomOrders'));
const QuotationBuilder = lazy(() => import('./carpenter/QuotationBuilder'));
const ServicesManagement = lazy(() => import('./carpenter/ServicesManagement'));
const ServicePipeline = lazy(() => import('./carpenter/ServicePipeline'));
const WorkshopProduction = lazy(() => import('./carpenter/WorkshopProduction'));
const Inventory = lazy(() => import('./carpenter/Inventory'));
const Customers = lazy(() => import('./carpenter/Customers'));
const Messages = lazy(() => import('./carpenter/Messages'));
const RevenueAnalytics = lazy(() => import('./carpenter/RevenueAnalytics'));
const Payments = lazy(() => import('./carpenter/Payments'));
const ReviewsFeedback = lazy(() => import('./carpenter/ReviewsFeedback'));
const ComplaintsDisputes = lazy(() => import('./carpenter/ComplaintsDisputes'));
const ReturnsWarranty = lazy(() => import('./carpenter/ReturnsWarranty'));
const GuildVerification = lazy(() => import('./carpenter/GuildVerification'));
const Notifications = lazy(() => import('./carpenter/Notifications'));
const Settings = lazy(() => import('./carpenter/Settings'));

const menuGroups = [
  {
    title: 'Core Workshop Hub',
    items: [
      { id: 'dashboard', label: 'Master Overview', icon: FiHome },
      { id: 'storefront-preview', label: 'Public Storefront', icon: FiEye, badge: 'Live' }
    ]
  },
  {
    title: 'Orders & Commissions',
    items: [
      { id: 'orders', label: 'Customer Orders', icon: FiShoppingBag },
      { id: 'custom-orders', label: 'Custom Commissions', icon: FiLayers },
      { id: 'quotations', label: 'Quotation & CAD', icon: FiFileText }
    ]
  },
  {
    title: 'Catalog & Services',
    items: [
      { id: 'products', label: 'My Products', icon: FiPackage },
      { id: 'add-product', label: 'Add Product', icon: FiPlusSquare },
      { id: 'services', label: 'Services Menu', icon: FiTool },
      { id: 'service-pipeline', label: 'Job Pipeline', icon: FiCalendar }
    ]
  },
  {
    title: 'Workshop Operations',
    items: [
      { id: 'workshop-production', label: '17-Stage Tracking', icon: FiClock },
      { id: 'inventory', label: 'Timber & Supplies', icon: FiBox }
    ]
  },
  {
    title: 'Clients & Network',
    items: [
      { id: 'customers', label: 'Client CRM 360°', icon: FiUsers },
      { id: 'messages', label: 'Messages & Markup', icon: FiMessageSquare, badge: '2' }
    ]
  },
  {
    title: 'Financials & Trust',
    items: [
      { id: 'earnings', label: 'Sales & Earnings', icon: FiTrendingUp },
      { id: 'payouts', label: 'Bank & UPI Payouts', icon: FiDollarSign },
      { id: 'reviews', label: 'Reviews & Feedback', icon: FiStar },
      { id: 'complaints', label: 'Dispute Resolution', icon: FiAlertCircle },
      { id: 'returns-warranty', label: '10-Yr Warranty Hub', icon: FiShield },
      { id: 'guild-verification', label: 'Guild & KYC Rank', icon: FiAward, badge: '👑 Master' }
    ]
  },
  {
    title: 'Preferences',
    items: [
      { id: 'notifications', label: 'Notifications', icon: FiBell, badge: '3' },
      { id: 'settings', label: 'Account & Workshop', icon: FiSettings }
    ]
  }
];

const pageMap = {
  'dashboard': DashboardHome,
  'storefront-preview': ArtisanStorefrontPreview,
  'products': Products,
  'add-product': AddProduct,
  'orders': CustomerOrders,
  'custom-orders': CustomOrders,
  'quotations': QuotationBuilder,
  'services': ServicesManagement,
  'service-pipeline': ServicePipeline,
  'workshop-production': WorkshopProduction,
  'inventory': Inventory,
  'customers': Customers,
  'messages': Messages,
  'earnings': RevenueAnalytics,
  'payouts': Payments,
  'reviews': ReviewsFeedback,
  'complaints': ComplaintsDisputes,
  'returns-warranty': ReturnsWarranty,
  'guild-verification': GuildVerification,
  'notifications': Notifications,
  'settings': Settings
};

const pageTitles = {
  'dashboard': 'Master Workshop Overview',
  'storefront-preview': 'Public Artisan Storefront & Profile Manager',
  'products': 'My Products & Catalog Matrix',
  'add-product': 'Add Handcrafted Masterpiece',
  'orders': 'E-Commerce Orders & Delivery Dispatch',
  'custom-orders': 'Custom Furniture Commissions',
  'quotations': 'Quotation & Blueprint Builder',
  'services': 'Woodworking Services Marketplace',
  'service-pipeline': 'Service Requests & Job Pipeline',
  'workshop-production': '17-Stage Manufacturing Operating System',
  'inventory': 'Raw Timber & Workshop Materials',
  'customers': 'Artisan Client Relationship CRM',
  'messages': 'Communication Hub & Canvas Markup',
  'earnings': 'Sales, Revenue & Earnings Ledger',
  'payouts': 'Bank Accounts & UPI Settlements',
  'reviews': 'Customer Ratings, Reviews & Craftsmanship Sentiment',
  'complaints': 'Complaints & Dispute Resolution Desk',
  'returns-warranty': 'Returns & 10-Year Timber Warranty Hub',
  'guild-verification': 'Master Artisan Guild & KYC Verification',
  'notifications': 'Dispatch Notifications Center',
  'settings': 'Account, Workshop & Security Settings'
};

function LoadingSpinner() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '400px' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          width: '48px', height: '48px', border: '4px solid #f1f5f9',
          borderTop: '4px solid #8B4513', borderRadius: '50%',
          animation: 'spin 0.8s linear infinite', margin: '0 auto 16px'
        }} />
        <p style={{ color: '#64748b', fontWeight: 600 }}>Loading digital workshop workspace...</p>
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  );
}

export default function CarpenterDashboard() {
  const { auth, logout } = useContext(AuthContext);
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [store, setStore] = useState(getArtisanStore());

  useEffect(() => {
    const savedTheme = localStorage.getItem('woodenzon_carpenter_darkmode');
    setDarkMode(savedTheme === 'true');

    const handleUpdate = () => setStore(getArtisanStore());
    window.addEventListener('artisan_store_updated', handleUpdate);
    return () => window.removeEventListener('artisan_store_updated', handleUpdate);
  }, []);

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem('woodenzon_carpenter_darkmode', next);
  };

  const ActivePage = pageMap[activeMenu] || DashboardHome;
  const profile = store.profile;

  return (
    <div style={{
      display: 'flex', height: '100vh', overflow: 'hidden',
      background: darkMode ? '#0f172a' : '#f8fafc',
      fontFamily: "'Inter', 'Segoe UI', sans-serif"
    }}>
      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 998, backdropFilter: 'blur(3px)' }}
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside style={{
        width: sidebarCollapsed ? '76px' : '260px',
        background: darkMode ? '#1e293b' : '#fff',
        borderRight: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
        display: 'flex', flexDirection: 'column',
        transition: 'width 0.25s ease',
        zIndex: 999, flexShrink: 0, overflow: 'hidden',
        boxShadow: '4px 0 24px rgba(0,0,0,0.04)'
      }}>
        {/* Sidebar Brand Header */}
        <div style={{
          padding: sidebarCollapsed ? '16px 14px' : '18px 20px',
          borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          minHeight: '68px'
        }}>
          {!sidebarCollapsed && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem',
                boxShadow: '0 4px 10px rgba(139, 69, 19, 0.3)'
              }}>
                🪵
              </div>
              <div>
                <span style={{ fontWeight: 900, color: darkMode ? '#f8fafc' : '#8B4513', fontSize: '1.15rem', letterSpacing: '-0.3px', display: 'block', lineHeight: 1.1 }}>
                  Woodenzon
                </span>
                <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Master Partner OS
                </span>
              </div>
            </div>
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            style={{
              background: darkMode ? '#334155' : '#f8fafc', border: 'none', borderRadius: '8px',
              padding: '8px', cursor: 'pointer', color: darkMode ? '#94a3b8' : '#64748b',
              display: 'flex', alignItems: 'center',
              ...(sidebarCollapsed && { margin: '0 auto' })
            }}
          >
            {sidebarCollapsed ? <FiMenu size={18} /> : <FiX size={18} />}
          </button>
        </div>

        {/* Master Craftsman Profile Summary */}
        {!sidebarCollapsed && (
          <div style={{ padding: '16px 20px', borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, background: darkMode ? 'rgba(0,0,0,0.15)' : '#faf8f5' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img
                src={profile.avatar}
                alt={profile.ownerName}
                style={{
                  width: '42px', height: '42px', borderRadius: '12px', objectFit: 'cover',
                  border: '2px solid #8B4513'
                }}
              />
              <div style={{ overflow: 'hidden' }}>
                <p style={{ fontWeight: 800, color: darkMode ? '#f8fafc' : '#1e293b', fontSize: '0.86rem', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {profile.ownerName}
                </p>
                <span style={{ color: '#d97706', fontSize: '0.72rem', fontWeight: 700 }}>
                  👑 {profile.guildLevel}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Scrollable Navigation Groups */}
        <nav style={{ flex: 1, overflowY: 'auto', padding: '12px 10px', scrollbarWidth: 'thin' }}>
          {menuGroups.map((group, gIdx) => (
            <div key={gIdx} style={{ marginBottom: '14px' }}>
              {!sidebarCollapsed && (
                <div style={{
                  padding: '4px 10px 6px 10px', fontSize: '0.68rem', fontWeight: 800,
                  textTransform: 'uppercase', letterSpacing: '0.5px', color: '#94a3b8'
                }}>
                  {group.title}
                </div>
              )}
              {group.items.map(item => {
                const Icon = item.icon;
                const isActive = activeMenu === item.id;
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
                      color: isActive ? '#fff' : (darkMode ? '#cbd5e1' : '#475569'),
                      border: 'none', borderRadius: '10px', cursor: 'pointer',
                      fontWeight: isActive ? 700 : 500, fontSize: '0.84rem',
                      textAlign: 'left', marginBottom: '2px',
                      justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
                      transition: 'all 0.15s'
                    }}
                    onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = darkMode ? '#334155' : '#f8fafc'; }}
                    onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
                    title={sidebarCollapsed ? item.label : ''}
                  >
                    <Icon size={17} style={{ flexShrink: 0 }} />
                    {!sidebarCollapsed && <span>{item.label}</span>}
                    {!sidebarCollapsed && item.badge && (
                      <span style={{
                        marginLeft: 'auto',
                        background: isActive ? 'rgba(255,255,255,0.25)' : (item.badge.includes('Master') ? '#fef3c7' : '#ef4444'),
                        color: isActive ? '#fff' : (item.badge.includes('Master') ? '#92400e' : '#fff'),
                        fontSize: '0.65rem', fontWeight: 800, padding: '2px 6px', borderRadius: '8px'
                      }}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Bottom Logout */}
        <div style={{ padding: '12px 10px', borderTop: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}` }}>
          <button
            onClick={logout}
            style={{
              width: '100%', padding: '10px 12px',
              display: 'flex', alignItems: 'center', gap: '10px',
              background: 'transparent', color: '#ef4444',
              border: '1px solid rgba(239,68,68,0.2)', borderRadius: '10px', cursor: 'pointer',
              fontWeight: 600, fontSize: '0.84rem', justifyContent: sidebarCollapsed ? 'center' : 'flex-start'
            }}
          >
            <FiLogOut size={16} />
            {!sidebarCollapsed && 'Sign Out'}
          </button>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Top Header Bar */}
        <header style={{
          background: darkMode ? '#1e293b' : '#fff',
          borderBottom: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          padding: '0 28px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: '68px', flexShrink: 0, boxShadow: '0 1px 8px rgba(0,0,0,0.03)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.84rem', fontWeight: 600 }}>Artisan Portal</span>
            <FiChevronRight style={{ color: '#94a3b8' }} size={14} />
            <span style={{ fontWeight: 800, color: darkMode ? '#f8fafc' : '#1e293b', fontSize: '0.98rem' }}>
              {pageTitles[activeMenu] || 'Artisan Workshop'}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Dark Mode Switcher */}
            <button
              onClick={toggleDarkMode}
              style={{
                background: darkMode ? '#334155' : '#f1f5f9', border: 'none', borderRadius: '10px',
                padding: '9px', cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center'
              }}
              title="Toggle Theme"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>

            {/* Notifications Bell */}
            <button
              onClick={() => setActiveMenu('notifications')}
              style={{
                background: darkMode ? '#334155' : '#f1f5f9', border: 'none', borderRadius: '10px',
                padding: '9px', cursor: 'pointer', display: 'flex', alignItems: 'center', position: 'relative'
              }}
            >
              <FiBell size={18} color={darkMode ? '#cbd5e1' : '#64748b'} />
              <span style={{ position: 'absolute', top: '5px', right: '5px', width: '8px', height: '8px', background: '#ef4444', borderRadius: '50%' }} />
            </button>

            {/* Quick Profile Avatar Shortcut */}
            <div
              onClick={() => setActiveMenu('storefront-preview')}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer',
                background: darkMode ? '#334155' : '#faf8f5', padding: '4px 12px 4px 6px', borderRadius: '12px',
                border: '1px solid #e2e8f0'
              }}
            >
              <img src={profile.avatar} alt="Avatar" style={{ width: '30px', height: '30px', borderRadius: '8px', objectFit: 'cover' }} />
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#8B4513' }}>Storefront</span>
            </div>
          </div>
        </header>

        {/* Subpage Container */}
        <main style={{ flex: 1, overflowY: 'auto', background: darkMode ? '#0f172a' : '#f8fafc' }}>
          <Suspense fallback={<LoadingSpinner />}>
            <ActivePage
              onNavigate={(pageId) => setActiveMenu(pageId)}
              darkMode={darkMode}
            />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
