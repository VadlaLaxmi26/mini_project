import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import { motion } from 'framer-motion';
import { 
  Mail, 
  ArrowLeft, 
  Check, 
  ShieldAlert, 
  Sparkles,
  Lock
} from 'lucide-react';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email) {
      setError('Please enter your email address');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      await authAPI.forgotPassword({ email });
      setSuccess('Password reset link has been sent to your email!');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to send reset link. Please try again.');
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
          <div className="showcase-logo">
            <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="45" stroke="#DEB887" strokeWidth="4" strokeDasharray="8 6" />
              <path d="M35 65 L48 30 L52 30 L65 65 Z" fill="#DEB887" opacity="0.9" />
              <path d="M48 30 L50 15 L52 30 Z" fill="#FFFFFF" />
              <rect x="48" y="55" width="4" height="20" rx="2" fill="#FFFFFF" />
            </svg>
            <span className="brand-name">Woodenzon</span>
          </div>
        </div>

        <div className="showcase-content">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="badge"><Sparkles size={14} /> Digital Craftsmanship</span>
            <h1 className="showcase-title">Crafting Connections, Building Spaces.</h1>
            <p className="showcase-subtitle">
              Join the premium platform connecting discerning customers with verified, expert carpentry professionals.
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
                <h4>Handcrafted Excellence</h4>
                <p>Browse beautiful predefined catalogs or request custom-made designs.</p>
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
                <h4>Secure Milestones</h4>
                <p>Payments are held safely and only released when the milestone is approved.</p>
              </div>
            </motion.div>

            <motion.div 
              className="feature-item"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <div className="feature-icon-wrapper">📅</div>
              <div className="feature-info">
                <h4>Verified Specialists</h4>
                <p>Every carpenter undergoes detailed vetting and identity check reviews.</p>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="showcase-footer">
          <p>© {new Date().getFullYear()} Woodenzon. A vibrant online destination for stylish, durable, and handcrafted wooden furniture.</p>
        </div>
      </div>

      {/* Right Panel: Form */}
      <div className="form-panel">
        <div className="form-container-card">
          <div className="form-header">
            <div className="logo-badge-icon">
              <Lock size={36} style={{ color: '#8B4513' }} />
            </div>
            <h2>Forgot Password?</h2>
            <p>No worries, we'll send you reset instructions</p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="alert alert-error"
            >
              <ShieldAlert size={18} />
              <span>{error}</span>
            </motion.div>
          )}

          {success && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="alert alert-success"
            >
              <Check size={18} />
              <span>{success}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="auth-form-flow">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-wrapper">
                <Mail className="input-icon" size={18} />
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. john@example.com"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary btn-block"
              disabled={loading}
            >
              {loading ? 'Sending link...' : 'Send Reset Link'}
            </button>
          </form>

          <div className="auth-footer">
            <Link to="/login" className="back-link-item">
              <ArrowLeft size={16} /> Back to Sign In
            </Link>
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
          width: 64px;
          height: 64px;
          background: rgba(139, 69, 19, 0.08);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 15px auto;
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

        .alert-success {
          background: #E8F8F5;
          color: #16A085;
          border: 1px solid #D1F2EB;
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

        /* Footer */
        .auth-footer {
          text-align: center;
          margin-top: 25px;
          padding-top: 20px;
          border-top: 1px solid #F3ECE2;
        }

        .back-link-item {
          color: #8B4513;
          font-weight: 700;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: color 0.2s ease;
          font-size: 0.95rem;
        }

        .back-link-item:hover {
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
      `}</style>
    </div>
  );
}

export default ForgotPassword;
