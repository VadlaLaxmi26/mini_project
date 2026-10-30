import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../App';
import { authAPI, usersAPI } from '../services/api';
import {
  FiX,
  FiUser,
  FiMail,
  FiLock,
  FiPhone,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiArrowLeft,
  FiCheckCircle,
  FiAlertCircle,
  FiShield,
  FiSend,
  FiTool,
  FiShoppingBag,
  FiAward,
  FiRefreshCw,
  FiStar,
  FiMapPin,
  FiUploadCloud,
  FiFileText,
  FiImage,
  FiCheck
} from 'react-icons/fi';

// Crisp Google Multi-Color SVG Icon
const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
    />
  </svg>
);

function AuthModal({ isOpen, onClose, initialMode = 'login', initialRole = 'customer', onAuthSuccess }) {
  const { auth, login } = useContext(AuthContext);

  const [mode, setMode] = useState(initialMode); // 'login' | 'signup'
  const [userRole, setUserRole] = useState(initialRole); // 'customer' | 'carpenter'
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Login form state
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Signup form state
  const [signupStep, setSignupStep] = useState(1); // 1: Info Form, 2: OTP, 3: Master Craftsman Docs & Location, 4: Submission Success
  const [registeredArtisan, setRegisteredArtisan] = useState(null);
  const [signupForm, setSignupForm] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    password_confirm: '',
    shop_name: '',
    experience_years: '0', // default 0-1 year
    craft_specialty: 'Solid Teak & Rosewood Furniture',
    craft_skills: [],
    referral_code: '',
    otp: ''
  });
  const [signupLoading, setSignupLoading] = useState(false);
  const [signupError, setSignupError] = useState('');
  const [signupSuccess, setSignupSuccess] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);

  // Post-OTP Master Craftsman Verification Form State
  const [docForm, setDocForm] = useState({
    shop_address: '',
    city: '',
    state: '',
    pincode: '',
    google_map_location: '',
    shop_photo: null,
    aadhar_card: null,
    pan_card: null,
    experience_certificate: null
  });
  const [docLoading, setDocLoading] = useState(false);
  const [docError, setDocError] = useState('');

  // All available craft skills for Artisan multi-select
  const ALL_CRAFT_SKILLS = [
    'Solid Teak & Rosewood Furniture',
    'Bespoke Hand-Carved Mandirs',
    'Custom Dining & Live Edge Tables',
    'Modular Wardrobes & Storage',
    'Traditional Wood Inlay & Restoration',
    'Architectural Woodworking & Panels',
    'Modular Kitchen Cabinets',
    'Custom Upholstery & Sofa Framing',
    'Antique Restoration & Melamine Polish',
    'Wrought Iron & Wood Fusion',
    'Sheesham & Mango Wood Furniture',
    'Sliding & French Door Systems',
    'Bespoke Bedframes & Headboards',
    'Flooring & Decking (Teak / Pine)',
    'Study & Home Office Furniture',
    'Outdoor & Garden Furniture',
    'Cane & Rattan Weaving',
    'Lacquer & High-Gloss Finish Work',
  ];

  const handleModalSkillToggle = (skill) => {
    setSignupForm(prev => {
      const current = prev.craft_skills || [];
      if (current.includes(skill)) {
        return { ...prev, craft_skills: current.filter(s => s !== skill) };
      } else {
        return { ...prev, craft_skills: [...current, skill] };
      }
    });
  };

  // Google Social Sign-In Modal Simulation
  const [googleLoading, setGoogleLoading] = useState(false);

  // Sync state when modal opens
  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setUserRole(initialRole);
      setLoginError('');
      setSignupError('');
      setSignupSuccess('');
      setSignupStep(1);
      setRegisteredArtisan(null);
      setDocError('');
    }
  }, [isOpen, initialMode, initialRole]);

  // Resend OTP countdown
  useEffect(() => {
    let timer;
    if (resendCooldown > 0) {
      timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  if (!isOpen) return null;

  // Calculate password strength
  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, text: '', color: '#cbd5e1' };
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score <= 1) return { score: 25, text: 'Weak', color: '#ef4444' };
    if (score === 2) return { score: 50, text: 'Fair', color: '#f59e0b' };
    if (score === 3) return { score: 75, text: 'Good', color: '#3b82f6' };
    return { score: 100, text: 'Strong & Secure', color: '#10b981' };
  };

  const pwdStrength = getPasswordStrength(signupForm.password);

  // ================= HANDLE LOGIN =================
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    if (!loginForm.username.trim() || !loginForm.password.trim()) {
      setLoginError('Please enter both your username/email and password.');
      return;
    }

    setLoginLoading(true);
    try {
      const response = await authAPI.login(loginForm);
      const user = response.data.user;

      // Role check guardrail
      if (userRole === 'carpenter' && user.role !== 'carpenter') {
        setLoginError('This account is registered as a Customer. Please switch to Customer Portal.');
        setLoginLoading(false);
        return;
      }
      if (userRole === 'customer' && user.role === 'carpenter') {
        setLoginError('This account is registered as an Artisan Partner. Please switch to Artisan Portal.');
        setLoginLoading(false);
        return;
      }

      login(user, response.data.access);
      if (onAuthSuccess) onAuthSuccess(user);
      onClose();
    } catch (err) {
      setLoginError(err.response?.data?.error || 'Invalid credentials. Please check your username/email and password.');
    } finally {
      setLoginLoading(false);
    }
  };

  // ================= HANDLE GOOGLE SIGN IN =================
  const handleGoogleAuth = async () => {
    setGoogleLoading(true);
    setLoginError('');
    setSignupError('');

    try {
      const demoUsername = userRole === 'carpenter' ? 'artisan_demo' : 'customer_demo';
      const demoEmail = userRole === 'carpenter' ? 'artisan.google@example.com' : 'customer.google@example.com';

      const payload = {
        username: demoUsername,
        password: 'Password@123'
      };

      try {
        const response = await authAPI.login(payload);
        login(response.data.user, response.data.access);
        if (onAuthSuccess) onAuthSuccess(response.data.user);
        onClose();
      } catch (loginErr) {
        // If demo user doesn't exist, create via signup
        const registerPayload = {
          username: demoUsername,
          email: demoEmail,
          password: 'Password@123',
          password_confirm: 'Password@123',
          first_name: userRole === 'carpenter' ? 'Artisan' : 'woodenzon',
          last_name: userRole === 'carpenter' ? 'Partner' : 'Member',
          phone: '+919876543210',
          role: userRole
        };
        const regRes = await authAPI.register(registerPayload);
        login(regRes.data.user, regRes.data.access);
        if (onAuthSuccess) onAuthSuccess(regRes.data.user);
        onClose();
      }
    } catch (err) {
      setLoginError('Google Sign-In is simulated for this demonstration.');
    } finally {
      setGoogleLoading(false);
    }
  };

  // ================= HANDLE SIGNUP: STEP 1 (SEND OTP) =================
  const handleSendSignupOTP = async (e) => {
    e.preventDefault();
    setSignupError('');
    setSignupSuccess('');

    if (!signupForm.name.trim()) {
      setSignupError('Please enter your full name.');
      return;
    }
    if (!signupForm.username.trim()) {
      setSignupError('Please choose a username.');
      return;
    }
    if (!signupForm.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signupForm.email)) {
      setSignupError('Please enter a valid email address.');
      return;
    }
    if (!signupForm.phone.trim() || signupForm.phone.replace(/[^0-9]/g, '').length < 10) {
      setSignupError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (userRole === 'carpenter') {
      if (!signupForm.shop_name.trim()) {
        setSignupError('Please enter your Workshop / Studio Name.');
        return;
      }
    }
    if (userRole === 'customer') {
      if (!signupForm.password || signupForm.password.length < 8) {
        setSignupError('Password must be at least 8 characters long.');
        return;
      }
      if (signupForm.password !== signupForm.password_confirm) {
        setSignupError('Passwords do not match.');
        return;
      }
    }

    setSignupLoading(true);
    try {
      const res = await authAPI.sendOTP({
        email: signupForm.email.trim().toLowerCase(),
        purpose: 'registration'
      });
      setSignupSuccess(res.data?.message || `6-digit OTP verification code dispatched to ${signupForm.email}`);
      setSignupStep(2);
      setResendCooldown(60);
    } catch (err) {
      setSignupError(err.response?.data?.error || 'Failed to send verification OTP. Please verify your email and try again.');
    } finally {
      setSignupLoading(false);
    }
  };

  // ================= HANDLE SIGNUP: STEP 2 (VERIFY OTP & REGISTER) =================
  const handleVerifySignupOTP = async (e) => {
    e.preventDefault();
    setSignupError('');
    setSignupSuccess('');

    if (!signupForm.otp || signupForm.otp.trim().length !== 6) {
      setSignupError('Please enter the 6-digit OTP sent to your email.');
      return;
    }

    setSignupLoading(true);
    try {
      await authAPI.verifyOTP({
        email: signupForm.email.trim().toLowerCase(),
        otp_code: signupForm.otp.trim(),
        purpose: 'registration'
      });

      const nameParts = signupForm.name.trim().split(' ');
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';

      const selectedSkills = signupForm.craft_skills && signupForm.craft_skills.length > 0
        ? signupForm.craft_skills.join(', ')
        : signupForm.craft_specialty;

      const registerPayload = {
        username: signupForm.username.trim().toLowerCase(),
        email: signupForm.email.trim().toLowerCase(),
        password: userRole === 'customer' ? signupForm.password : undefined,
        password_confirm: userRole === 'customer' ? signupForm.password_confirm : undefined,
        first_name: firstName,
        last_name: lastName,
        phone: signupForm.phone.trim(),
        role: userRole,
        shop_name: signupForm.shop_name.trim(),
        craft_specialty: selectedSkills,
        experience_years: parseInt(signupForm.experience_years, 10) || 0,
        referral_code_applied: signupForm.referral_code ? signupForm.referral_code.trim() : undefined
      };

      const response = await authAPI.register(registerPayload);
      const user = response.data.user;

      if (userRole === 'carpenter') {
        setRegisteredArtisan(user);
        setSignupSuccess('Email verified! Please upload your mandatory workshop documents and location details.');
        setSignupStep(3);
      } else {
        login(user, response.data.access);
        if (onAuthSuccess) onAuthSuccess(user);
        onClose();
      }
    } catch (err) {
      setSignupError(err.response?.data?.error || 'Invalid or expired OTP. Please check the code or request a new one.');
    } finally {
      setSignupLoading(false);
    }
  };

  // ================= HANDLE SIGNUP: STEP 3 (SUBMIT ARTISAN DOCS & LOCATION) =================
  const handleArtisanVerificationSubmit = async (e) => {
    e.preventDefault();
    setDocError('');

    if (!docForm.shop_address.trim()) {
      setDocError('Please enter your workshop or studio street address.');
      return;
    }
    if (!docForm.city.trim() || !docForm.pincode.trim()) {
      setDocError('Please provide your City, State and Pincode.');
      return;
    }
    if (!docForm.google_map_location.trim()) {
      setDocError('Please provide your workshop Google Maps pinpoint link.');
      return;
    }
    if (!docForm.shop_photo) {
      setDocError('Workshop / Shopfront Photo is mandatory.');
      return;
    }
    if (!docForm.aadhar_card) {
      setDocError('Aadhaar Card ID Proof is mandatory.');
      return;
    }
    if (!docForm.pan_card) {
      setDocError('PAN Card proof is mandatory.');
      return;
    }
    if (!docForm.experience_certificate) {
      setDocError('Experience Certificate / Craft Trade proof is mandatory.');
      return;
    }

    setDocLoading(true);
    try {
      const formData = new FormData();
      if (registeredArtisan?.id) formData.append('user_id', registeredArtisan.id);
      if (registeredArtisan?.username) formData.append('username', registeredArtisan.username);
      formData.append('email', signupForm.email.trim());
      formData.append('shop_name', signupForm.shop_name.trim());
      formData.append('craft_specialty', signupForm.craft_specialty);
      formData.append('experience_years', signupForm.experience_years);
      formData.append('shop_address', docForm.shop_address.trim());
      formData.append('city', docForm.city.trim());
      formData.append('state', docForm.state.trim());
      formData.append('pincode', docForm.pincode.trim());
      formData.append('google_map_location', docForm.google_map_location.trim());

      formData.append('shop_photo', docForm.shop_photo);
      formData.append('aadhar_card', docForm.aadhar_card);
      formData.append('pan_card', docForm.pan_card);
      formData.append('experience_certificate', docForm.experience_certificate);

      await usersAPI.submitArtisanVerification(formData);
      setSignupStep(4);
    } catch (err) {
      setDocError(err.response?.data?.error || 'Failed to upload verification documents. Please try again.');
    } finally {
      setDocLoading(false);
    }
  };

  // Re-request OTP
  const handleResendOTP = async () => {
    if (resendCooldown > 0) return;
    setSignupError('');
    setSignupSuccess('');
    try {
      const res = await authAPI.sendOTP({
        email: signupForm.email.trim().toLowerCase(),
        purpose: 'registration'
      });
      setSignupSuccess(res.data?.message || `New OTP code sent to ${signupForm.email}`);
      setResendCooldown(60);
    } catch (err) {
      setSignupError(err.response?.data?.error || 'Failed to resend OTP.');
    }
  };

  // Dynamic Theme Colors & Perks based on Selected Role
  const isCarpenter = userRole === 'carpenter';
  const theme = {
    primary: isCarpenter ? '#b45309' : '#8B4513',
    gradient: isCarpenter
      ? 'linear-gradient(135deg, #1c1917 0%, #78350f 60%, #b45309 100%)'
      : 'linear-gradient(135deg, #1c1917 0%, #451a03 60%, #8B4513 100%)',
    badgeBg: isCarpenter ? 'rgba(245, 158, 11, 0.18)' : 'rgba(254, 215, 170, 0.18)',
    badgeBorder: isCarpenter ? 'rgba(245, 158, 11, 0.4)' : 'rgba(254, 215, 170, 0.4)',
    badgeText: isCarpenter ? '#fde68a' : '#ffedd5',
    title: isCarpenter ? 'Woodenzon Artisan Guild' : 'Woodenzon Craft Living',
    subtitle: isCarpenter ? 'Master Craftsmen Workshop Portal' : 'Customer Living & Shopping Portal',
    perks: isCarpenter ? [
      '🛠️ Master Craftsman Verification',
      '💼 Direct Client Inquiries',
      '⚡ 0% Platform Commission'
    ] : [
      '✨ 10% Off First Order',
      '🛡️ 10-Yr Solid Teak Warranty',
      '🚚 Free White-Glove Delivery'
    ]
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.72)',
        backdropFilter: 'blur(8px)',
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '480px',
          background: '#ffffff',
          borderRadius: '24px',
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255,255,255,0.2)',
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '92vh',
          fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
        }}
      >
        {/* ================= SLEEK ATTRACTIVE HEADER ================= */}
        <div
          style={{
            background: theme.gradient,
            color: '#ffffff',
            padding: '24px 24px 20px',
            position: 'relative',
            borderBottom: '1px solid rgba(255,255,255,0.1)'
          }}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close Dialog"
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              background: 'rgba(255, 255, 255, 0.15)',
              border: 'none',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              cursor: 'pointer',
              transition: 'background 0.2s ease'
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)')}
            onMouseOut={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)')}
          >
            <FiX size={16} />
          </button>

          {/* Header Title & Subtitle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '14px',
                background: 'rgba(255, 255, 255, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.4rem'
              }}
            >
              {isCarpenter ? '🪚' : '🌲'}
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 900, letterSpacing: '-0.02em', color: '#ffffff' }}>
                {theme.title}
              </h2>
              <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.85)', fontWeight: 500 }}>
                {theme.subtitle}
              </p>
            </div>
          </div>

          {/* Attractive Role Feature Highlights (No cross links) */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {theme.perks.map((perk, idx) => (
              <div
                key={idx}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '4px 10px',
                  borderRadius: '16px',
                  background: theme.badgeBg,
                  border: `1px solid ${theme.badgeBorder}`,
                  color: theme.badgeText,
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  letterSpacing: '0.01em'
                }}
              >
                {perk}
              </div>
            ))}
          </div>
        </div>

        {/* ================= TABS: SIGN IN vs SIGN UP ================= */}
        <div style={{ display: 'flex', background: '#fafaf9', borderBottom: '1.5px solid #f1f5f9' }}>
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setLoginError('');
            }}
            style={{
              flex: 1,
              padding: '13px 10px',
              border: 'none',
              background: mode === 'login' ? '#ffffff' : 'transparent',
              fontWeight: mode === 'login' ? 900 : 600,
              color: mode === 'login' ? theme.primary : '#64748b',
              fontSize: '0.88rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              borderBottom: mode === 'login' ? `3px solid ${theme.primary}` : '3px solid transparent',
              transition: 'all 0.2s ease'
            }}
          >
            <FiUser size={15} /> Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setSignupStep(1);
              setSignupError('');
            }}
            style={{
              flex: 1,
              padding: '13px 10px',
              border: 'none',
              background: mode === 'signup' ? '#ffffff' : 'transparent',
              fontWeight: mode === 'signup' ? 900 : 600,
              color: mode === 'signup' ? theme.primary : '#64748b',
              fontSize: '0.88rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              borderBottom: mode === 'signup' ? `3px solid ${theme.primary}` : '3px solid transparent',
              transition: 'all 0.2s ease'
            }}
          >
            <FiSend size={15} /> Sign Up (Email OTP)
          </button>
        </div>

        {/* ================= MODAL BODY ================= */}
        <div style={{ padding: '22px 24px', maxHeight: '70vh', overflowY: 'auto' }}>

          {/* ==================================================== */}
          {/* ================= MODE 1: SIGN IN ================== */}
          {/* ==================================================== */}
          {mode === 'login' && (
            <div>
              {loginError && (
                <div
                  style={{
                    background: '#fee2e2',
                    border: '1px solid #fca5a5',
                    color: '#b91c1c',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    fontSize: '0.825rem',
                    fontWeight: 600,
                    marginBottom: '16px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px'
                  }}
                >
                  <FiAlertCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{loginError}</span>
                </div>
              )}

              {/* Google Social Fast Sign In */}
              <button
                type="button"
                onClick={handleGoogleAuth}
                disabled={googleLoading}
                style={{
                  width: '100%',
                  padding: '11px 16px',
                  borderRadius: '12px',
                  border: '1.5px solid #e2e8f0',
                  background: '#ffffff',
                  color: '#1e293b',
                  fontWeight: 700,
                  fontSize: '0.875rem',
                  cursor: googleLoading ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                  transition: 'all 0.2s ease',
                  marginBottom: '14px'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = '#f8fafc';
                  e.currentTarget.style.borderColor = '#cbd5e1';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = '#ffffff';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                }}
              >
                <GoogleIcon />
                <span>{googleLoading ? 'Signing in with Google...' : `Continue with Google as ${isCarpenter ? 'Artisan' : 'Customer'}`}</span>
              </button>

              {/* Divider */}
              <div style={{ display: 'flex', alignItems: 'center', margin: '14px 0', gap: '10px' }}>
                <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }} />
                <span style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>or sign in with password</span>
                <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }} />
              </div>

              {/* Credentials Sign In Form */}
              <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155' }}>
                    {isCarpenter ? 'Artisan Username or Email' : 'Username or Email'}
                  </label>
                  <div style={{ position: 'relative', marginTop: '4px' }}>
                    <FiMail style={{ position: 'absolute', left: '12px', top: '12px', color: '#94a3b8' }} size={16} />
                    <input
                      type="text"
                      placeholder={isCarpenter ? "e.g. artisan_john or artisan@example.com" : "e.g. john_doe or john@example.com"}
                      value={loginForm.username}
                      onChange={(e) => {
                        setLoginForm({ ...loginForm, username: e.target.value });
                        if (loginError) setLoginError('');
                      }}
                      required
                      style={{
                        width: '100%',
                        padding: '10px 12px 10px 38px',
                        borderRadius: '10px',
                        border: '1px solid #cbd5e1',
                        fontSize: '0.875rem',
                        outline: 'none',
                        transition: 'border 0.2s'
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155' }}>Password</label>
                    <a
                      href="/forgot-password"
                      onClick={(e) => {
                        e.preventDefault();
                        onClose();
                        window.location.href = '/forgot-password';
                      }}
                      style={{ fontSize: '0.75rem', color: theme.primary, textDecoration: 'none', fontWeight: 700 }}
                    >
                      Forgot Password?
                    </a>
                  </div>
                  <div style={{ position: 'relative', marginTop: '4px' }}>
                    <FiLock style={{ position: 'absolute', left: '12px', top: '12px', color: '#94a3b8' }} size={16} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={loginForm.password}
                      onChange={(e) => {
                        setLoginForm({ ...loginForm, password: e.target.value });
                        if (loginError) setLoginError('');
                      }}
                      required
                      style={{
                        width: '100%',
                        padding: '10px 38px 10px 38px',
                        borderRadius: '10px',
                        border: '1px solid #cbd5e1',
                        fontSize: '0.875rem',
                        outline: 'none'
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: 'absolute',
                        right: '12px',
                        top: '10px',
                        background: 'none',
                        border: 'none',
                        color: '#94a3b8',
                        cursor: 'pointer',
                        padding: '2px'
                      }}
                    >
                      {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                    </button>
                  </div>
                </div>

                {/* Remember Me Checkbox */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input
                    type="checkbox"
                    id="rememberMe"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    style={{ accentColor: theme.primary, cursor: 'pointer' }}
                  />
                  <label htmlFor="rememberMe" style={{ fontSize: '0.78rem', color: '#64748b', cursor: 'pointer', fontWeight: 500 }}>
                    Keep me signed in on this device
                  </label>
                </div>

                {/* Submit Sign In Button */}
                <button
                  type="submit"
                  disabled={loginLoading}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '12px',
                    border: 'none',
                    background: loginLoading ? '#94a3b8' : theme.gradient,
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: '0.92rem',
                    cursor: loginLoading ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    marginTop: '4px',
                    boxShadow: '0 4px 14px rgba(0,0,0,0.15)'
                  }}
                >
                  {loginLoading ? 'Authenticating...' : `Sign In to ${isCarpenter ? 'Artisan Guild' : 'Customer Account'}`}
                  {!loginLoading && <FiArrowRight size={16} />}
                </button>
              </form>

              {/* Bottom Quick Switch */}
              <div style={{ textAlign: 'center', margin: '18px 0 6px', borderTop: '1px solid #f1f5f9', paddingTop: '14px' }}>
                <span style={{ fontSize: '0.825rem', color: '#64748b' }}>
                  {isCarpenter ? 'New craftsperson or workshop? ' : "Don't have a customer account? "}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setSignupStep(1);
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: theme.primary,
                    fontWeight: 800,
                    fontSize: '0.825rem',
                    cursor: 'pointer',
                    padding: 0
                  }}
                >
                  {isCarpenter ? 'Join Artisan Guild →' : 'Sign Up with Email OTP →'}
                </button>
              </div>
            </div>
          )}

          {/* ==================================================== */}
          {/* ================= MODE 2: SIGN UP ================== */}
          {/* ==================================================== */}
          {mode === 'signup' && (
            <div>
              {signupError && (
                <div
                  style={{
                    background: '#fee2e2',
                    border: '1px solid #fca5a5',
                    color: '#b91c1c',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    fontSize: '0.825rem',
                    fontWeight: 600,
                    marginBottom: '14px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px'
                  }}
                >
                  <FiAlertCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{signupError}</span>
                </div>
              )}

              {signupSuccess && (
                <div
                  style={{
                    background: '#dcfce7',
                    border: '1px solid #86efac',
                    color: '#166534',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    fontSize: '0.825rem',
                    fontWeight: 600,
                    marginBottom: '14px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px'
                  }}
                >
                  <FiCheckCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{signupSuccess}</span>
                </div>
              )}

              {/* ---------------- STEP 1: REGISTRATION DETAILS ---------------- */}
              {signupStep === 1 && (
                <div>
                  {/* Google Social Fast Registration (Customers Only, Removed for Artisan as per requirements) */}
                  {!isCarpenter && (
                    <>
                      <button
                        type="button"
                        onClick={handleGoogleAuth}
                        disabled={googleLoading}
                        style={{
                          width: '100%',
                          padding: '10px 16px',
                          borderRadius: '12px',
                          border: '1.5px solid #e2e8f0',
                          background: '#ffffff',
                          color: '#1e293b',
                          fontWeight: 700,
                          fontSize: '0.85rem',
                          cursor: googleLoading ? 'not-allowed' : 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '10px',
                          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                          marginBottom: '14px'
                        }}
                      >
                        <GoogleIcon />
                        <span>{googleLoading ? 'Connecting Google...' : 'Fast Sign Up with Google'}</span>
                      </button>

                      <div style={{ display: 'flex', alignItems: 'center', margin: '12px 0', gap: '10px' }}>
                        <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }} />
                        <span style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>or register with email otp</span>
                        <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }} />
                      </div>
                    </>
                  )}

                  <form onSubmit={handleSendSignupOTP} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>

                    {/* Artisan Specific Studio / Shop Fields */}
                    {isCarpenter && (
                      <div style={{ background: '#fef3c7', padding: '12px', borderRadius: '12px', border: '1px solid #fde68a', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#92400e', fontWeight: 800, fontSize: '0.8rem' }}>
                          <FiTool size={14} /> Artisan Workshop Details
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '8px' }}>
                          <div>
                            <label style={{ fontSize: '0.72rem', fontWeight: 700, color: '#78350f' }}>Workshop / Studio Name *</label>
                            <input
                              type="text"
                              placeholder="e.g. Royal Teak Crafts"
                              value={signupForm.shop_name}
                              onChange={(e) => setSignupForm({ ...signupForm, shop_name: e.target.value })}
                              style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #d97706', fontSize: '0.8rem', outline: 'none', background: '#fff', marginTop: '2px' }}
                            />
                          </div>
                          <div>
                            <label style={{ fontSize: '0.72rem', fontWeight: 700, color: '#78350f' }}>Experience *</label>
                            <select
                              value={signupForm.experience_years}
                              onChange={(e) => setSignupForm({ ...signupForm, experience_years: e.target.value })}
                              style={{ width: '100%', padding: '7px 8px', borderRadius: '8px', border: '1px solid #d97706', fontSize: '0.8rem', outline: 'none', background: '#fff', marginTop: '2px' }}
                            >
                              <option value="0">0-1 Year (Apprentice / Beginner)</option>
                              <option value="1">1-3 Years</option>
                              <option value="3">3-5 Years</option>
                              <option value="5">5-10 Years</option>
                              <option value="10">10+ Master Craftsman</option>
                            </select>
                          </div>
                        </div>

                        <div style={{ gridColumn: '1 / -1' }}>
                          <label style={{ fontSize: '0.72rem', fontWeight: 700, color: '#78350f', display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '6px' }}>
                            🪚 Primary Craft Skills
                            <span style={{ fontSize: '0.68rem', fontWeight: 600, background: '#fef3c7', color: '#92400e', padding: '1px 7px', borderRadius: '10px', border: '1px solid #fde68a' }}>
                              {(signupForm.craft_skills || []).length} selected
                            </span>
                          </label>
                          <p style={{ fontSize: '0.68rem', color: '#a16207', margin: '0 0 8px', fontStyle: 'italic' }}>Tap to pick all your craft specialties (multi-select)</p>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                            {ALL_CRAFT_SKILLS.map(skill => {
                              const selected = (signupForm.craft_skills || []).includes(skill);
                              return (
                                <button
                                  key={skill}
                                  type="button"
                                  onClick={() => handleModalSkillToggle(skill)}
                                  style={{
                                    padding: '5px 11px',
                                    borderRadius: '18px',
                                    border: selected ? '2px solid #92400e' : '1.5px solid #d97706',
                                    background: selected ? 'linear-gradient(135deg, #92400e, #b45309)' : '#fffbeb',
                                    color: selected ? '#ffffff' : '#78350f',
                                    fontSize: '0.72rem',
                                    fontWeight: selected ? 700 : 500,
                                    cursor: 'pointer',
                                    transition: 'all 0.15s ease',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '4px',
                                    boxShadow: selected ? '0 2px 6px rgba(146,64,14,0.35)' : 'none',
                                    transform: selected ? 'translateY(-1px)' : 'none',
                                  }}
                                >
                                  {selected ? '✓ ' : ''}{skill}
                                </button>
                              );
                            })}
                          </div>
                          {(signupForm.craft_skills || []).length === 0 && (
                            <p style={{ fontSize: '0.68rem', color: '#dc2626', marginTop: '4px' }}>Please select at least one craft skill.</p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Full Name */}
                    <div>
                      <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155' }}>
                        {isCarpenter ? 'Master Artisan Full Name *' : 'Full Name *'}
                      </label>
                      <div style={{ position: 'relative', marginTop: '4px' }}>
                        <FiUser style={{ position: 'absolute', left: '12px', top: '11px', color: '#94a3b8' }} size={15} />
                        <input
                          type="text"
                          placeholder="e.g. John Doe"
                          value={signupForm.name}
                          onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
                          required
                          style={{ width: '100%', padding: '9px 12px 9px 36px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', outline: 'none' }}
                        />
                      </div>
                    </div>

                    {/* Username and Phone */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                      <div>
                        <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155' }}>Username *</label>
                        <input
                          type="text"
                          placeholder={isCarpenter ? "e.g. artisan_john" : "e.g. john_doe"}
                          value={signupForm.username}
                          onChange={(e) => setSignupForm({ ...signupForm, username: e.target.value })}
                          required
                          style={{ width: '100%', padding: '9px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', outline: 'none', marginTop: '4px' }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155' }}>Phone / WhatsApp *</label>
                        <input
                          type="text"
                          placeholder="e.g. +91 98765 43210"
                          value={signupForm.phone}
                          onChange={(e) => setSignupForm({ ...signupForm, phone: e.target.value })}
                          required
                          style={{ width: '100%', padding: '9px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', outline: 'none', marginTop: '4px' }}
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155' }}>
                        Email Address (OTP Verification Sent Here) *
                      </label>
                      <div style={{ position: 'relative', marginTop: '4px' }}>
                        <FiMail style={{ position: 'absolute', left: '12px', top: '11px', color: '#94a3b8' }} size={15} />
                        <input
                          type="email"
                          placeholder={isCarpenter ? "e.g. artisan@example.com" : "e.g. john@example.com"}
                          value={signupForm.email}
                          onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                          required
                          style={{ width: '100%', padding: '9px 12px 9px 36px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', outline: 'none' }}
                        />
                      </div>
                    </div>

                    {/* Password & Confirm (Customer Only) */}
                    {!isCarpenter ? (
                      <>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                          <div>
                            <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155' }}>Password (min 8) *</label>
                            <input
                              type="password"
                              placeholder="Create password"
                              value={signupForm.password}
                              onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                              required
                              style={{ width: '100%', padding: '9px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', outline: 'none', marginTop: '4px' }}
                            />
                          </div>

                          <div>
                            <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155' }}>Confirm Password *</label>
                            <input
                              type="password"
                              placeholder="Confirm password"
                              value={signupForm.password_confirm}
                              onChange={(e) => setSignupForm({ ...signupForm, password_confirm: e.target.value })}
                              required
                              style={{ width: '100%', padding: '9px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', outline: 'none', marginTop: '4px' }}
                            />
                          </div>
                        </div>

                        {/* Password Strength Indicator */}
                        {signupForm.password && (
                          <div style={{ background: '#f8fafc', padding: '6px 10px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#64748b', marginBottom: '3px' }}>
                              <span>Password Strength:</span>
                              <span style={{ fontWeight: 700, color: pwdStrength.color }}>{pwdStrength.text}</span>
                            </div>
                            <div style={{ height: '4px', background: '#e2e8f0', borderRadius: '2px', overflow: 'hidden' }}>
                              <div style={{ width: `${pwdStrength.score}%`, height: '100%', background: pwdStrength.color, transition: 'all 0.3s' }} />
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <div style={{ background: '#fef3c7', border: '1px dashed #d97706', borderRadius: '8px', padding: '10px 12px', fontSize: '0.75rem', color: '#92400e', lineHeight: 1.4 }}>
                        <strong>🔐 Password Policy for Artisans:</strong> Passwords are not set during registration. Once your workshop documents & location are verified by the owner, a secure system-generated password will be sent to your email.
                      </div>
                    )}

                    {/* Referral Code (Optional for customer) */}
                    {!isCarpenter && (
                      <div>
                        <label style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b' }}>Referral Code (Optional - Get ₹150 Bonus)</label>
                        <input
                          type="text"
                          placeholder="e.g. WD-JOHN-9A4B"
                          value={signupForm.referral_code}
                          onChange={(e) => setSignupForm({ ...signupForm, referral_code: e.target.value })}
                          style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', outline: 'none', marginTop: '3px' }}
                        />
                      </div>
                    )}

                    {/* Send OTP Submit Button */}
                    <button
                      type="submit"
                      disabled={signupLoading}
                      style={{
                        width: '100%',
                        padding: '12px',
                        borderRadius: '12px',
                        border: 'none',
                        background: signupLoading ? '#94a3b8' : theme.gradient,
                        color: '#ffffff',
                        fontWeight: 800,
                        fontSize: '0.92rem',
                        cursor: signupLoading ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        marginTop: '4px',
                        boxShadow: '0 4px 14px rgba(0,0,0,0.15)'
                      }}
                    >
                      {signupLoading ? 'Sending Verification Code...' : 'Send 6-Digit Email OTP →'}
                    </button>
                  </form>
                </div>
              )}

              {/* ---------------- STEP 2: LIVE 6-DIGIT OTP VERIFICATION ---------------- */}
              {signupStep === 2 && (
                <form onSubmit={handleVerifySignupOTP} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ textAlign: 'center', padding: '10px 0' }}>
                    <div
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '50%',
                        background: '#dcfce7',
                        color: '#16a34a',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 12px',
                        fontSize: '1.5rem'
                      }}
                    >
                      ✉️
                    </div>
                    <h3 style={{ margin: '0 0 6px', fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>
                      Verify Your Email Address
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.825rem', color: '#64748b' }}>
                      We sent a 6-digit security OTP to <strong>{signupForm.email}</strong>
                    </p>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 800, color: '#334155', display: 'block', textAlign: 'center', marginBottom: '8px' }}>
                      Enter 6-Digit OTP Code
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      placeholder="------"
                      value={signupForm.otp}
                      onChange={(e) => setSignupForm({ ...signupForm, otp: e.target.value.replace(/[^0-9]/g, '') })}
                      required
                      style={{
                        width: '100%',
                        padding: '14px',
                        borderRadius: '12px',
                        border: '2px solid #8B4513',
                        fontSize: '1.8rem',
                        fontWeight: 900,
                        textAlign: 'center',
                        letterSpacing: '12px',
                        outline: 'none',
                        background: '#fafaf9'
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={signupLoading}
                    style={{
                      width: '100%',
                      padding: '13px',
                      borderRadius: '12px',
                      border: 'none',
                      background: signupLoading ? '#94a3b8' : theme.gradient,
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '0.95rem',
                      cursor: signupLoading ? 'not-allowed' : 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      boxShadow: '0 4px 14px rgba(0,0,0,0.15)'
                    }}
                  >
                    {signupLoading ? 'Verifying OTP...' : isCarpenter ? 'Verify OTP & Continue to Documents →' : 'Verify & Create Customer Account'}
                    {!signupLoading && <FiCheckCircle size={18} />}
                  </button>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
                    <button
                      type="button"
                      onClick={() => setSignupStep(1)}
                      style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}
                    >
                      <FiArrowLeft size={14} /> Back to Edit Info
                    </button>

                    <button
                      type="button"
                      disabled={resendCooldown > 0}
                      onClick={handleResendOTP}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: resendCooldown > 0 ? '#94a3b8' : theme.primary,
                        cursor: resendCooldown > 0 ? 'not-allowed' : 'pointer',
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <FiRefreshCw size={13} className={resendCooldown > 0 ? '' : 'hover-spin'} />
                      {resendCooldown > 0 ? `Resend code in ${resendCooldown}s` : 'Resend OTP Code'}
                    </button>
                  </div>
                </form>
              )}

              {/* ---------------- STEP 3: MASTER CRAFTSMAN DOCUMENT UPLOAD & LOCATION ---------------- */}
              {signupStep === 3 && isCarpenter && (
                <div>
                  <div style={{ background: '#fef3c7', padding: '12px 14px', borderRadius: '12px', border: '1px solid #fde68a', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <FiShield size={22} style={{ color: '#b45309', flexShrink: 0 }} />
                    <div style={{ fontSize: '0.8rem', color: '#78350f' }}>
                      <strong>Email verified!</strong> Please provide your workshop location and identity documents for Admin Master Craftsman verification.
                    </div>
                  </div>

                  {docError && (
                    <div style={{ background: '#fee2e2', border: '1px solid #fca5a5', color: '#b91c1c', padding: '10px', borderRadius: '10px', fontSize: '0.8rem', fontWeight: 600, marginBottom: '12px' }}>
                      {docError}
                    </div>
                  )}

                  <form onSubmit={handleArtisanVerificationSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {/* Workshop Location */}
                    <div>
                      <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <FiMapPin size={14} style={{ color: '#b45309' }} /> Workshop / Studio Street Address *
                      </label>
                      <textarea
                        rows={2}
                        placeholder="e.g. Plot No. 42, Woodcraft Complex, Industrial Estate, MG Road"
                        value={docForm.shop_address}
                        onChange={(e) => setDocForm({ ...docForm, shop_address: e.target.value })}
                        required
                        style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem', outline: 'none', marginTop: '4px', resize: 'vertical' }}
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '0.72rem', fontWeight: 700, color: '#475569' }}>City *</label>
                        <input
                          type="text"
                          placeholder="e.g. Hyderabad"
                          value={docForm.city}
                          onChange={(e) => setDocForm({ ...docForm, city: e.target.value })}
                          required
                          style={{ width: '100%', padding: '7px 8px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', outline: 'none', marginTop: '2px' }}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.72rem', fontWeight: 700, color: '#475569' }}>State *</label>
                        <input
                          type="text"
                          placeholder="e.g. Telangana"
                          value={docForm.state}
                          onChange={(e) => setDocForm({ ...docForm, state: e.target.value })}
                          required
                          style={{ width: '100%', padding: '7px 8px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', outline: 'none', marginTop: '2px' }}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.72rem', fontWeight: 700, color: '#475569' }}>Pincode *</label>
                        <input
                          type="text"
                          placeholder="500081"
                          value={docForm.pincode}
                          onChange={(e) => setDocForm({ ...docForm, pincode: e.target.value })}
                          required
                          style={{ width: '100%', padding: '7px 8px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', outline: 'none', marginTop: '2px' }}
                        />
                      </div>
                    </div>

                    {/* Google Maps Location Link with GPS Button */}
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155' }}>
                          Workshop Google Maps / GPS Pinpoint *
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            if (!navigator.geolocation) return;
                            navigator.geolocation.getCurrentPosition((pos) => {
                              const lat = pos.coords.latitude.toFixed(6);
                              const lng = pos.coords.longitude.toFixed(6);
                              setDocForm(prev => ({ ...prev, google_map_location: `https://maps.google.com/?q=${lat},${lng}` }));
                            });
                          }}
                          style={{
                            background: '#8B4513',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '6px',
                            padding: '3px 8px',
                            fontSize: '0.7rem',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          📍 Detect Live GPS
                        </button>
                      </div>
                      <input
                        type="text"
                        placeholder="e.g. https://maps.google.com/?q=17.3850,78.4867"
                        value={docForm.google_map_location}
                        onChange={(e) => setDocForm({ ...docForm, google_map_location: e.target.value })}
                        required
                        style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', outline: 'none' }}
                      />
                    </div>

                    {/* Document Uploads Grid */}
                    <div style={{ background: '#fafaf9', padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#78350f', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        📄 Mandatory Proof Documents (JPG, PNG, PDF)
                      </span>

                      {/* Shop Photo */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem' }}>
                        <span style={{ fontWeight: 600, color: '#334155', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <FiImage size={13} style={{ color: '#b45309' }} /> 1. Workshop Photo *:
                        </span>
                        <label style={{ background: docForm.shop_photo ? '#dcfce7' : '#fff', border: docForm.shop_photo ? '1px solid #86efac' : '1px solid #cbd5e1', color: docForm.shop_photo ? '#166534' : '#475569', padding: '4px 10px', borderRadius: '6px', cursor: 'pointer', fontWeight: 700, fontSize: '0.72rem' }}>
                          {docForm.shop_photo ? `✓ ${docForm.shop_photo.name.slice(0, 14)}...` : '+ Choose Photo'}
                          <input type="file" accept="image/*" onChange={(e) => setDocForm({ ...docForm, shop_photo: e.target.files[0] })} style={{ display: 'none' }} />
                        </label>
                      </div>

                      {/* Aadhar Card */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem' }}>
                        <span style={{ fontWeight: 600, color: '#334155', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <FiFileText size={13} style={{ color: '#b45309' }} /> 2. Aadhaar Card Proof *:
                        </span>
                        <label style={{ background: docForm.aadhar_card ? '#dcfce7' : '#fff', border: docForm.aadhar_card ? '1px solid #86efac' : '1px solid #cbd5e1', color: docForm.aadhar_card ? '#166534' : '#475569', padding: '4px 10px', borderRadius: '6px', cursor: 'pointer', fontWeight: 700, fontSize: '0.72rem' }}>
                          {docForm.aadhar_card ? `✓ ${docForm.aadhar_card.name.slice(0, 14)}...` : '+ Choose Aadhaar'}
                          <input type="file" accept=".pdf,image/*" onChange={(e) => setDocForm({ ...docForm, aadhar_card: e.target.files[0] })} style={{ display: 'none' }} />
                        </label>
                      </div>

                      {/* PAN Card */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem' }}>
                        <span style={{ fontWeight: 600, color: '#334155', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <FiFileText size={13} style={{ color: '#b45309' }} /> 3. PAN Card Proof *:
                        </span>
                        <label style={{ background: docForm.pan_card ? '#dcfce7' : '#fff', border: docForm.pan_card ? '1px solid #86efac' : '1px solid #cbd5e1', color: docForm.pan_card ? '#166534' : '#475569', padding: '4px 10px', borderRadius: '6px', cursor: 'pointer', fontWeight: 700, fontSize: '0.72rem' }}>
                          {docForm.pan_card ? `✓ ${docForm.pan_card.name.slice(0, 14)}...` : '+ Choose PAN'}
                          <input type="file" accept=".pdf,image/*" onChange={(e) => setDocForm({ ...docForm, pan_card: e.target.files[0] })} style={{ display: 'none' }} />
                        </label>
                      </div>

                      {/* Experience Certificate */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem' }}>
                        <span style={{ fontWeight: 600, color: '#334155', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <FiAward size={13} style={{ color: '#b45309' }} /> 4. Experience / Trade Proof *:
                        </span>
                        <label style={{ background: docForm.experience_certificate ? '#dcfce7' : '#fff', border: docForm.experience_certificate ? '1px solid #86efac' : '1px solid #cbd5e1', color: docForm.experience_certificate ? '#166534' : '#475569', padding: '4px 10px', borderRadius: '6px', cursor: 'pointer', fontWeight: 700, fontSize: '0.72rem' }}>
                          {docForm.experience_certificate ? `✓ ${docForm.experience_certificate.name.slice(0, 14)}...` : '+ Choose Certificate'}
                          <input type="file" accept=".pdf,image/*" onChange={(e) => setDocForm({ ...docForm, experience_certificate: e.target.files[0] })} style={{ display: 'none' }} />
                        </label>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={docLoading}
                      style={{
                        width: '100%',
                        padding: '13px',
                        borderRadius: '12px',
                        border: 'none',
                        background: docLoading ? '#94a3b8' : 'linear-gradient(135deg, #1c1917 0%, #78350f 60%, #b45309 100%)',
                        color: '#ffffff',
                        fontWeight: 800,
                        fontSize: '0.92rem',
                        cursor: docLoading ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        marginTop: '6px',
                        boxShadow: '0 4px 14px rgba(0,0,0,0.15)'
                      }}
                    >
                      {docLoading ? 'Uploading & Dispatching to Owner...' : 'Submit Verification for Owner Approval →'}
                      {!docLoading && <FiUploadCloud size={17} />}
                    </button>
                  </form>
                </div>
              )}

              {/* ---------------- STEP 4: SUBMISSION SUCCESS SCREEN ---------------- */}
              {signupStep === 4 && (
                <div style={{ textAlign: 'center', padding: '16px 8px' }}>
                  <div
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      background: '#dcfce7',
                      color: '#16a34a',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 16px',
                      fontSize: '2rem'
                    }}
                  >
                    🎉
                  </div>
                  <h3 style={{ margin: '0 0 8px', fontSize: '1.25rem', fontWeight: 900, color: '#166534' }}>
                    Application Submitted for Owner Review!
                  </h3>
                  <p style={{ margin: '0 0 16px', fontSize: '0.85rem', color: '#475569', lineHeight: 1.5 }}>
                    Your workshop details, location pinpoint, and verification documents have been dispatched to the platform owner for review.
                  </p>

                  <div style={{ background: '#fdf8f4', border: '1.5px dashed #fed7aa', borderRadius: '12px', padding: '14px', marginBottom: '20px', textAlign: 'left', fontSize: '0.8rem', color: '#78350f' }}>
                    <div style={{ fontWeight: 800, marginBottom: '6px' }}>🔐 System-Generated Password Policy:</div>
                    <div style={{ marginBottom: '4px' }}>• You do not need to create a password now.</div>
                    <div style={{ marginBottom: '4px' }}>• Once the platform owner approves your workshop documents, a secure <strong>system-generated password</strong> will be emailed directly to <strong>{signupForm.email}</strong>.</div>
                    <div>• Use that password to sign in at the Artisan Portal and unlock your verified badge.</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setSignupStep(1);
                      onClose();
                    }}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '12px',
                      border: 'none',
                      background: theme.gradient,
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '0.9rem',
                      cursor: 'pointer'
                    }}
                  >
                    Close Window
                  </button>
                </div>
              )}

              {/* Bottom Quick Switch */}
              <div style={{ textAlign: 'center', margin: '18px 0 6px', borderTop: '1px solid #f1f5f9', paddingTop: '14px' }}>
                <span style={{ fontSize: '0.825rem', color: '#64748b' }}>Already have an account? </span>
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: theme.primary,
                    fontWeight: 800,
                    fontSize: '0.825rem',
                    cursor: 'pointer',
                    padding: 0
                  }}
                >
                  Sign In instead →
                </button>
              </div>
            </div>
          )}

        </div>

        {/* ================= FOOTER TRUST BADGE ================= */}
        <div
          style={{
            background: '#fafaf9',
            padding: '12px 24px',
            borderTop: '1px solid #f1f5f9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            fontSize: '0.72rem',
            color: '#64748b',
            fontWeight: 600
          }}
        >
          <FiShield size={14} style={{ color: '#16a34a' }} />
          <span>256-Bit Bank-Grade SSL Encryption & OTP Protection</span>
        </div>
      </div>
    </div>
  );
}

export default AuthModal;
