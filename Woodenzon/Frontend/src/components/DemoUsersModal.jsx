import { useContext } from 'react';
import { AuthContext } from '../App';
import { DEMO_USERS, WOOD_GRAIN_SPECS } from '../data/furnitureDataset';
import { authAPI } from '../services/api';
import { FiX, FiCheck, FiUserCheck, FiTool, FiShoppingBag, FiShield, FiInfo } from 'react-icons/fi';

function DemoUsersModal({ isOpen, onClose }) {
  const { auth, login } = useContext(AuthContext);

  if (!isOpen) return null;

  const handleQuickLogin = async (userDemo) => {
    try {
      const res = await authAPI.login({
        username: userDemo.username,
        password: userDemo.password
      });
      login(res.data.user, res.data.access);
      onClose();
    } catch (err) {
      // Fallback mock login if offline
      const mockUser = {
        username: userDemo.username,
        email: userDemo.email,
        role: userDemo.roleKey,
        first_name: userDemo.name.split(' ')[0],
        last_name: userDemo.name.split(' ')[1] || '',
        is_verified: true,
      };
      login(mockUser, 'demo-jwt-token-access');
      onClose();
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(6px)',
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          width: '100%',
          maxWidth: '680px',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          padding: '30px',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #f1f5f9', paddingBottom: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '1.6rem' }}>🪵</span>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#1e293b', margin: 0, letterSpacing: '-0.5px' }}>
                Woodenzon Demo Account Switcher
              </h2>
            </div>
            <p style={{ margin: '4px 0 0', fontSize: '0.85rem', color: '#64748b' }}>
              Select a test account or continue browsing as a Guest customer without any login.
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: '#f1f5f9',
              border: 'none',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#64748b'
            }}
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Current status */}
        <div style={{ background: auth.isAuthenticated ? '#ecfdf5' : '#f8fafc', padding: '14px 18px', borderRadius: '14px', border: `1.5px solid ${auth.isAuthenticated ? '#a7f3d0' : '#e2e8f0'}`, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '1.4rem' }}>{auth.isAuthenticated ? '🟢' : '🪵'}</span>
          <div>
            <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0f172a' }}>
              {auth.isAuthenticated ? `Currently logged in as: ${auth.user?.username} (${auth.role?.toUpperCase()})` : 'Active Mode: Public Guest (No Login Required)'}
            </div>
            <p style={{ margin: '2px 0 0', fontSize: '0.78rem', color: '#475569' }}>
              {auth.isAuthenticated ? 'You can access all role dashboard features.' : 'You can freely browse 560+ solid wood furniture pieces, use instant search, filters, and add items to your cart.'}
            </p>
          </div>
        </div>

        {/* 1-Click Demo Profiles (Customer & Carpenter ONLY) */}
        <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '14px' }}>
          ✨ 1-Click Instant Login Roles
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px', marginBottom: '28px' }}>
          {DEMO_USERS.map((user) => {
            const isCurrent = auth.isAuthenticated && auth.user?.username === user.username;
            return (
              <div
                key={user.username}
                style={{
                  border: isCurrent ? `2px solid ${user.color}` : '1.5px solid #e2e8f0',
                  borderRadius: '18px',
                  padding: '20px',
                  background: isCurrent ? '#f8fafc' : '#ffffff',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 4px 10px rgba(0, 0, 0, 0.04)',
                  transition: 'all 0.2s ease'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '12px',
                        background: `${user.color}15`,
                        color: user.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800
                      }}
                    >
                      {user.roleKey === 'customer' ? <FiShoppingBag size={22} /> : <FiTool size={22} />}
                    </div>
                    <div>
                      <div style={{ fontWeight: 900, fontSize: '1rem', color: '#0f172a' }}>{user.role}</div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{user.username}</div>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.825rem', color: '#475569', minHeight: '40px', margin: '0 0 14px', lineHeight: 1.45 }}>
                    {user.description}
                  </p>

                  <div style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: '10px', fontSize: '0.78rem', border: '1px solid #f1f5f9', color: '#334155', marginBottom: '14px' }}>
                    Password: <strong>{user.password}</strong>
                  </div>
                </div>

                <button
                  onClick={() => handleQuickLogin(user)}
                  disabled={isCurrent}
                  style={{
                    width: '100%',
                    padding: '11px',
                    borderRadius: '12px',
                    border: 'none',
                    background: isCurrent ? '#94a3b8' : user.color,
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: '0.88rem',
                    cursor: isCurrent ? 'default' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    boxShadow: isCurrent ? 'none' : `0 4px 12px ${user.color}35`
                  }}
                >
                  {isCurrent ? (
                    <>
                      <FiCheck size={18} /> Active Session
                    </>
                  ) : (
                    <>
                      <FiUserCheck size={18} /> Switch to {user.role}
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Woodenzon Certified Solid Woods Information Strip */}
        <div style={{ background: '#fdf6f0', border: '1.5px solid #fed7aa', borderRadius: '16px', padding: '16px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <FiShield size={18} color="#8B4513" />
            <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: '#8B4513', margin: 0 }}>
              Woodenzon 100% Solid Wood Certification Standards
            </h4>
          </div>
          <p style={{ fontSize: '0.8rem', color: '#7c2d12', margin: 0, lineHeight: 1.45 }}>
            All Woodenzon products are crafted strictly from sustainably harvested Burma Teak, North Indian Sheesham, European White Oak, and American Walnut. Kiln-dried under 10% moisture with 10-year anti-warp guarantees.
          </p>
        </div>
      </div>
    </div>
  );
}

export default DemoUsersModal;
