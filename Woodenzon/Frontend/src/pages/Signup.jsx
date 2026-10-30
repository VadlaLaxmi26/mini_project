import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import { authAPI, usersAPI } from '../services/api';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Lock,
  Phone,
  Award,
  FileText,
  Check,
  ShieldAlert,
  Sparkles,
  MapPin,
  UploadCloud,
  Compass,
  Building2,
  FileBadge,
  RefreshCw,
  RotateCcw,
  Zap,
  CheckCircle2,
  FileCheck2
} from 'lucide-react';

function Signup() {
  const [userType, setUserType] = useState('carpenter'); // Default to 'carpenter' for artisan onboarding
  const [step, setStep] = useState(1); // 1: Info, 2: OTP, 3: Mandatory Documents & GPS (Carpenter), 4: Pending Owner Review (Carpenter)

  // Registration basic form data
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    password_confirm: '',
    first_name: '',
    last_name: '',
    phone: '',
    referral_code_applied: new URLSearchParams(window.location.search).get('ref') || '',
    // Carpenter profile fields
    business_name: '',
    craft_specialty: 'Solid Teak & Rosewood Furniture',
    craft_skills: [],
    experience_years: '8',
    // OTP
    otp: ''
  });

  // Step 3 Carpenter Mandatory Documents & Location Form Data
  const [docData, setDocData] = useState({
    shop_address: '',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500081',
    google_map_location: '',
    shop_photo: null,
    aadhar_card: null,
    pan_card: null,
    experience_certificate: null
  });

  const [registeredUser, setRegisteredUser] = useState(null);
  const [gpsDetecting, setGpsDetecting] = useState(false);
  const [gpsSuccess, setGpsSuccess] = useState(false);
  const [docDemoLoaded, setDocDemoLoaded] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  // All available craft skills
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

  const handleSkillToggle = (skill) => {
    setFormData(prev => {
      const current = prev.craft_skills || [];
      if (current.includes(skill)) {
        return { ...prev, craft_skills: current.filter(s => s !== skill) };
      } else {
        return { ...prev, craft_skills: [...current, skill] };
      }
    });
  };

  const handleClearForm = () => {
    setFormData({
      username: '',
      email: '',
      password: '',
      password_confirm: '',
      first_name: '',
      last_name: '',
      phone: '',
      referral_code_applied: '',
      business_name: '',
      craft_specialty: 'Solid Teak & Rosewood Furniture',
      craft_skills: [],
      experience_years: '8',
      otp: ''
    });
    setError('');
    setSuccess('');
  };

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // Cooldown timer for resend OTP
  useEffect(() => {
    let timer;
    if (resendCooldown > 0) {
      timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDocChange = (e) => {
    const { name, value, files } = e.target;
    setDocData(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleUserTypeChange = (type) => {
    setUserType(type);
    setStep(1);
    setError('');
    setSuccess('');
  };

  // GPS Live Pinpoint Detection
  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser. Please paste your Google Maps link manually.');
      return;
    }
    setGpsDetecting(true);
    setError('');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude.toFixed(6);
        const lng = position.coords.longitude.toFixed(6);
        const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
        setDocData(prev => ({
          ...prev,
          google_map_location: mapsUrl
        }));
        setGpsDetecting(false);
        setGpsSuccess(true);
        setSuccess(`📍 Live GPS Pinpoint Detected: ${lat}, ${lng}`);
      },
      (err) => {
        console.warn('Geolocation error:', err);
        setGpsDetecting(false);
        setError('Unable to retrieve your live GPS location. Please type your Google Maps link or Workshop address.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  // Validation for Step 1
  const validateStep1 = () => {
    setError('');
    if (!formData.first_name.trim()) {
      setError('First name is required.');
      return false;
    }
    if (!formData.username.trim()) {
      setError('Username is required.');
      return false;
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (!formData.phone.trim() || formData.phone.replace(/[^0-9]/g, '').length < 10) {
      setError('Please enter a valid 10-digit mobile/WhatsApp phone number.');
      return false;
    }

    // Carpenter specific validations
    if (userType === 'carpenter') {
      if (!formData.business_name.trim()) {
        setError('Workshop / Business Name is required for Artisan Partners.');
        return false;
      }
    }

    // Customer specific validations (requires password upfront)
    if (userType === 'customer') {
      if (!formData.password || formData.password.length < 8) {
        setError('Password must be at least 8 characters long.');
        return false;
      }
      if (formData.password !== formData.password_confirm) {
        setError('Passwords do not match.');
        return false;
      }
    }

    return true;
  };

  // Handle Send OTP (Step 1 -> Step 2)
  const handleSendOTP = async (e) => {
    e.preventDefault();
    if (!validateStep1()) return;

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const otpResponse = await authAPI.sendOTP({
        email: formData.email.trim().toLowerCase(),
        purpose: 'registration'
      });

      const devOtp = otpResponse.data?.debug_otp;
      if (devOtp) {
        setSuccess(`${otpResponse.data.message || 'OTP sent!'} (Dev Code: ${devOtp})`);
        setFormData(prev => ({ ...prev, otp: devOtp }));
      } else {
        setSuccess(otpResponse.data?.message || `6-Digit OTP verification code sent to ${formData.email}`);
      }
      setStep(2);
      setResendCooldown(60);
    } catch (err) {
      let errorMsg = err.response?.data?.error || err.message || 'Failed to send OTP code. Please check email address.';
      if (typeof errorMsg === 'object') errorMsg = Object.values(errorMsg).join(' ');
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Handle Verify OTP & Register (Step 2 -> Step 3 for Carpenter, or Login for Customer)
  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.otp || formData.otp.trim().length !== 6) {
      setError('Please enter the 6-digit OTP code sent to your email.');
      return;
    }

    setLoading(true);
    try {
      // Verify OTP
      await authAPI.verifyOTP({
        email: formData.email.trim().toLowerCase(),
        otp_code: formData.otp.trim(),
        purpose: 'registration'
      });

      // Complete Registration
      // Build combined craft specialty string from multi-select
      const selectedSkills = formData.craft_skills && formData.craft_skills.length > 0
        ? formData.craft_skills.join(', ')
        : formData.craft_specialty;

      const regResponse = await authAPI.register({
        username: formData.username.trim().toLowerCase(),
        email: formData.email.trim().toLowerCase(),
        password: userType === 'customer' ? formData.password : undefined,
        password_confirm: userType === 'customer' ? formData.password_confirm : undefined,
        first_name: formData.first_name.trim(),
        last_name: formData.last_name.trim(),
        role: userType,
        phone: formData.phone.trim(),
        shop_name: userType === 'carpenter' ? (formData.business_name || `${formData.first_name}'s Workshop`) : undefined,
        craft_specialty: userType === 'carpenter' ? selectedSkills : undefined,
        experience_years: userType === 'carpenter' ? (parseInt(formData.experience_years, 10) || 0) : undefined,
        referral_code_applied: formData.referral_code_applied || undefined
      });

      const user = regResponse.data?.user;
      setRegisteredUser(user);

      if (userType === 'carpenter') {
        // Direct transition to Step 3: Mandatory Document Upload & Location
        setSuccess('✅ Email verified! Please upload your mandatory workshop documents and location details.');
        setStep(3);
      } else {
        // Customer: Auto-login
        setSuccess('Registration successful! Logging you in...');
        const loginResponse = await authAPI.login({
          username: formData.username,
          password: formData.password
        });
        login(loginResponse.data.user, loginResponse.data.access);

        // Check for checkout return
        const searchParams = new URLSearchParams(window.location.search);
        if (searchParams.get('redirect') === 'checkout' || sessionStorage.getItem('checkout_redirect') === 'true') {
          sessionStorage.removeItem('checkout_redirect');
          localStorage.setItem('woodenzon_reopen_cart', 'true');
          navigate('/shop');
          return;
        }
        navigate('/dashboard/customer');
      }
    } catch (err) {
      let errorMsg = err.response?.data?.error || err.message || 'OTP verification or registration failed. Please try again.';
      if (typeof errorMsg === 'object') errorMsg = Object.values(errorMsg).join(' ');
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Handle Resend OTP
  const handleResendOTP = async () => {
    if (resendCooldown > 0) return;
    setError('');
    setOtpLoading(true);
    try {
      const otpResponse = await authAPI.sendOTP({
        email: formData.email.trim().toLowerCase(),
        purpose: 'registration'
      });
      const devOtp = otpResponse.data?.debug_otp;
      if (devOtp) {
        setSuccess(`OTP resent! (Dev Code: ${devOtp})`);
        setFormData(prev => ({ ...prev, otp: devOtp }));
      } else {
        setSuccess('A fresh 6-digit OTP has been sent to your email.');
      }
      setResendCooldown(60);
    } catch (err) {
      setError('Failed to resend OTP. Please try again in a moment.');
    } finally {
      setOtpLoading(false);
    }
  };

  // Handle Step 3: Mandatory Document Upload & Location Submission
  const handleSubmitDocuments = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validations
    if (!docData.shop_address.trim()) {
      setError('Please provide your workshop street address or locality.');
      return;
    }
    if (!docData.city.trim() || !docData.pincode.trim()) {
      setError('City and Pincode are mandatory.');
      return;
    }
    if (!docData.google_map_location.trim()) {
      setError('Please provide your Workshop Google Maps Link or click "📍 Detect Live GPS Coordinates".');
      return;
    }
    if (!docData.shop_photo) {
      setError('Workshop / Shopfront Photo is mandatory.');
      return;
    }
    if (!docData.aadhar_card) {
      setError('Aadhaar Card ID Proof is mandatory.');
      return;
    }
    if (!docData.pan_card) {
      setError('PAN Card proof is mandatory.');
      return;
    }
    if (!docData.experience_certificate) {
      setError('Experience Certificate / Craft Trade Proof is mandatory.');
      return;
    }

    setLoading(true);
    try {
      const formPayload = new FormData();
      if (registeredUser?.id) formPayload.append('user_id', registeredUser.id);
      formPayload.append('username', formData.username);
      formPayload.append('email', formData.email);
      formPayload.append('shop_name', formData.business_name || `${formData.first_name}'s Workshop`);
      formPayload.append('craft_specialty', formData.craft_specialty);
      formPayload.append('experience_years', formData.experience_years);
      formPayload.append('shop_address', docData.shop_address);
      formPayload.append('city', docData.city);
      formPayload.append('state', docData.state);
      formPayload.append('pincode', docData.pincode);
      formPayload.append('google_map_location', docData.google_map_location);

      formPayload.append('shop_photo', docData.shop_photo);
      formPayload.append('aadhar_card', docData.aadhar_card);
      formPayload.append('pan_card', docData.pan_card);
      formPayload.append('experience_certificate', docData.experience_certificate);

      await usersAPI.submitArtisanVerification(formPayload);

      setSuccess('🎉 Master Craftsman documents & workshop location submitted successfully!');
      setStep(4);
    } catch (err) {
      let errorMsg = err.response?.data?.error || err.message || 'Failed to submit documents. Please check file formats and try again.';
      if (typeof errorMsg === 'object') errorMsg = Object.values(errorMsg).join(' ');
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Reset all and start new application
  const handleResetAll = () => {
    setStep(1);
    handleClearForm();
    setDocData({
      shop_address: '',
      city: 'Hyderabad',
      state: 'Telangana',
      pincode: '500081',
      google_map_location: '',
      shop_photo: null,
      aadhar_card: null,
      pan_card: null,
      experience_certificate: null
    });
    setRegisteredUser(null);
    setDocDemoLoaded(false);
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
            <h1 className="showcase-title">Empowering Craftsmen, Building Masterpieces.</h1>
            <p className="showcase-subtitle">
              Join our exclusive guild of certified master woodworkers and artisans. Direct customer orders, verified guild badge, and 0% platform commission.
            </p>
          </motion.div>

          <div className="feature-list">
            <motion.div
              className="feature-item"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="feature-icon-wrapper">👑</div>
              <div className="feature-info">
                <h4>Certified Master Guild Badge</h4>
                <p>Gain client trust with authentic verification of your workshop and trade credentials.</p>
              </div>
            </motion.div>

            <motion.div
              className="feature-item"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <div className="feature-icon-wrapper">📍</div>
              <div className="feature-info">
                <h4>Workshop Google Maps Pinpoint</h4>
                <p>Connect with local customers and receive direct walk-in and bespoke consultation leads.</p>
              </div>
            </motion.div>

            <motion.div
              className="feature-item"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <div className="feature-icon-wrapper">🔐</div>
              <div className="feature-info">
                <h4>Owner-Vetted Security</h4>
                <p>Account passwords are securely generated and emailed upon verified workshop approval.</p>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="showcase-footer">
          <p>© {new Date().getFullYear()} Woodenzon Inc. Solid Hardwood & Artisan Platform.</p>
        </div>
      </div>

      {/* Right Panel: Form Wizard */}
      <div className="form-panel">
        <div className="form-container-card">
          <div className="form-header">
            <h2>
              {step === 1 && (userType === 'carpenter' ? 'Artisan Partner Registration' : 'Customer Sign Up')}
              {step === 2 && 'Email OTP Verification'}
              {step === 3 && 'Upload Workshop Documents & Location'}
              {step === 4 && 'Registration Under Review'}
            </h2>
            <p>
              {step === 1 && (userType === 'carpenter' ? 'Register your workshop profile to join the Master Craftsman Guild' : 'Create your customer account to explore handcrafted hardwood collections')}
              {step === 2 && `Enter the 6-digit confirmation code dispatched to ${formData.email}`}
              {step === 3 && 'Mandatory ID proofs and workshop GPS location required for owner approval'}
              {step === 4 && 'Your application has been submitted to the platform owner for review'}
            </p>
          </div>

          {/* User Type Switcher (Only on Step 1) */}
          {step === 1 && (
            <div className="toggle-container">
              <button
                type="button"
                className={`toggle-btn ${userType === 'customer' ? 'active' : ''}`}
                onClick={() => handleUserTypeChange('customer')}
              >
                {userType === 'customer' && (
                  <motion.div
                    layoutId="active-toggle"
                    className="toggle-active-bg"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
                <span className="toggle-icon">👤</span>
                <span className="toggle-label">Customer</span>
              </button>
              <button
                type="button"
                className={`toggle-btn ${userType === 'carpenter' ? 'active' : ''}`}
                onClick={() => handleUserTypeChange('carpenter')}
              >
                {userType === 'carpenter' && (
                  <motion.div
                    layoutId="active-toggle"
                    className="toggle-active-bg"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
                <span className="toggle-icon">🪵</span>
                <span className="toggle-label">Artisan Partner</span>
              </button>
            </div>
          )}

          {/* Step Progression Tracker */}
          {userType === 'carpenter' && (
            <div className="artisan-step-tracker">
              <div className={`artisan-step-item ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
                <div className="step-circle">{step > 1 ? <Check size={13} /> : '1'}</div>
                <span>Profile</span>
              </div>
              <div className={`artisan-step-line ${step >= 2 ? 'active' : ''}`} />
              <div className={`artisan-step-item ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
                <div className="step-circle">{step > 2 ? <Check size={13} /> : '2'}</div>
                <span>OTP Verify</span>
              </div>
              <div className={`artisan-step-line ${step >= 3 ? 'active' : ''}`} />
              <div className={`artisan-step-item ${step >= 3 ? 'active' : ''} ${step > 3 ? 'completed' : ''}`}>
                <div className="step-circle">{step > 3 ? <Check size={13} /> : '3'}</div>
                <span>Docs & GPS</span>
              </div>
              <div className={`artisan-step-line ${step >= 4 ? 'active' : ''}`} />
              <div className={`artisan-step-item ${step === 4 ? 'active' : ''}`}>
                <div className="step-circle">4</div>
                <span>Approval</span>
              </div>
            </div>
          )}

          {/* Alerts */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="alert alert-error"
            >
              <ShieldAlert size={18} />
              <span>{typeof error === 'object' ? Object.values(error).join(' ') : error}</span>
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

          {/* ================= STEP 1: BASIC INFORMATION ================= */}
          {step === 1 && (
            <form onSubmit={handleSendOTP} className="auth-form-flow">
              <div className="form-scroll-container">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="first_name">First Name *</label>
                    <div className="input-wrapper">
                      <User className="input-icon" size={18} />
                      <input
                        type="text"
                        id="first_name"
                        name="first_name"
                        value={formData.first_name}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Rajesh"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="last_name">Last Name</label>
                    <div className="input-wrapper">
                      <User className="input-icon" size={18} />
                      <input
                        type="text"
                        id="last_name"
                        name="last_name"
                        value={formData.last_name}
                        onChange={handleChange}
                        placeholder="e.g. Sharma"
                      />
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="username">Username *</label>
                    <div className="input-wrapper">
                      <User className="input-icon" size={18} />
                      <input
                        type="text"
                        id="username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                        placeholder="e.g. rajesh_crafts"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Mobile / WhatsApp *</label>
                    <div className="input-wrapper">
                      <Phone className="input-icon" size={18} />
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Registered Email Address *</label>
                  <div className="input-wrapper">
                    <Mail className="input-icon" size={18} />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="e.g. rajesh@artisanwood.com"
                    />
                  </div>
                </div>

                {/* Carpenter specific fields */}
                {userType === 'carpenter' && (
                  <>
                    <div className="form-group">
                      <label htmlFor="business_name">Workshop / Business Name *</label>
                      <div className="input-wrapper">
                        <Building2 className="input-icon" size={18} />
                        <input
                          type="text"
                          id="business_name"
                          name="business_name"
                          value={formData.business_name}
                          onChange={handleChange}
                          required
                          placeholder="e.g. Sri Balaji Teak Woodcrafts"
                        />
                      </div>
                    </div>

                    {/* Multi-Select Craft Skills */}
                    <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                        <Zap size={15} style={{ color: '#8B4513' }} />
                        Primary Craft Skills *
                        <span style={{ fontSize: '0.72rem', fontWeight: 500, color: '#8B4513', background: '#fef3c7', padding: '1px 7px', borderRadius: '10px', border: '1px solid #fde68a' }}>
                          {(formData.craft_skills || []).length} selected
                        </span>
                      </label>
                      <p style={{ fontSize: '0.72rem', color: '#78716c', margin: '0 0 10px', fontStyle: 'italic' }}>
                        Click to select all the woodcraft skills you specialise in (select multiple)
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {ALL_CRAFT_SKILLS.map(skill => {
                          const selected = (formData.craft_skills || []).includes(skill);
                          return (
                            <button
                              key={skill}
                              type="button"
                              onClick={() => handleSkillToggle(skill)}
                              style={{
                                padding: '6px 13px',
                                borderRadius: '20px',
                                border: selected ? '2px solid #8B4513' : '1.5px solid #d6d3d1',
                                background: selected ? 'linear-gradient(135deg, #8B4513, #A0522D)' : '#fafaf9',
                                color: selected ? '#ffffff' : '#57534e',
                                fontSize: '0.78rem',
                                fontWeight: selected ? 700 : 500,
                                cursor: 'pointer',
                                transition: 'all 0.18s ease',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '5px',
                                boxShadow: selected ? '0 2px 8px rgba(139,69,19,0.3)' : 'none',
                                transform: selected ? 'translateY(-1px)' : 'none',
                              }}
                            >
                              {selected && <CheckCircle2 size={13} />}
                              {skill}
                            </button>
                          );
                        })}
                      </div>
                      {(formData.craft_skills || []).length === 0 && (
                        <p style={{ fontSize: '0.74rem', color: '#ef4444', marginTop: '6px' }}>Please select at least one craft skill.</p>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="experience_years">Years of Experience *</label>
                      <div className="input-wrapper">
                        <Award className="input-icon" size={18} />
                        <input
                          type="number"
                          id="experience_years"
                          name="experience_years"
                          value={formData.experience_years}
                          onChange={handleChange}
                          required
                          min="0"
                          placeholder="e.g. 8"
                        />
                      </div>
                    </div>

                    {/* Prominent Artisan Partner Password Notice */}
                    <div className="password-policy-notice">
                      <div className="notice-icon">🔐</div>
                      <div className="notice-text">
                        <strong>Password Policy for Artisan Partners:</strong>
                        <p>You do not create a password during signup. After you verify your email with OTP and upload your mandatory workshop documents & location, your application goes to the Platform Owner. Once approved, a secure <strong>system-generated password</strong> will be emailed to you.</p>
                      </div>
                    </div>
                  </>
                )}

                {/* Customer Password fields */}
                {userType === 'customer' && (
                  <>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="password">Password *</label>
                        <div className="input-wrapper">
                          <Lock className="input-icon" size={18} />
                          <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            placeholder="Min 8 characters"
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label htmlFor="password_confirm">Confirm Password *</label>
                        <div className="input-wrapper">
                          <Lock className="input-icon" size={18} />
                          <input
                            type="password"
                            id="password_confirm"
                            name="password_confirm"
                            value={formData.password_confirm}
                            onChange={handleChange}
                            required
                            placeholder="Confirm password"
                          />
                        </div>
                      </div>
                    </div>
                  </>
                )}

                <div className="form-group">
                  <label htmlFor="referral_code_applied">Referral Code (Optional)</label>
                  <div className="input-wrapper">
                    <FileText className="input-icon" size={18} />
                    <input
                      type="text"
                      id="referral_code_applied"
                      name="referral_code_applied"
                      value={formData.referral_code_applied}
                      onChange={handleChange}
                      placeholder="e.g. WD-GUILD-500"
                    />
                  </div>
                </div>
              </div>

              <div className="action-buttons-group" style={{ marginTop: '16px' }}>
                <button
                  type="submit"
                  className="btn btn-primary btn-block"
                  disabled={loading}
                >
                  {loading ? 'Sending OTP Verification Code...' : 'Send OTP Verification Code →'}
                </button>
              </div>
            </form>
          )}

          {/* ================= STEP 2: OTP VERIFICATION ================= */}
          {step === 2 && (
            <form onSubmit={handleVerifyOTP} className="auth-form-flow">
              <div className="otp-section animate-fade-in">
                <div className="otp-mail-badge">📧</div>
                <h3>Verify Email Address</h3>
                <p>We've dispatched a 6-digit confirmation code to <strong>{formData.email}</strong></p>

                <div className="form-group text-center" style={{ width: '100%', margin: '20px 0' }}>
                  <label htmlFor="otp" style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Enter 6-Digit Code</label>
                  <input
                    type="text"
                    id="otp"
                    name="otp"
                    value={formData.otp}
                    onChange={handleChange}
                    required
                    placeholder="------"
                    className="otp-input-field"
                    maxLength={6}
                    autoFocus
                  />
                </div>

                <div className="otp-actions" style={{ width: '100%' }}>
                  <button
                    type="submit"
                    className="btn btn-primary btn-block"
                    disabled={loading}
                  >
                    {loading ? 'Verifying Code...' : (userType === 'carpenter' ? 'Verify OTP & Proceed to Documents →' : 'Verify & Complete Sign Up →')}
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary btn-block"
                    onClick={handleResendOTP}
                    disabled={otpLoading || resendCooldown > 0}
                  >
                    {otpLoading ? 'Resending...' : (resendCooldown > 0 ? `Resend Code in ${resendCooldown}s` : 'Resend Verification Code')}
                  </button>

                  <button
                    type="button"
                    className="btn btn-text btn-block"
                    onClick={() => setStep(1)}
                  >
                    ← Edit Profile Information
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* ================= STEP 3: CARPENTER MANDATORY DOCUMENTS & LOCATION ================= */}
          {step === 3 && userType === 'carpenter' && (
            <form onSubmit={handleSubmitDocuments} className="auth-form-flow">
              <div className="mandatory-banner">
                <FileBadge size={20} className="mandatory-icon" />
                <div>
                  <strong>Mandatory Documents & Workshop Location</strong>
                  <p>All fields below are required. The store owner will inspect your ID proofs and workshop location before activating your Master Craftsman credentials.</p>
                </div>
              </div>

              <div className="form-scroll-container" style={{ maxHeight: '420px', overflowY: 'auto', paddingRight: '6px' }}>

                {/* 1. Workshop Address */}
                <div className="section-divider-title">
                  <span>🏢 Workshop Location Details</span>
                </div>

                <div className="form-group">
                  <label htmlFor="shop_address">Workshop Street Address / Landmark *</label>
                  <div className="input-wrapper">
                    <MapPin className="input-icon" size={18} />
                    <input
                      type="text"
                      id="shop_address"
                      name="shop_address"
                      value={docData.shop_address}
                      onChange={handleDocChange}
                      required
                      placeholder="Plot No. 42, Timber Market Road, Near Woodcraft Hub"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="city">City *</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={docData.city}
                      onChange={handleDocChange}
                      required
                      placeholder="e.g. Hyderabad"
                      className="custom-text-input"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="state">State *</label>
                    <input
                      type="text"
                      id="state"
                      name="state"
                      value={docData.state}
                      onChange={handleDocChange}
                      required
                      placeholder="e.g. Telangana"
                      className="custom-text-input"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="pincode">Pincode *</label>
                    <input
                      type="text"
                      id="pincode"
                      name="pincode"
                      value={docData.pincode}
                      onChange={handleDocChange}
                      required
                      placeholder="500001"
                      className="custom-text-input"
                    />
                  </div>
                </div>

                {/* GPS Pinpoint Button + Google Maps URL */}
                <div className="form-group">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <label htmlFor="google_map_location" style={{ fontWeight: 700 }}>Workshop Google Maps Link / GPS Pinpoint *</label>
                    <button
                      type="button"
                      onClick={handleDetectLocation}
                      disabled={gpsDetecting}
                      className="gps-btn"
                    >
                      {gpsDetecting ? <RefreshCw size={14} className="spin" /> : <Compass size={14} />}
                      {gpsDetecting ? 'Detecting...' : (gpsSuccess ? '📍 GPS Coordinates Detected' : '📍 Detect Live GPS')}
                    </button>
                  </div>
                  <div className="input-wrapper">
                    <MapPin className="input-icon" size={18} />
                    <input
                      type="text"
                      id="google_map_location"
                      name="google_map_location"
                      value={docData.google_map_location}
                      onChange={handleDocChange}
                      required
                      placeholder="https://maps.google.com/?q=17.3850,78.4867"
                    />
                  </div>
                  <small style={{ color: '#8C7B70', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>
                    Click "Detect Live GPS" while standing at your workshop, or paste a Google Maps Share link.
                  </small>
                </div>

                {/* 2. Mandatory Document Uploads */}
                <div className="section-divider-title" style={{ marginTop: '20px' }}>
                  <span>🗂️ Mandatory Verification Documents</span>
                </div>

                {/* Shop Photo */}
                <div className="doc-upload-card">
                  <div className="doc-upload-info">
                    <div className="doc-icon-badge">🏢</div>
                    <div>
                      <strong>1. Workshop / Shopfront Photo *</strong>
                      <p>Clear photograph of your workshop front, worktable, or machinery</p>
                    </div>
                  </div>
                  <div className="file-upload-wrapper">
                    <input
                      type="file"
                      id="shop_photo"
                      name="shop_photo"
                      accept="image/*"
                      onChange={handleDocChange}
                      required={!docData.shop_photo}
                      className="file-input"
                    />
                    <div className={`file-upload-label ${docData.shop_photo ? 'has-file' : ''}`}>
                      {docData.shop_photo ? (
                        <>
                          <CheckCircle2 size={16} color="#16a34a" />
                          <span className="file-name-text">{docData.shop_photo.name}</span>
                        </>
                      ) : (
                        <>
                          <UploadCloud size={16} />
                          <span>Choose Workshop Photo (JPG, PNG)</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Aadhaar Card */}
                <div className="doc-upload-card">
                  <div className="doc-upload-info">
                    <div className="doc-icon-badge">🪪</div>
                    <div>
                      <strong>2. Aadhaar Card ID Proof *</strong>
                      <p>Government of India Aadhaar Card (Front/Back)</p>
                    </div>
                  </div>
                  <div className="file-upload-wrapper">
                    <input
                      type="file"
                      id="aadhar_card"
                      name="aadhar_card"
                      accept=".jpg,.jpeg,.png,.pdf"
                      onChange={handleDocChange}
                      required={!docData.aadhar_card}
                      className="file-input"
                    />
                    <div className={`file-upload-label ${docData.aadhar_card ? 'has-file' : ''}`}>
                      {docData.aadhar_card ? (
                        <>
                          <CheckCircle2 size={16} color="#16a34a" />
                          <span className="file-name-text">{docData.aadhar_card.name}</span>
                        </>
                      ) : (
                        <>
                          <UploadCloud size={16} />
                          <span>Choose Aadhaar Card (PDF, JPG, PNG)</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* PAN Card */}
                <div className="doc-upload-card">
                  <div className="doc-upload-info">
                    <div className="doc-icon-badge">💳</div>
                    <div>
                      <strong>3. PAN Card Document *</strong>
                      <p>Income tax PAN card proof for business/individual</p>
                    </div>
                  </div>
                  <div className="file-upload-wrapper">
                    <input
                      type="file"
                      id="pan_card"
                      name="pan_card"
                      accept=".jpg,.jpeg,.png,.pdf"
                      onChange={handleDocChange}
                      required={!docData.pan_card}
                      className="file-input"
                    />
                    <div className={`file-upload-label ${docData.pan_card ? 'has-file' : ''}`}>
                      {docData.pan_card ? (
                        <>
                          <CheckCircle2 size={16} color="#16a34a" />
                          <span className="file-name-text">{docData.pan_card.name}</span>
                        </>
                      ) : (
                        <>
                          <UploadCloud size={16} />
                          <span>Choose PAN Card (PDF, JPG, PNG)</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Experience Certificate / Trade Proof */}
                <div className="doc-upload-card">
                  <div className="doc-upload-info">
                    <div className="doc-icon-badge">📜</div>
                    <div>
                      <strong>4. Experience Certificate / Trade Proof *</strong>
                      <p>Trade proof, guild membership, past client invoice, or woodworking portfolio</p>
                    </div>
                  </div>
                  <div className="file-upload-wrapper">
                    <input
                      type="file"
                      id="experience_certificate"
                      name="experience_certificate"
                      accept=".jpg,.jpeg,.png,.pdf"
                      onChange={handleDocChange}
                      required={!docData.experience_certificate}
                      className="file-input"
                    />
                    <div className={`file-upload-label ${docData.experience_certificate ? 'has-file' : ''}`}>
                      {docData.experience_certificate ? (
                        <>
                          <CheckCircle2 size={16} color="#16a34a" />
                          <span className="file-name-text">{docData.experience_certificate.name}</span>
                        </>
                      ) : (
                        <>
                          <UploadCloud size={16} />
                          <span>Choose Experience / Trade Proof (PDF, JPG, PNG)</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

              </div>

              <div className="action-buttons-group" style={{ marginTop: '20px' }}>
                <button
                  type="submit"
                  className="btn btn-primary btn-block"
                  disabled={loading}
                >
                  {loading ? 'Submitting Workshop Documents & Location...' : 'Submit Documents for Owner Approval →'}
                </button>
              </div>
            </form>
          )}

          {/* ================= STEP 4: CARPENTER PENDING OWNER REVIEW ================= */}
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="pending-review-screen"
            >
              <div className="status-celebrate-badge">👑</div>
              <h3 className="status-title">Application Submitted for Owner Review!</h3>
              <p className="status-subtitle">
                Thank you for applying to the <strong>Woodenzon Artisan Guild</strong>. Your documents and workshop pinpoint have been submitted to the platform owner.
              </p>

              <div className="summary-card">
                <div className="summary-row">
                  <span className="summary-label">Workshop Name:</span>
                  <span className="summary-value">{formData.business_name || `${formData.first_name}'s Workshop`}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Registered Email:</span>
                  <span className="summary-value">{formData.email}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Username:</span>
                  <span className="summary-value">{formData.username}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Verification Status:</span>
                  <span className="summary-value status-badge-pending">⏳ Pending Owner Review</span>
                </div>
              </div>

              <div className="next-steps-guide">
                <h4>What Happens Next?</h4>
                <div className="step-item">
                  <span className="step-num">1</span>
                  <p>Our platform owner reviews your uploaded ID documents and workshop location.</p>
                </div>
                <div className="step-item">
                  <span className="step-num">2</span>
                  <p>Upon approval, a <strong>system-generated secure password</strong> will be emailed directly to <strong>{formData.email}</strong>.</p>
                </div>
                <div className="step-item">
                  <span className="step-num">3</span>
                  <p>Sign in at the Artisan Portal using your generated password to activate your verified guild profile and receive direct orders.</p>
                </div>
              </div>

              <div className="pending-actions">
                <Link to="/" className="btn btn-primary btn-block">
                  🪵 Return to Marketplace Home
                </Link>
                <Link to="/login-carpenter" className="btn btn-secondary btn-block">
                  🔐 Go to Artisan Login (Upon Email Receipt)
                </Link>
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="btn btn-text btn-block"
                  style={{ marginTop: '8px' }}
                >
                  ✨ Register Another Account / Clear
                </button>
              </div>
            </motion.div>
          )}

          {/* Footer Navigation */}
          {step !== 4 && (
            <div className="auth-footer">
              <p>
                Already have an approved account?{' '}
                <Link to={userType === 'carpenter' ? '/login-carpenter' : '/login'}>
                  Sign in here
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .signup-page-wrapper {
          display: flex;
          min-height: 100vh;
          background: #FAF6F0;
          font-family: 'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        /* Left Showcase Panel */
        .showcase-panel {
          flex: 1;
          background: linear-gradient(135deg, #1C1917 0%, #292524 50%, #44403C 100%);
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 60px 50px;
          color: #FFFFFF;
          overflow: hidden;
        }

        .showcase-bg-shapes .shape {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          z-index: 1;
        }

        .shape-1 {
          width: 400px;
          height: 400px;
          background: rgba(222, 184, 135, 0.15);
          top: -100px;
          left: -100px;
        }

        .shape-2 {
          width: 300px;
          height: 300px;
          background: rgba(139, 69, 19, 0.25);
          bottom: 10%;
          right: -50px;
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
          background: linear-gradient(135deg, #FFF 0%, #DEB887 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .showcase-content {
          position: relative;
          z-index: 2;
          max-width: 520px;
          margin: 40px 0;
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          border-radius: 20px;
          background: rgba(222, 184, 135, 0.15);
          border: 1px solid rgba(222, 184, 135, 0.3);
          color: #DEB887;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 20px;
        }

        .showcase-title {
          font-size: 2.6rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 16px;
          letter-spacing: -0.5px;
        }

        .showcase-subtitle {
          font-size: 1.05rem;
          color: #D6D3D1;
          line-height: 1.6;
          margin-bottom: 40px;
        }

        .feature-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .feature-item {
          display: flex;
          align-items: flex-start;
          gap: 16px;
        }

        .feature-icon-wrapper {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
          flex-shrink: 0;
        }

        .feature-info h4 {
          font-size: 1.05rem;
          font-weight: 600;
          margin-bottom: 4px;
          color: #F5F5F4;
        }

        .feature-info p {
          font-size: 0.88rem;
          color: #A8A29E;
          line-height: 1.4;
          margin: 0;
        }

        .showcase-footer {
          position: relative;
          z-index: 2;
          color: #78716C;
          font-size: 0.85rem;
        }

        /* Right Form Panel */
        .form-panel {
          flex: 1.1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 30px;
          overflow-y: auto;
        }

        .form-container-card {
          width: 100%;
          max-width: 580px;
          background: #FFFFFF;
          border-radius: 24px;
          padding: 36px 32px;
          box-shadow: 0 10px 30px rgba(45, 26, 16, 0.06);
          border: 1px solid #EADFC9;
        }

        .form-header {
          margin-bottom: 20px;
        }

        .form-header h2 {
          font-size: 1.7rem;
          font-weight: 800;
          color: #2D1A10;
          margin-bottom: 6px;
          letter-spacing: -0.5px;
        }

        .form-header p {
          color: #6E5D53;
          font-size: 0.95rem;
          margin: 0;
          line-height: 1.4;
        }

        /* Demo Helper Bar */
        .demo-helper-bar {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }

        .btn-demo-fill {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 8px 14px;
          background: #FEF3C7;
          border: 1px solid #F59E0B;
          color: #92400E;
          font-weight: 700;
          font-size: 0.82rem;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-demo-fill:hover {
          background: #FDE68A;
        }

        .btn-demo-clear {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 8px 12px;
          background: #F1F5F9;
          border: 1px solid #CBD5E1;
          color: #475569;
          font-weight: 600;
          font-size: 0.8rem;
          border-radius: 10px;
          cursor: pointer;
        }

        /* Toggle Button Group */
        .toggle-container {
          display: flex;
          background: #FCFAF7;
          border: 1.5px solid #EADFC9;
          border-radius: 14px;
          padding: 4px;
          margin-bottom: 20px;
          position: relative;
        }

        .toggle-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px;
          border: none;
          background: transparent;
          font-size: 0.95rem;
          font-weight: 600;
          color: #6E5D53;
          border-radius: 10px;
          cursor: pointer;
          position: relative;
          z-index: 2;
          transition: color 0.2s ease;
        }

        .toggle-btn.active {
          color: #8B4513;
        }

        .toggle-active-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: #FFFFFF;
          border-radius: 10px;
          box-shadow: 0 2px 8px rgba(139, 69, 19, 0.1);
          border: 1px solid rgba(139, 69, 19, 0.15);
          z-index: -1;
        }

        /* Artisan Step Tracker */
        .artisan-step-tracker {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 22px;
          padding: 12px 16px;
          background: #FCFAF7;
          border-radius: 14px;
          border: 1px solid #EADFC9;
        }

        .artisan-step-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          font-size: 0.75rem;
          font-weight: 700;
          color: #8C7B70;
        }

        .artisan-step-item.active {
          color: #8B4513;
        }

        .artisan-step-item.completed {
          color: #16A34A;
        }

        .step-circle {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #EADFC9;
          color: #6E5D53;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          font-weight: 800;
        }

        .artisan-step-item.active .step-circle {
          background: #8B4513;
          color: #FFFFFF;
        }

        .artisan-step-item.completed .step-circle {
          background: #16A34A;
          color: #FFFFFF;
        }

        .artisan-step-line {
          flex: 1;
          height: 2px;
          background: #EADFC9;
          margin: 0 8px;
          margin-bottom: 14px;
        }

        .artisan-step-line.active {
          background: #8B4513;
        }

        /* Form Structure */
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .form-group {
          margin-bottom: 16px;
        }

        .form-group label {
          display: block;
          font-size: 0.88rem;
          font-weight: 600;
          color: #2D1A10;
          margin-bottom: 6px;
        }

        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 14px;
          color: #8C7B70;
          pointer-events: none;
        }

        .input-wrapper input, .custom-text-input, .custom-select {
          width: 100%;
          padding: 11px 14px 11px 40px;
          border: 1.5px solid #EADFC9;
          border-radius: 12px;
          font-size: 0.92rem;
          color: #2D1A10;
          background: #FCFAF7;
          transition: all 0.25s ease;
          font-family: inherit;
        }

        .custom-text-input {
          padding: 11px 14px;
        }

        .custom-select {
          padding: 11px 14px;
          cursor: pointer;
        }

        .input-wrapper input:focus, .custom-text-input:focus, .custom-select:focus {
          outline: none;
          border-color: #8B4513;
          background: #FFFFFF;
          box-shadow: 0 0 0 3px rgba(139, 69, 19, 0.1);
        }

        /* Password Policy Notice */
        .password-policy-notice {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          background: #FEF3C7;
          border: 1.5px dashed #D97706;
          border-radius: 12px;
          padding: 14px;
          margin-bottom: 18px;
        }

        .notice-icon {
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        .notice-text strong {
          color: #92400E;
          font-size: 0.9rem;
          display: block;
          margin-bottom: 4px;
        }

        .notice-text p {
          font-size: 0.82rem;
          color: #78350F;
          line-height: 1.45;
          margin: 0;
        }

        /* Mandatory Banner */
        .mandatory-banner {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          background: #EFF6FF;
          border: 1px solid #BFDBFE;
          border-radius: 12px;
          padding: 14px;
          margin-bottom: 16px;
        }

        .mandatory-icon {
          color: #2563EB;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .mandatory-banner strong {
          color: #1E40AF;
          font-size: 0.9rem;
          display: block;
          margin-bottom: 2px;
        }

        .mandatory-banner p {
          font-size: 0.82rem;
          color: #1E3A8A;
          line-height: 1.4;
          margin: 0;
        }

        .section-divider-title {
          font-size: 0.95rem;
          font-weight: 800;
          color: #2D1A10;
          margin-bottom: 12px;
          padding-bottom: 6px;
          border-bottom: 1px solid #EADFC9;
        }

        /* GPS Button */
        .gps-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #8B4513;
          color: #FFFFFF;
          border: none;
          padding: 5px 10px;
          border-radius: 8px;
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .gps-btn:hover {
          background: #6B3410;
        }

        .spin {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          100% { transform: rotate(360deg); }
        }

        /* Doc Upload Card */
        .doc-upload-card {
          background: #FCFAF7;
          border: 1.5px solid #EADFC9;
          border-radius: 14px;
          padding: 14px;
          margin-bottom: 14px;
        }

        .doc-upload-info {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 10px;
        }

        .doc-icon-badge {
          font-size: 1.4rem;
          flex-shrink: 0;
        }

        .doc-upload-info strong {
          font-size: 0.88rem;
          color: #2D1A10;
          display: block;
        }

        .doc-upload-info p {
          font-size: 0.8rem;
          color: #6E5D53;
          margin: 2px 0 0 0;
        }

        /* File Upload */
        .file-upload-wrapper {
          position: relative;
          width: 100%;
        }

        .file-input {
          position: absolute;
          width: 100%;
          height: 100%;
          opacity: 0;
          cursor: pointer;
          z-index: 3;
        }

        .file-upload-label {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px 14px;
          border: 1.5px dashed #8B4513;
          border-radius: 10px;
          background: #FFFFFF;
          color: #8B4513;
          font-weight: 600;
          font-size: 0.85rem;
          transition: all 0.2s ease;
        }

        .file-upload-label.has-file {
          border-style: solid;
          border-color: #16A34A;
          background: #F0FDF4;
          color: #16A34A;
        }

        .file-name-text {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 280px;
        }

        /* Alerts */
        .alert {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 14px;
          border-radius: 12px;
          font-size: 0.88rem;
          margin-bottom: 18px;
          font-weight: 500;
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
          padding: 12px 20px;
          border: none;
          border-radius: 12px;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.25s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          text-decoration: none;
          font-family: inherit;
        }

        .btn-primary {
          background: linear-gradient(135deg, #8B4513 0%, #6B3410 100%);
          color: #FFFFFF;
          box-shadow: 0 4px 14px rgba(139, 69, 19, 0.2);
        }

        .btn-primary:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(139, 69, 19, 0.3);
        }

        .btn-secondary {
          background: #F3ECE2;
          color: #6E5D53;
        }

        .btn-secondary:hover:not(:disabled) {
          background: #EADFC9;
          color: #2D1A10;
        }

        .btn-block {
          width: 100%;
          margin-bottom: 10px;
        }

        .btn-text {
          background: transparent;
          color: #8C7B70;
          font-size: 0.88rem;
        }

        .btn-text:hover {
          color: #8B4513;
          text-decoration: underline;
        }

        /* OTP Input */
        .otp-section {
          text-align: center;
          padding: 10px 0;
        }

        .otp-mail-badge {
          width: 56px;
          height: 56px;
          background: rgba(139, 69, 19, 0.08);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.8rem;
          margin: 0 auto 12px auto;
        }

        .otp-input-field {
          width: 220px;
          text-align: center;
          font-size: 2rem;
          letter-spacing: 8px;
          padding: 10px;
          border: 2px solid #EADFC9;
          border-radius: 12px;
          background: #FCFAF7;
          outline: none;
          font-weight: 800;
          color: #2D1A10;
          margin: 0 auto;
        }

        .otp-input-field:focus {
          border-color: #8B4513;
          background: #FFFFFF;
          box-shadow: 0 0 0 4px rgba(139, 69, 19, 0.08);
        }

        /* Step 4 Confirmation */
        .pending-review-screen {
          text-align: center;
          padding: 10px 0;
        }

        .status-celebrate-badge {
          width: 68px;
          height: 68px;
          background: #FEF3C7;
          border: 2px solid #F59E0B;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.2rem;
          margin: 0 auto 16px auto;
        }

        .status-title {
          font-size: 1.45rem;
          font-weight: 800;
          color: #2D1A10;
          margin-bottom: 8px;
        }

        .status-subtitle {
          color: #6E5D53;
          font-size: 0.92rem;
          line-height: 1.5;
          margin-bottom: 22px;
        }

        .summary-card {
          background: #FCFAF7;
          border: 1.5px solid #EADFC9;
          border-radius: 14px;
          padding: 16px;
          margin-bottom: 22px;
          text-align: left;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 6px 0;
          border-bottom: 1px solid #F3ECE2;
          font-size: 0.88rem;
        }

        .summary-row:last-child {
          border-bottom: none;
        }

        .summary-label {
          color: #6E5D53;
          font-weight: 600;
        }

        .summary-value {
          font-weight: 700;
          color: #2D1A10;
        }

        .status-badge-pending {
          background: #FEF3C7;
          color: #B45309;
          padding: 3px 10px;
          border-radius: 20px;
          font-size: 0.8rem;
          border: 1px solid #FDE68A;
        }

        .next-steps-guide {
          text-align: left;
          background: #FFFFFF;
          border: 1.5px dashed #8B4513;
          border-radius: 14px;
          padding: 16px;
          margin-bottom: 24px;
        }

        .next-steps-guide h4 {
          margin: 0 0 12px 0;
          font-size: 0.95rem;
          color: #8B4513;
          font-weight: 800;
        }

        .step-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 10px;
        }

        .step-item:last-child {
          margin-bottom: 0;
        }

        .step-num {
          width: 20px;
          height: 20px;
          background: #8B4513;
          color: #FFF;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 800;
          flex-shrink: 0;
          margin-top: 1px;
        }

        .step-item p {
          margin: 0;
          font-size: 0.85rem;
          color: #475569;
          line-height: 1.4;
        }

        /* Footer */
        .auth-footer {
          text-align: center;
          margin-top: 20px;
          padding-top: 16px;
          border-top: 1px solid #F3ECE2;
        }

        .auth-footer p {
          color: #6E5D53;
          font-size: 0.92rem;
          margin: 0;
        }

        .auth-footer a {
          color: #8B4513;
          font-weight: 700;
          text-decoration: none;
        }

        .auth-footer a:hover {
          text-decoration: underline;
        }

        /* Responsiveness */
        @media (max-width: 1024px) {
          .showcase-panel {
            display: none;
          }
          .form-panel {
            padding: 30px 16px;
          }
          .form-container-card {
            padding: 24px 20px;
          }
        }

        @media (max-width: 480px) {
          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }
      `}</style>
    </div>
  );
}

export default Signup;
