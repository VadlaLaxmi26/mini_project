import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import { authAPI } from '../services/api';
import { motion } from 'framer-motion';
import { 
  User, 
  Lock, 
  ArrowRight, 
  ShieldAlert, 
  Sparkles
} from 'lucide-react';

function Login({ isCarpenter = false }) {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isPendingApproval, setIsPendingApproval] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // Reset form and error states when role target changes
  useEffect(() => {
    setFormData({
      username: '',
      password: ''
    });
    setError('');
    setIsPendingApproval(false);
  }, [isCarpenter]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsPendingApproval(false);
    
    if (!formData.username || !formData.password) {
      setError('Please enter both username and password');
      return;
    }
    
    setLoading(true);
    try {
      const response = await authAPI.login(formData);
      const user = response.data.user;
      
      // Role validation according to login page context
      if (isCarpenter && user.role !== 'carpenter') {
        setError('Access denied. This login page is only for Carpenters.');
        setLoading(false);
        return;
      }
      
      if (!isCarpenter && user.role === 'carpenter') {
        setError('Access denied. This login page is for Customers. Please use the Carpenter Login page.');
        setLoading(false);
        return;
      }

      login(user, response.data.access);
      
      // Check for checkout return
      const searchParams = new URLSearchParams(window.location.search);
      const isCheckoutRedirect = searchParams.get('redirect') === 'checkout' || sessionStorage.getItem('checkout_redirect') === 'true';
      if (isCheckoutRedirect && user.role === 'customer') {
        sessionStorage.removeItem('checkout_redirect');
        localStorage.setItem('woodenzon_reopen_cart', 'true');
        navigate('/shop');
        return;
      }

      // Redirect based on role
      if (user.role === 'customer') {
        navigate('/dashboard/customer');
      } else if (user.role === 'carpenter') {
        navigate('/dashboard/carpenter');
      } else if (user.role === 'admin') {
        navigate('/dashboard/admin');
      } else {
        navigate('/');
      }
    } catch (err) {
      if (err.response?.data?.is_pending_approval) {
        setIsPendingApproval(true);
      }
      setError(err.response?.data?.error || 'Invalid credentials. Please check your username and password.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    setIsPendingApproval(false);
    try {
      const demoUsername = isCarpenter ? 'artisan_demo' : 'customer_demo';
      const demoEmail = isCarpenter ? 'artisan.google@example.com' : 'customer.google@example.com';
      try {
        const response = await authAPI.login({ username: demoUsername, password: 'Password@123' });
        login(response.data.user, response.data.access);
        navigate(isCarpenter ? '/dashboard/carpenter' : '/dashboard/customer');
      } catch (loginErr) {
        const registerPayload = {
          username: demoUsername,
          email: demoEmail,
          password: 'Password@123',
          password_confirm: 'Password@123',
          first_name: isCarpenter ? 'Artisan' : 'Woodenzon',
          last_name: isCarpenter ? 'Partner' : 'Member',
          phone: '+919876543210',
          role: isCarpenter ? 'carpenter' : 'customer'
        };
        const regRes = await authAPI.register(registerPayload);
        login(regRes.data.user, regRes.data.access);
        navigate(isCarpenter ? '/dashboard/carpenter' : '/dashboard/customer');
      }
    } catch (err) {
      setError('Google Sign-In is simulated. Please sign in with username/password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page-wrapper">
      {/* Left Panel: Showcase */}
      <div className="showcase-panel">
        <div className="showcase-bg-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
        </div>
        
        <div className="showcase-header">
          <Link to="/" className="showcase-logo" style={{ textDecoration: 'none', color: 'inherit' }} title="Go to Woodenzon Landing Page">
            <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="45" stroke="#DEB887" strokeWidth="4" strokeDasharray="8 6" />
              <path d="M35 65 L48 30 L52 30 L65 65 Z" fill="#DEB887" opacity="0.9" />
              <path d="M48 30 L50 15 L52 30 Z" fill="#FFFFFF" />
              <rect x="48" y="55" width="4" height="20" rx="2" fill="#FFFFFF" />
            </svg>
            <span className="brand-name">Woodenzon</span>
          </Link>
        </div>

        <div className="showcase-content">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="badge"><Sparkles size={14} /> Master Woodcraft Guild</span>
            <h1 className="showcase-title">{isCarpenter ? 'Artisan Workshop Hub.' : 'Crafting Connections, Building Spaces.'}</h1>
            <p className="showcase-subtitle">
              {isCarpenter 
                ? 'Manage your custom orders, client communications, service milestones, and workshop catalog.' 
                : 'Join the premium platform connecting discerning customers with verified, expert carpentry professionals.'}
            </p>
          </motion.div>

          <div className="feature-list">
            <motion.div 
              className="feature-item"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="feature-icon-wrapper">🔨</div>
              <div className="feature-info">
                <h4>{isCarpenter ? 'Direct Commissions' : 'Handcrafted Excellence'}</h4>
                <p>{isCarpenter ? 'Receive custom woodwork blueprints and quote directly to customers.' : 'Browse beautiful predefined catalogs or request custom-made designs.'}</p>
              </div>
            </motion.div>

            <motion.div 
              className="feature-item"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <div className="feature-icon-wrapper">🛡️</div>
              <div className="feature-info">
                <h4>{isCarpenter ? 'Guaranteed Payouts' : 'Secure Milestones'}</h4>
                <p>{isCarpenter ? 'Zero platform commission on bespoke artisan jobs with instant bank payouts.' : 'Payments are held safely and only released when the milestone is approved.'}</p>
              </div>
            </motion.div>

            <motion.div 
              className="feature-item"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <div className="feature-icon-wrapper">👑</div>
              <div className="feature-info">
                <h4>{isCarpenter ? 'Verified Master Craftsman Badge' : 'Verified Specialists'}</h4>
                <p>{isCarpenter ? 'Showcase verified workshop location and trade certifications to customers.' : 'Every carpenter undergoes detailed vetting and identity check reviews.'}</p>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="showcase-footer">
          <p>© {new Date().getFullYear()} Woodenzon Inc. All rights reserved.</p>
        </div>
      </div>

      {/* Right Panel: Form */}
      <div className="form-panel">
        <div className="form-container-card">
          <div className="form-header">
            <div className="logo-badge-icon">{isCarpenter ? '🪚' : '🪵'}</div>
            <h2>{isCarpenter ? 'Artisan Partner Portal' : 'Welcome Back'}</h2>
            <p>{isCarpenter ? 'Sign in to access your master craftsman workshop dashboard' : 'Sign in to continue to your Woodenzon customer account'}</p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }} 
              className={isPendingApproval ? "alert alert-warning" : "alert alert-error"}
              style={isPendingApproval ? { background: '#FEF3C7', color: '#92400E', border: '1.5px solid #F59E0B', padding: '14px', borderRadius: '12px' } : {}}
            >
              <ShieldAlert size={20} style={{ flexShrink: 0 }} />
              <div>
                {isPendingApproval && <strong style={{ display: 'block', marginBottom: '2px' }}>Application Under Review</strong>}
                <span>{error}</span>
              </div>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="auth-form-flow">
            <div className="form-group">
              <label htmlFor="username">Email or Username</label>
              <div className="input-wrapper">
                <User className="input-icon" size={18} />
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="e.g. john_doe or john@example.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <Lock className="input-icon" size={18} />
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            <div className="form-options-row">
              <label className="remember-me-checkbox">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <Link to="/forgot-password" className="forgot-password-link">
                Forgot Password?
              </Link>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary btn-block"
              disabled={loading}
            >
              {loading ? (
                <span className="loading-spinner"></span>
              ) : (
                <>
                  Sign In <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <div className="social-login">
            <p className="social-text">Or continue with</p>
            <div className="social-buttons-wrapper">
              <button type="button" className="social-btn-item" onClick={handleGoogleLogin} disabled={loading}>
                <span className="social-btn-logo google">G</span> Google
              </button>
              <button type="button" className="social-btn-item">
                <span className="social-btn-logo facebook">f</span> Facebook
              </button>
            </div>
          </div>

          <div className="auth-footer">
            {isCarpenter ? (
              <p style={{ marginBottom: '8px' }}>
                Are you a customer? <Link to="/login">Customer Login</Link>
              </p>
            ) : (
              <p style={{ marginBottom: '8px' }}>
                Are you a carpenter? <Link to="/login-carpenter">Carpenter Login</Link>
              </p>
            )}
            <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

        .signup-page-wrapper {
          display: flex;
          min-height: calc(100vh - 80px);
          margin-top: 80px; /* Accounts for fixed navbar */
          background-color: #FAF6F0;
          font-family: 'Outfit', sans-serif;
          overflow-x: hidden;
          width: 100%;
        }

        /* Left Panel - Brand Showcase */
        .showcase-panel {
          width: 45%;
          background: linear-gradient(135deg, #2D1A10 0%, #4A2E1B 50%, #1A0D08 100%);
          padding: 60px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
          color: #F5EFEB;
        }

        .showcase-bg-shapes .shape {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.15;
          z-index: 1;
        }

        .shape-1 {
          width: 300px;
          height: 300px;
          background: #DEB887;
          top: -50px;
          right: -50px;
        }

        .shape-2 {
          width: 400px;
          height: 400px;
          background: #8B4513;
          bottom: -100px;
          left: -100px;
        }

        .showcase-header {
          position: relative;
          z-index: 2;
        }

        .showcase-logo {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .brand-name {
          font-size: 1.8rem;
          font-weight: 800;
          letter-spacing: -0.5px;
          color: #FFFFFF;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .showcase-content {
          position: relative;
          z-index: 2;
          margin: 40px 0;
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(222, 184, 135, 0.15);
          color: #DEB887;
          padding: 6px 14px;
          border-radius: 100px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 20px;
          border: 1px solid rgba(222, 184, 135, 0.1);
        }

        .showcase-title {
          font-size: 2.8rem;
          font-weight: 800;
          line-height: 1.2;
          color: #FFFFFF;
          margin-bottom: 16px;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .showcase-subtitle {
          font-size: 1.1rem;
          color: #D2C5B9;
          line-height: 1.6;
          margin-bottom: 40px;
          font-weight: 300;
        }

        .feature-list {
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .feature-item {
          display: flex;
          gap: 16px;
          align-items: flex-start;
        }

        .feature-icon-wrapper {
          width: 44px;
          height: 44px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.3rem;
          flex-shrink: 0;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .feature-info h4 {
          font-size: 1.05rem;
          font-weight: 600;
          color: #FFFFFF;
          margin-bottom: 4px;
        }

        .feature-info p {
          font-size: 0.9rem;
          color: #B5A89B;
          line-height: 1.5;
        }

        .showcase-footer {
          position: relative;
          z-index: 2;
          font-size: 0.85rem;
          color: #8C7C70;
        }

        /* Right Panel - Form Container */
        .form-panel {
          width: 55%;
          padding: 60px 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: calc(100vh - 80px);
          position: relative;
        }

        .form-container-card {
          background: #FFFFFF;
          border: 1px solid #EADFC9;
          border-radius: 24px;
          box-shadow: 0 12px 40px rgba(139, 69, 19, 0.06);
          padding: 40px;
          width: 100%;
          max-width: 520px;
          display: flex;
          flex-direction: column;
        }

        .form-header {
          text-align: center;
          margin-bottom: 30px;
        }

        .logo-badge-icon {
          font-size: 3.2rem;
          margin-bottom: 12px;
          display: inline-block;
          animation: floatIcon 3s ease-in-out infinite;
        }

        @keyframes floatIcon {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        .form-header h2 {
          color: #2D1A10;
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 6px;
        }

        .form-header p {
          color: #8C7B70;
          font-size: 0.95rem;
        }

        .auth-form-flow {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        /* Form Controls */
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
          width: 100%;
        }

        .form-group label {
          color: #2D1A10;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 14px;
          color: #8C7C70;
          pointer-events: none;
        }

        .input-wrapper input {
          width: 100%;
          padding: 12px 14px 12px 42px;
          border: 2px solid #EADFC9;
          border-radius: 12px;
          font-size: 0.95rem;
          color: #2D1A10;
          background: #FCFAF7;
          transition: all 0.3s ease;
          font-family: inherit;
        }

        .input-wrapper input:focus {
          outline: none;
          border-color: #8B4513;
          background: #FFFFFF;
          box-shadow: 0 0 0 4px rgba(139, 69, 19, 0.08);
        }

        /* Options Row (Remember me & Forgot Password) */
        .form-options-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.9rem;
        }

        .remember-me-checkbox {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #6E5D53;
          font-weight: 500;
          cursor: pointer;
        }

        .remember-me-checkbox input {
          width: 16px;
          height: 16px;
          accent-color: #8B4513;
          cursor: pointer;
        }

        .forgot-password-link {
          color: #8B4513;
          font-weight: 700;
          transition: color 0.2s ease;
        }

        .forgot-password-link:hover {
          color: #6B3410;
          text-decoration: underline;
        }

        /* Alerts */
        .alert {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 16px;
          border-radius: 12px;
          font-size: 0.9rem;
          margin-bottom: 20px;
          font-weight: 500;
          line-height: 1.4;
        }

        .alert-error {
          background: #FFF0ED;
          color: #C0392B;
          border: 1px solid #FADBD8;
        }

        /* Buttons */
        .btn {
          padding: 13px 20px;
          border: none;
          border-radius: 12px;
          font-size: 0.98rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-family: inherit;
        }

        .btn-primary {
          background: linear-gradient(135deg, #8B4513 0%, #6B3410 100%);
          color: #FFFFFF;
          box-shadow: 0 4px 15px rgba(139, 69, 19, 0.15);
        }

        .btn-primary:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(139, 69, 19, 0.25);
        }

        .btn-primary:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .btn-block {
          width: 100%;
        }

        /* Social Login */
        .social-login {
          margin-top: 25px;
          padding-top: 20px;
          border-top: 1px solid #F3ECE2;
          text-align: center;
        }

        .social-text {
          color: #8C7B70;
          font-size: 0.85rem;
          margin-bottom: 12px;
        }

        .social-buttons-wrapper {
          display: flex;
          gap: 12px;
        }

        .social-btn-item {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: #FFFFFF;
          border: 2px solid #EADFC9;
          border-radius: 12px;
          padding: 10px;
          font-weight: 600;
          font-size: 0.9rem;
          color: #6E5D53;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: inherit;
        }

        .social-btn-item:hover {
          border-color: #8B4513;
          background: #FCFAF7;
          color: #2D1A10;
        }

        .social-btn-logo {
          font-weight: 800;
        }

        .social-btn-logo.google {
          color: #EA4335;
        }

        .social-btn-logo.facebook {
          color: #1877F2;
        }

        /* Loading Spinner */
        .loading-spinner {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: #FFFFFF;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Footer */
        .auth-footer {
          text-align: center;
          margin-top: 25px;
          padding-top: 20px;
          border-top: 1px solid #F3ECE2;
        }

        .auth-footer p {
          color: #6E5D53;
          font-size: 0.95rem;
        }

        .auth-footer a {
          color: #8B4513;
          font-weight: 700;
          transition: color 0.2s ease;
        }

        .auth-footer a:hover {
          color: #6B3410;
          text-decoration: underline;
        }

        /* Responsiveness */
        @media (max-width: 1024px) {
          .signup-page-wrapper {
            margin-top: 70px;
            min-height: calc(100vh - 70px);
          }
          .showcase-panel {
            display: none;
          }
          .form-panel {
            width: 100%;
            padding: 40px 20px;
          }
          .form-container-card {
            padding: 30px 25px;
          }
        }

        @media (max-width: 480px) {
          .form-options-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
        }
      `}</style>
    </div>
  );
}

export default Login;
