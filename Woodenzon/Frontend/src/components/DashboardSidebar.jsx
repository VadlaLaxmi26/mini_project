import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FiHome, FiPackage, FiPlusSquare, FiClock, FiCalendar, FiUsers, FiDollarSign, 
  FiTrendingUp, FiBox, FiMessageSquare, FiBell, FiStar, FiHelpCircle, FiFileText, FiSettings, 
  FiLogOut, FiMenu, FiX 
} from 'react-icons/fi';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: FiHome, path: '/dashboard/carpenter' },
  { id: 'products', label: 'Products', icon: FiPackage, path: '/products' },
  { id: 'add-product', label: 'Add Product', icon: FiPlusSquare, path: '/add-product' },
  { id: 'product-history', label: 'Product History', icon: FiClock, path: '/product-history' },
  { id: 'bookings', label: 'Bookings', icon: FiCalendar, path: '/bookings' },
  { id: 'orders', label: 'Customer Orders', icon: FiUsers, path: '/orders' },
  { id: 'customers', label: 'Customers', icon: FiUsers, path: '/customers' },
  { id: 'transactions', label: 'Transaction History', icon: FiDollarSign, path: '/transactions' },
  { id: 'payments', label: 'Payments', icon: FiDollarSign, path: '/payments' },
  { id: 'analytics', label: 'Revenue Analytics', icon: FiTrendingUp, path: '/analytics' },
  { id: 'inventory', label: 'Inventory', icon: FiBox, path: '/inventory' },
  { id: 'messages', label: 'Messages', icon: FiMessageSquare, path: '/messages' },
  { id: 'notifications', label: 'Notifications', icon: FiBell, path: '/notifications' },
  { id: 'reviews', label: 'Reviews & Feedback', icon: FiStar, path: '/reviews' },
  { id: 'tickets', label: 'Support Tickets', icon: FiHelpCircle, path: '/tickets' },
  { id: 'reports', label: 'Reports', icon: FiFileText, path: '/reports' },
  { id: 'settings', label: 'Settings', icon: FiSettings, path: '/settings' },
  { id: 'help', label: 'Help Center', icon: FiHelpCircle, path: '/help' },
  { id: 'logout', label: 'Logout', icon: FiLogOut, path: '/logout' }
];

const DashboardSidebar = ({ 
  collapsed, 
  onToggle, 
  activeMenu, 
  currentRole,
  onMenuClick 
}) => {
  const filteredItems = menuItems.filter(item => {
    // Role-based filtering
    if (currentRole === 'carpenter') {
      return !['reports', 'tickets'].includes(item.id); // Carpenter sees personal, hide platform-wide
    }
    return true; // Admin sees all
  });

  return (
    <aside className={`dashboard-sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        {collapsed ? (
          <button className="toggle-btn" onClick={onToggle}>
            <FiMenu />
          </button>
        ) : (
          <div className="sidebar-title">
            <FiMenu className="menu-icon" />
            <span>Menu</span>
            <button className="toggle-btn" onClick={onToggle}>
              <FiX />
            </button>
          </div>
        )}
      </div>

      <nav className="sidebar-nav">
        <ul>
          {filteredItems.map((item) => (
            <li key={item.id} className={activeMenu === item.id ? 'active' : ''}>
              <Link 
                to={item.path} 
                className="sidebar-link"
                onClick={() => onMenuClick(item.id)}
              >
                <item.icon />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default DashboardSidebar;

