
import { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token');
  
  const [formData, setFormData] = useState({
    new_password: '',
    confirm_password: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.new_password || !formData.confirm_password) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.new_password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    if (formData.new_password !== formData.confirm_password) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      await authAPI.resetPassword({
        token: token,
        password: formData.new_password
      });
      setSuccess('Password reset successful! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to reset password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reset-container">
      <div className="reset-card">
        <div className="reset-header">
          <div className="icon-wrapper">
            <span>🔒</span>
          </div>
          <h2>Reset Password</h2>
          <p>Create a new secure password</p>
        </div>

        {error && (
          <div className="alert alert-error">
            <span>⚠️</span> {error}
          </div>
        )}

        {success && (
          <div className="alert alert-success">
            <span>✓</span> {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="reset-form">
          <div className="form-group">
            <label htmlFor="new_password">New Password</label>
            <div className="input-wrapper">
              <span className="input-icon">🔐</span>
              <input
                type="password"
                id="new_password"
                name="new_password"
                value={formData.new_password}
                onChange={handleChange}
                placeholder="Enter new password (min 8 characters)"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="confirm_password">Confirm Password</label>
            <div className="input-wrapper">
              <span className="input-icon">🔐</span>
              <input
                type="password"
                id="confirm_password"
                name="confirm_password"
                value={formData.confirm_password}
                onChange={handleChange}
                placeholder="Confirm your new password"
                required
              />
            </div>
          </div>

          <div className="password-requirements">
            <p>Password must contain:</p>
            <ul>
              <li className={formData.new_password.length >= 8 ? 'valid' : ''}>
                ✓ At least 8 characters
              </li>
              <li className={/[A-Z]/.test(formData.new_password) ? 'valid' : ''}>
                ✓ One uppercase letter
              </li>
              <li className={/[0-9]/.test(formData.new_password) ? 'valid' : ''}>
                ✓ One number
              </li>
            </ul>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary btn-block"
            disabled={loading}
          >
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>

        <div className="reset-footer">
          <Link to="/login" className="back-link">
            <span>←</span> Back to Sign In
          </Link>
        </div>
      </div>

      <style>{`
        .reset-container {
          min-height: calc(100vh - 200px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
          background: linear-gradient(135deg, #f5f0e8 0%, #e8dfd0 100%);
        }

        .reset-card {
          background: white;
          border-radius: 24px;
          box-shadow: 0 20px 60px rgba(139, 69, 19, 0.15);
          padding: 45px;
          width: 100%;
          max-width: 450px;
          animation: slideUp 0.4s ease-out;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .reset-header {
          text-align: center;
          margin-bottom: 35px;
        }

        .icon-wrapper {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #f5f0e8, #e8dfd0);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          font-size: 2.5rem;
        }

        .reset-header h2 {
          color: #8B4513;
          font-size: 1.8rem;
          margin-bottom: 8px;
          font-weight: 700;
        }

        .reset-header p {
          color: #666;
          font-size: 0.95rem;
        }

        .alert {
          padding: 14px 18px;
          border-radius: 12px;
          margin-bottom: 25px;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .alert-error {
          background: #fff0f0;
          color: #d32f2f;
          border: 1px solid #ffcdd2;
        }

        .alert-success {
          background: #f0fff4;
          color: #2e7d32;
          border: 1px solid #c8e6c9;
        }

        .form-group {
          margin-bottom: 22px;
        }

        .form-group label {
          display: block;
          margin-bottom: 10px;
          color: #333;
          font-weight: 600;
          font-size: 0.95rem;
        }

        .input-wrapper {
          position: relative;
        }

        .input-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 1.1rem;
          color: #888;
        }

        .form-group input {
          width: 100%;
          padding: 16px 16px 16px 48px;
          border: 2px solid #e8dfd0;
          border-radius: 14px;
          font-size: 1rem;
          transition: all 0.3s ease;
          background: #faf8f5;
        }

        .form-group input:focus {
          outline: none;
          border-color: #8B4513;
          background: white;
          box-shadow: 0 0 0 4px rgba(139, 69, 19, 0.1);
        }

        .password-requirements {
          background: #f9f9f9;
          border-radius: 12px;
          padding: 15px;
          margin-bottom: 25px;
        }

        .password-requirements p {
          color: #666;
          font-size: 0.85rem;
          margin-bottom: 10px;
          font-weight: 600;
        }

        .password-requirements ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .password-requirements li {
          color: #888;
          font-size: 0.85rem;
          padding: 4px 0;
          transition: color 0.3s;
        }

        .password-requirements li.valid {
          color: #2e7d32;
        }

        .btn {
          padding: 16px 24px;
          border: none;
          border-radius: 14px;
          font-size: 1.05rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-primary {
          background: linear-gradient(135deg, #8B4513, #a0522d);
          color: white;
          width: 100%;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(139, 69, 19, 0.3);
        }

        .btn-primary:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }

        .reset-footer {
          text-align: center;
          margin-top: 25px;
        }

        .back-link {
          color: #8B4513;
          font-weight: 600;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s;
        }

        .back-link:hover {
          color: #a0522d;
          text-decoration: underline;
        }

        @media (max-width: 480px) {
          .reset-card {
            padding: 30px 20px;
          }
        }
      `}</style>
    </div>
  );
}

export default ResetPassword;


