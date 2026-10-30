import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../App';
import { getArtisanStore } from '../../data/artisanPortalData';
import {
  FiPlus, FiPackage, FiShoppingBag, FiCalendar, FiClock, FiDollarSign,
  FiTool, FiAward, FiMapPin, FiStar, FiAlertCircle, FiCheckCircle,
  FiArrowUpRight, FiTrendingUp, FiLayers, FiFileText, FiMessageSquare,
  FiEye, FiShield, FiTruck, FiChevronRight, FiUsers, FiEdit3
} from 'react-icons/fi';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, Title, Tooltip, Legend, Filler, ArcElement
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

export default function DashboardHome({ onNavigate, darkMode }) {
  const { auth } = useContext(AuthContext);
  const [store, setStore] = useState(getArtisanStore());

  useEffect(() => {
    const handleUpdate = () => setStore(getArtisanStore());
    window.addEventListener('artisan_store_updated', handleUpdate);
    return () => window.removeEventListener('artisan_store_updated', handleUpdate);
  }, []);

  const profile = store.profile;
  const products = store.products || [];
  const orders = store.orders || [];
  const customCommissions = store.customCommissions || [];
  const servicePipeline = store.servicePipeline || [];
  const inventory = store.inventory || [];
  const quotations = store.quotations || [];
  const notifications = store.notifications || [];

  const ordersRevenue = orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
  const customRevenue = customCommissions.reduce((sum, c) => sum + (Number(c.paidAmount || c.totalEstimatedPrice) || 0), 0);
  const serviceRevenue = servicePipeline.reduce((sum, s) => sum + (Number(s.totalCost) || 0), 0);
  const totalEarnings = ordersRevenue + customRevenue + serviceRevenue;

  const pendingPayouts = (store.earningsTransactions || [])
    .filter(t => t.status === 'Processing' || t.status === 'Pending')
    .reduce((sum, t) => sum + (Number(t.amount) || 0), 0) || Math.round(totalEarnings * 0.12);

  const activeOrdersCount = orders.filter(o => o.shippingStatus !== 'Delivered' && o.shippingStatus !== 'Cancelled').length;
  const completedOrdersCount = orders.filter(o => o.shippingStatus === 'Delivered').length;
  const pendingServicesCount = servicePipeline.filter(s => s.status !== 'Completed').length;
  const customCommissionsCount = customCommissions.filter(c => c.status !== 'Completed').length;
  const lowStockItems = inventory.filter(i => (Number(i.quantity) || 0) <= (Number(i.minStockThreshold) || 5));

  const revenueTrendData = {
    labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb (Current)'],
    datasets: [
      {
        label: 'Ready-Made Products (₹)',
        data: [98000, 125000, 142000, 189000, 168000, 212499],
        borderColor: '#8B4513',
        backgroundColor: 'rgba(139, 69, 19, 0.15)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#8B4513',
        pointRadius: 4
      },
      {
        label: 'Custom Commissions & Services (₹)',
        data: [75000, 92000, 110000, 135000, 140000, 194000],
        borderColor: '#D2691E',
        backgroundColor: 'transparent',
        borderDash: [5, 5],
        tension: 0.4,
        pointBackgroundColor: '#D2691E',
        pointRadius: 4
      }
    ]
  };

  const revenueBreakdown = {
    labels: ['Bespoke Dining Suites', 'Hydraulic Beds', 'Walnut Desks', 'Pooja Architecture', 'Restorations & Services'],
    datasets: [
      {
        data: [42, 28, 15, 10, 5],
        backgroundColor: ['#8B4513', '#A0522D', '#CD853F', '#D2691E', '#3E2723'],
        borderWidth: 0
      }
    ]
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1440px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Top Welcome Artisan Hero Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #2b1704 0%, #4a2306 40%, #78350f 100%)',
        borderRadius: '20px',
        padding: '28px 32px',
        color: '#fff',
        boxShadow: '0 10px 30px rgba(74, 35, 6, 0.25)',
        position: 'relative',
        overflow: 'hidden',
        marginBottom: '28px',
        border: '1px solid rgba(217, 119, 6, 0.3)'
      }}>
        <div style={{
          position: 'absolute', right: '-40px', top: '-40px', width: '220px', height: '220px',
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(217, 119, 6, 0.25) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '20px', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ position: 'relative' }}>
              <img
                src={profile.avatar}
                alt={profile.ownerName}
                style={{
                  width: '82px', height: '82px', borderRadius: '20px', objectFit: 'cover',
                  border: '3px solid #fbbf24', boxShadow: '0 4px 14px rgba(0,0,0,0.3)'
                }}
              />
              <span style={{
                position: 'absolute', bottom: '-6px', right: '-6px',
                background: '#22c55e', color: '#fff', borderRadius: '50%',
                width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.8rem', border: '2px solid #2b1704'
              }}>✓</span>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '6px' }}>
                <h1 style={{ fontSize: '1.65rem', fontWeight: 800, margin: 0, letterSpacing: '-0.5px' }}>
                  {profile.businessName}
                </h1>
                <span style={{
                  background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                  color: '#fff', padding: '3px 12px', borderRadius: '20px',
                  fontSize: '0.75rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px'
                }}>
                  👑 {profile.guildLevel}
                </span>
                <span style={{
                  background: 'rgba(34, 197, 94, 0.2)', border: '1px solid rgba(34, 197, 94, 0.5)',
                  color: '#86efac', padding: '3px 10px', borderRadius: '20px', fontSize: '0.72rem', fontWeight: 700
                }}>
                  🛡️ Aadhaar & Workshop Verified
                </span>
              </div>

              <p style={{ margin: '0 0 8px 0', opacity: 0.9, fontSize: '0.88rem', color: '#fed7aa' }}>
                Master Artisan: <strong>{profile.ownerName}</strong> • {profile.experienceYears} Years Crafting Solid Timber • 📍 {profile.serviceLocations.slice(0, 3).join(', ')} ({profile.serviceRadiusKm} km Radius)
              </p>

              <div style={{ display: 'flex', gap: '16px', fontSize: '0.82rem', opacity: 0.85, flexWrap: 'wrap' }}>
                <span>⭐ <strong>{profile.customerRating}</strong> / 5.0 ({profile.totalReviews} Reviews)</span>
                <span>📦 <strong>{profile.totalProductsSold}</strong> Products Sold</span>
                <span>🔨 <strong>{profile.totalCompletedProjects}</strong> Completed Projects</span>
                <span>🕒 <strong>{profile.workingHours}</strong></span>
              </div>
            </div>
          </div>

          {/* Direct Storefront Shortcut */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={() => onNavigate && onNavigate('storefront-preview')}
              style={{
                background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.3)', color: '#fff',
                padding: '10px 18px', borderRadius: '12px', cursor: 'pointer',
                fontWeight: 600, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px',
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)'}
            >
              <FiEye size={16} /> View Public Storefront
            </button>
            <button
              onClick={() => onNavigate && onNavigate('add-product')}
              style={{
                background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                border: 'none', color: '#fff',
                padding: '10px 20px', borderRadius: '12px', cursor: 'pointer',
                fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px',
                boxShadow: '0 4px 14px rgba(217, 119, 6, 0.4)'
              }}
            >
              <FiPlus size={16} /> Add Product
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions Strip */}
      <div style={{ marginBottom: '28px' }}>
        <h3 style={{ fontSize: '0.92rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: '#94a3b8', marginBottom: '12px' }}>
          ⚡ Master Craftsman Quick Actions
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '12px' }}>
          {[
            { id: 'add-product', label: 'Add Product', icon: FiPackage, bg: '#fef3c7', color: '#92400e' },
            { id: 'services', label: 'Add Service', icon: FiTool, bg: '#e0e7ff', color: '#3730a3' },
            { id: 'quotations', label: 'Create Quotation', icon: FiFileText, bg: '#dcfce7', color: '#166534' },
            { id: 'custom-orders', label: 'Custom Requests', icon: FiLayers, bg: '#fae8ff', color: '#86198f' },
            { id: 'orders', label: 'Manage Orders', icon: FiShoppingBag, bg: '#fee2e2', color: '#991b1b' },
            { id: 'workshop-production', label: 'Workshop Stages', icon: FiClock, bg: '#ffedd5', color: '#9a3412' },
            { id: 'inventory', label: 'Update Timber', icon: FiLayers, bg: '#ecfdf5', color: '#065f46' },
            { id: 'earnings', label: 'View Earnings', icon: FiDollarSign, bg: '#dbeafe', color: '#1e40af' },
            { id: 'settings', label: 'Edit Profile', icon: FiEdit3, bg: '#f1f5f9', color: '#334155' }
          ].map(action => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={() => onNavigate && onNavigate(action.id)}
                style={{
                  background: darkMode ? '#1e293b' : '#fff',
                  border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                  borderRadius: '14px',
                  padding: '14px 12px',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                  transition: 'transform 0.18s, box-shadow 0.18s',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.03)'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 16px rgba(0,0,0,0.08)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 6px rgba(0,0,0,0.03)';
                }}
              >
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: action.bg, color: action.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={18} />
                </div>
                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: darkMode ? '#cbd5e1' : '#334155', textAlign: 'center' }}>
                  {action.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '28px' }}>
        {[
          { label: 'Total Sales & Revenue', value: `₹${totalEarnings.toLocaleString()}`, sub: 'Net Lifetime Earnings', icon: FiDollarSign, color: '#16a34a', bg: '#dcfce7' },
          { label: 'Pending Payout', value: `₹${pendingPayouts.toLocaleString()}`, sub: 'Settling to HDFC Bank (Mon)', icon: FiClock, color: '#2563eb', bg: '#dbeafe' },
          { label: 'Active Workshop Orders', value: activeOrdersCount, sub: `${orders.filter(o => o.shippingStatus === 'Out for Delivery').length} Out for Delivery`, icon: FiShoppingBag, color: '#d97706', bg: '#fef3c7' },
          { label: 'Custom Commissions', value: customCommissionsCount, sub: `${quotations.filter(q => q.status === 'Sent to Customer').length} Pending Approvals`, icon: FiTool, color: '#9333ea', bg: '#f3e8ff' },
          { label: 'Service Requests', value: pendingServicesCount, sub: '1 Emergency Request Today', icon: FiCalendar, color: '#ea580c', bg: '#ffedd5' },
          { label: 'Workshop Timber Stock', value: `${inventory.reduce((acc, i) => acc + i.quantity, 0)} Items`, sub: `${lowStockItems.length} items need restock`, icon: FiLayers, color: lowStockItems.length > 0 ? '#dc2626' : '#059669', bg: lowStockItems.length > 0 ? '#fee2e2' : '#d1fae5' }
        ].map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              style={{
                background: darkMode ? '#1e293b' : '#fff',
                borderRadius: '16px',
                padding: '20px',
                border: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`,
                boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: darkMode ? '#94a3b8' : '#64748b' }}>{kpi.label}</span>
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: kpi.bg, color: kpi.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={18} />
                </div>
              </div>
              <div>
                <h3 style={{ fontSize: '1.45rem', fontWeight: 800, margin: '0 0 4px 0', color: darkMode ? '#f8fafc' : '#0f172a' }}>
                  {kpi.value}
                </h3>
                <p style={{ margin: 0, fontSize: '0.74rem', color: darkMode ? '#94a3b8' : '#64748b', fontWeight: 500 }}>
                  {kpi.sub}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Real-Time Live Workshop Feed & Schedules (Split 2 Columns) */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr', gap: '24px', marginBottom: '28px' }}>
        {/* Left Column: Financial Trends & Active Production Projects */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Revenue Chart */}
          <div style={{
            background: darkMode ? '#1e293b' : '#fff',
            borderRadius: '18px', padding: '24px',
            border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
            boxShadow: '0 2px 10px rgba(0,0,0,0.04)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: 0 }}>📊 Monthly Sales & Commission Growth</h3>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#64748b' }}>Comparison of ready catalog products vs bespoke custom commissions</p>
              </div>
              <span style={{ fontSize: '0.78rem', background: '#dcfce7', color: '#166534', padding: '4px 10px', borderRadius: '20px', fontWeight: 700 }}>
                ▲ +28.4% this month
              </span>
            </div>
            <div style={{ height: '240px' }}>
              <Line
                data={revenueTrendData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { position: 'top', labels: { boxWidth: 12, font: { size: 11 } } } },
                  scales: {
                    x: { grid: { display: false } },
                    y: { grid: { color: darkMode ? '#334155' : '#f1f5f9' }, ticks: { callback: v => `₹${v / 1000}k` } }
                  }
                }}
              />
            </div>
          </div>

          {/* Active Manufacturing Projects Tracking */}
          <div style={{
            background: darkMode ? '#1e293b' : '#fff',
            borderRadius: '18px', padding: '24px',
            border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
            boxShadow: '0 2px 10px rgba(0,0,0,0.04)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: 0 }}>🔨 Ongoing Workshop Manufacturing Jobs</h3>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#64748b' }}>Current stage of active bespoke pieces in the carpentry studio</p>
              </div>
              <button
                onClick={() => onNavigate && onNavigate('workshop-production')}
                style={{ background: 'none', border: 'none', color: '#8B4513', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                View 17-Stage Board <FiChevronRight />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {orders.slice(0, 3).map(order => (
                <div
                  key={order.id}
                  style={{
                    background: darkMode ? '#0f172a' : '#f8fafc',
                    borderRadius: '14px', padding: '16px',
                    border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.92rem', color: darkMode ? '#f8fafc' : '#1e293b' }}>{order.productName}</span>
                        <span style={{ fontSize: '0.72rem', background: '#e2e8f0', color: '#475569', padding: '2px 8px', borderRadius: '12px', fontWeight: 600 }}>{order.id}</span>
                      </div>
                      <p style={{ margin: '4px 0 0 0', fontSize: '0.78rem', color: '#64748b' }}>
                        Client: <strong>{order.customerName}</strong> • Delivery Due: <strong>{order.expectedDeliveryDate}</strong>
                      </p>
                    </div>
                    <span style={{
                      background: order.productionStatus === 'Ready for Dispatch' ? '#dcfce7' : '#fef3c7',
                      color: order.productionStatus === 'Ready for Dispatch' ? '#166534' : '#92400e',
                      padding: '4px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 700
                    }}>
                      {order.productionStatus}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div style={{ width: '100%', height: '7px', background: darkMode ? '#334155' : '#e2e8f0', borderRadius: '4px', overflow: 'hidden', marginBottom: '8px' }}>
                    <div style={{ width: `${order.progressPercent}%`, height: '100%', background: 'linear-gradient(90deg, #8B4513, #f59e0b)', borderRadius: '4px' }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: '#64748b' }}>
                    <span>Progress: <strong>{order.progressPercent}%</strong></span>
                    <span>OTP for Delivery: <strong style={{ letterSpacing: '1px', color: '#8B4513' }}>{order.deliveryOtp}</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Today's Appointments, Pending Quotations, Low-Stock Timber */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Today's Schedule & Doorstep Measurements */}
          <div style={{
            background: darkMode ? '#1e293b' : '#fff',
            borderRadius: '18px', padding: '22px',
            border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
            boxShadow: '0 2px 10px rgba(0,0,0,0.04)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <h3 style={{ fontSize: '0.98rem', fontWeight: 700, margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
                📅 Today's Visits & Measurements
              </h3>
              <span style={{ background: '#fee2e2', color: '#991b1b', fontSize: '0.72rem', fontWeight: 700, padding: '2px 8px', borderRadius: '10px' }}>
                1 Urgent
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {servicePipeline.slice(0, 3).map(service => (
                <div
                  key={service.id}
                  style={{
                    padding: '12px 14px', borderRadius: '12px',
                    background: service.urgency.includes('Emergency') ? (darkMode ? 'rgba(239, 68, 68, 0.1)' : '#fff5f5') : (darkMode ? '#0f172a' : '#f8fafc'),
                    borderLeft: `4px solid ${service.urgency.includes('Emergency') ? '#ef4444' : '#8B4513'}`
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.84rem' }}>{service.serviceTitle}</span>
                    <span style={{ fontSize: '0.74rem', color: '#8B4513', fontWeight: 700 }}>{service.estimatedFee}</span>
                  </div>
                  <p style={{ margin: '0 0 4px 0', fontSize: '0.76rem', color: '#64748b' }}>
                    👤 {service.customerName} ({service.phone})
                  </p>
                  <p style={{ margin: 0, fontSize: '0.73rem', color: '#475569' }}>
                    📍 {service.address} • ⏰ <strong>{service.scheduledDate}</strong>
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={() => onNavigate && onNavigate('service-pipeline')}
              style={{
                width: '100%', marginTop: '14px', padding: '10px',
                background: darkMode ? '#334155' : '#f1f5f9', border: 'none', borderRadius: '10px',
                color: darkMode ? '#f1f5f9' : '#334155', fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer'
              }}
            >
              Open Service Dispatch & Calendar
            </button>
          </div>

          {/* Pending Quotations Requiring Action */}
          <div style={{
            background: darkMode ? '#1e293b' : '#fff',
            borderRadius: '18px', padding: '22px',
            border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
            boxShadow: '0 2px 10px rgba(0,0,0,0.04)'
          }}>
            <h3 style={{ fontSize: '0.98rem', fontWeight: 700, margin: '0 0 14px 0', display: 'flex', alignItems: 'center', gap: '6px' }}>
              📑 Pending Quotations & Blueprints
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {quotations.map(quot => (
                <div
                  key={quot.id}
                  style={{
                    padding: '12px', borderRadius: '12px',
                    background: darkMode ? '#0f172a' : '#f8fafc',
                    border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.82rem' }}>{quot.title}</span>
                    <span style={{ fontWeight: 800, fontSize: '0.84rem', color: '#16a34a' }}>₹{quot.totalAmount.toLocaleString()}</span>
                  </div>
                  <p style={{ margin: '0 0 6px 0', fontSize: '0.74rem', color: '#64748b' }}>
                    Client: {quot.customerName} • Status: <strong style={{ color: quot.status.includes('Approved') ? '#16a34a' : '#d97706' }}>{quot.status}</strong>
                  </p>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => onNavigate && onNavigate('quotations')}
                      style={{
                        flex: 1, padding: '6px', background: '#8B4513', color: '#fff',
                        border: 'none', borderRadius: '8px', fontSize: '0.72rem', fontWeight: 600, cursor: 'pointer'
                      }}
                    >
                      View CAD & Pricing
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timber & Workshop Raw Materials Alert */}
          <div style={{
            background: darkMode ? '#1e293b' : '#fff',
            borderRadius: '18px', padding: '22px',
            border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
            boxShadow: '0 2px 10px rgba(0,0,0,0.04)'
          }}>
            <h3 style={{ fontSize: '0.98rem', fontWeight: 700, margin: '0 0 12px 0', display: 'flex', alignItems: 'center', gap: '6px' }}>
              🪵 Workshop Timber & Supplies Status
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {inventory.slice(0, 3).map(item => {
                const isLow = item.quantity <= item.minStockThreshold;
                return (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '8px 10px', borderRadius: '10px',
                      background: isLow ? (darkMode ? 'rgba(239, 68, 68, 0.15)' : '#fff1f2') : (darkMode ? '#0f172a' : '#f8fafc')
                    }}
                  >
                    <div>
                      <p style={{ margin: 0, fontWeight: 700, fontSize: '0.8rem', color: isLow ? '#dc2626' : 'inherit' }}>
                        {item.name}
                      </p>
                      <span style={{ fontSize: '0.7rem', color: '#64748b' }}>
                        Moisture: {item.moistureLevelPercent}% • {item.storageRack}
                      </span>
                    </div>
                    <span style={{
                      fontWeight: 800, fontSize: '0.82rem',
                      color: isLow ? '#dc2626' : '#16a34a',
                      background: isLow ? '#fee2e2' : '#dcfce7',
                      padding: '2px 8px', borderRadius: '8px'
                    }}>
                      {item.quantity} {item.unit}
                    </span>
                  </div>
                );
              })}
            </div>
            <button
              onClick={() => onNavigate && onNavigate('inventory')}
              style={{
                width: '100%', marginTop: '12px', padding: '9px',
                background: '#8B4513', color: '#fff', border: 'none', borderRadius: '10px',
                fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer'
              }}
            >
              Manage Timber Inventory & Slabs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
