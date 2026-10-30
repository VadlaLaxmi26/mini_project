import React, { useState, useContext, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import { FiSearch, FiBell, FiUser, FiMoon, FiSun, FiChevronDown, FiLogOut, FiSettings, FiMail } from 'react-icons/fi';

const DashboardHeader = ({ darkMode, setDarkMode, onSearch }) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const profileRef = useRef(null);
  const navigate = useNavigate();
  const { auth, logout } = useContext(AuthContext);

  const username = auth.user?.first_name || auth.user?.username || 'User';
  const roleLabel = auth.role === 'carpenter' ? '🪚 Carpenter' : auth.role === 'admin' ? '⚙️ Admin' : '👤 Customer';

  const toggleProfile = () => setProfileOpen(!profileOpen);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(searchQuery);
  };

  const toggleDarkMode = () => {
    if (setDarkMode) setDarkMode(!darkMode);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <Link to="/" className="header-logo">
          🪵 Woodly
        </Link>
      </div>

      <div className="header-center">
        <h1>
          Welcome, <span className="username">{username}</span>
          <span style={{ fontSize: '12px', fontWeight: 'normal', color: '#aaa', marginLeft: '10px', background: '#2a2a2a', padding: '2px 8px', borderRadius: '12px' }}>
            {roleLabel}
          </span>
        </h1>
      </div>

      <div className="header-right">
        <form onSubmit={handleSearch} className="search-bar">
          <FiSearch />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        <div className="header-actions">
          <button className="notification-btn" title="Notifications">
            <FiBell />
            <span className="notification-badge">3</span>
          </button>

          <button className="theme-toggle" onClick={toggleDarkMode} title="Toggle Dark Mode">
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>

          <div className="profile-container" ref={profileRef}>
            <button className="profile-btn" onClick={toggleProfile}>
              <FiUser />
              <span style={{ fontSize: '13px', marginLeft: '4px' }}>{username}</span>
              <FiChevronDown className={profileOpen ? 'rotate' : ''} />
            </button>
            {profileOpen && (
              <div className="profile-dropdown">
                <Link to="/settings" className="dropdown-item">
                  <FiSettings /> Settings
                </Link>
                <Link to="/messages" className="dropdown-item">
                  <FiMail /> Messages
                </Link>
                <div className="dropdown-divider"></div>
                <button onClick={handleLogout} className="dropdown-item logout">
                  <FiLogOut /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
