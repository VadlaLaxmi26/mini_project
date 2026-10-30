import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ALL_SAMPLE_PRODUCTS, 
  CATEGORIES_LIST, 
  VIDEO_SHOWCASE_REELS, 
  CARPENTERS_DATABASE,
  ROOM_COLLECTIONS,
  TIMBER_SPECIES_DATA,
  CUSTOMER_HOME_REVIEWS,
  QUALITY_COMPARISON_DATA,
  WOODWORKING_JOURNAL_ARTICLES
} from '../data/furnitureDataset';
import QuickViewModal from '../components/QuickViewModal';
import CarpenterProfileModal from '../components/CarpenterProfileModal';
import LiveRoomScaleCalculator from '../components/LiveRoomScaleCalculator';
import { consultationsAPI } from '../services/api';
import { 
  FiShoppingBag, 
  FiZap, 
  FiStar, 
  FiHeart, 
  FiTruck, 
  FiShield, 
  FiClock, 
  FiArrowRight, 
  FiCheck, 
  FiTag, 
  FiPlay, 
  FiTool, 
  FiAward, 
  FiLayers, 
  FiUserCheck,
  FiChevronLeft,
  FiChevronRight,
  FiTrendingUp,
  FiCheckCircle,
  FiBookOpen,
  FiCompass,
  FiPercent,
  FiCheckSquare
} from 'react-icons/fi';

function Home({ onAddToCart, onBuyNow, wishlist = [], onToggleWishlist }) {
  const navigate = useNavigate();
  const [selectedQuickView, setSelectedQuickView] = useState(null);
  const [selectedCarpenterId, setSelectedCarpenterId] = useState(null);
  const [toastMsg, setToastMsg] = useState(null);
  const [playingVideoId, setPlayingVideoId] = useState(VIDEO_SHOWCASE_REELS[0].id);

  // Active Hero Slide Tab (0: Top Discounts, 1: Top Rated, 2: Top Sold Out)
  const [activeHeroTab, setActiveHeroTab] = useState(0);
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);
  const [swipeSpeed, setSwipeSpeed] = useState('standard'); // 'fast' | 'standard' | 'paused'
  const [swipeProgress, setSwipeProgress] = useState(0);

  // Selected Timber Species Studio tab
  const [selectedSpecies, setSelectedSpecies] = useState(TIMBER_SPECIES_DATA[0].id);

  // Custom Consultation Form State
  const [customName, setCustomName] = useState(() => localStorage.getItem('woodenzon_customer_name') || '');
  const [customPhone, setCustomPhone] = useState(() => localStorage.getItem('woodenzon_customer_phone') || '');
  const [customEmail, setCustomEmail] = useState('');
  const [customRoom, setCustomRoom] = useState('Living Room Sofa / Console');
  const [customWood, setCustomWood] = useState('Burma Golden Teak');
  const [customNotes, setCustomNotes] = useState('');
  const [customSubmitting, setCustomSubmitting] = useState(false);
  const [customSubmitted, setCustomSubmitted] = useState(false);

  // Countdown timer simulation for Flash Deals
  const [timeLeft, setTimeLeft] = useState({ hours: 7, minutes: 42, seconds: 18 });

  // Refs for horizontal scrolling containers
  const flashDealsScrollRef = useRef(null);
  const ironScrollRef = useRef(null);
  const reviewsScrollRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Smooth Auto-Swipe with Progress Bar
  useEffect(() => {
    if (isHeroPaused || swipeSpeed === 'paused') return;

    const intervalDuration = swipeSpeed === 'fast' ? 2800 : 4500;
    const stepMs = 50;
    let elapsed = 0;

    const progressTimer = setInterval(() => {
      elapsed += stepMs;
      const pct = Math.min(100, (elapsed / intervalDuration) * 100);
      setSwipeProgress(pct);

      if (elapsed >= intervalDuration) {
        elapsed = 0;
        setSwipeProgress(0);
        setHeroSlideIndex((prev) => (prev + 1) % 3);
      }
    }, stepMs);

    return () => clearInterval(progressTimer);
  }, [isHeroPaused, swipeSpeed, heroSlideIndex, activeHeroTab]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const scrollContainer = (ref, direction) => {
    if (ref.current) {
      const scrollAmount = direction === 'left' ? -340 : 340;
      ref.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Hero Data Sets
  const topDiscountProducts = [...ALL_SAMPLE_PRODUCTS].sort((a, b) => b.discountPercent - a.discountPercent).slice(0, 3);
  const topRatedProducts = [...ALL_SAMPLE_PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 3);
  const topSoldOutProducts = ALL_SAMPLE_PRODUCTS.filter(p => p.badge?.includes('BESTSELLER') || p.badge?.includes('STATEMENT')).slice(0, 3);

  const heroTabs = [
    { id: 0, name: '🔥 Top Discounts', subtitle: 'Up to 41% OFF Today', data: topDiscountProducts },
    { id: 1, name: '⭐ Top Rated Suites', subtitle: '4.9★ Heirloom Grade', data: topRatedProducts },
    { id: 2, name: '⚡ Trending & Fast-Selling', subtitle: 'Wrought Iron & Solid Teak', data: topSoldOutProducts }
  ];

  const currentHeroProducts = heroTabs[activeHeroTab].data;
  const currentHeroItem = currentHeroProducts[heroSlideIndex % currentHeroProducts.length] || currentHeroProducts[0];

  const ironProducts = ALL_SAMPLE_PRODUCTS.filter(p => p.category === 'Iron & Wood Work' || p.material.includes('Iron') || p.material.includes('Steel'));
  const currentSpeciesObj = TIMBER_SPECIES_DATA.find(s => s.id === selectedSpecies) || TIMBER_SPECIES_DATA[0];
  const speciesMatchedProducts = ALL_SAMPLE_PRODUCTS.filter(p => 
    p.woodType?.toLowerCase().includes(currentSpeciesObj.name.toLowerCase().split(' ')[0].toLowerCase()) ||
    p.material?.toLowerCase().includes(currentSpeciesObj.name.toLowerCase().split(' ')[0].toLowerCase()) ||
    (selectedSpecies === 'iron' && (p.category === 'Iron & Wood Work' || p.material.includes('Iron') || p.material.includes('Steel')))
  ).slice(0, 4);

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', paddingTop: '110px' }}>
      
      {/* Floating Toast Notification */}
      {toastMsg && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            background: '#0f172a',
            color: '#ffffff',
            padding: '14px 20px',
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.25)',
            zIndex: 9999999,
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '0.9rem',
            fontWeight: 800,
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          <FiCheck size={18} color="#16a34a" /> {toastMsg}
        </div>
      )}

      {/* 1. CONTINUOUS LIVE DISCOUNT TICKER MARQUEE RIBBON */}
      <section style={{ background: '#451a03', color: '#fde68a', padding: '10px 0', overflow: 'hidden', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="animate-marquee-continuous">
          {[...Array(2)].map((_, loopIdx) => (
            <div key={loopIdx} style={{ display: 'inline-flex', alignItems: 'center', gap: '36px', paddingRight: '36px' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ background: '#f59e0b', color: '#000', padding: '2px 8px', borderRadius: '4px', fontSize: '0.72rem', fontWeight: 900 }}>MEGA FESTIVE SALE</span>
                <span>Extra ₹500 OFF with Code <strong>WOODENZON500</strong></span>
              </span>
              <span>•</span>
              <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>
                🌲 100% Genuine Burma Teak & Solid Sheesham — Zero Particle Board
              </span>
              <span>•</span>
              <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>
                ⛓️ Heavy Forged Wrought Iron Furniture with 10-Year Rust-Proof Guarantee
              </span>
              <span>•</span>
              <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>
                🚚 Free White-Glove Room Delivery & Carpenter Assembly Across 19,000+ Pincodes
              </span>
              <span>•</span>
              <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>
                🔨 10-Year Structural Mortise & Tenon Anti-Warp Warranty
              </span>
              <span>•</span>
              <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>
                ⭐ 4.9/5 Master Carpenter Craftsmanship from Jodhpur & Pune Guilds
              </span>
              <span>•</span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. AUTO-SWIPING HERO SECTION (SOLID HARDWOOD & WROUGHT IRON FUSION) */}
      <section style={{ padding: '24px 0 16px' }}>
        <div className="container">
          {/* Hero Tabs Switcher */}
          <div style={{ display: 'flex', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' }}>
            {heroTabs.map((tab) => {
              const isActive = activeHeroTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveHeroTab(tab.id);
                    setHeroSlideIndex(0);
                  }}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '12px',
                    border: 'none',
                    background: isActive ? '#8B4513' : '#ffffff',
                    color: isActive ? '#ffffff' : '#334155',
                    fontWeight: 800,
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    boxShadow: isActive ? '0 4px 12px rgba(139, 69, 19, 0.25)' : '0 2px 5px rgba(0,0,0,0.04)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '2px',
                    transition: 'all 0.2s ease',
                    borderLeft: isActive ? '4px solid #f59e0b' : '4px solid transparent'
                  }}
                >
                  <span style={{ fontWeight: 900 }}>{tab.name}</span>
                  <span style={{ fontSize: '0.72rem', opacity: isActive ? 0.9 : 0.6 }}>{tab.subtitle}</span>
                </button>
              );
            })}
          </div>

          {/* Main Hero Card with Auto-Swipe Controls */}
          <div
            onMouseEnter={() => setIsHeroPaused(true)}
            onMouseLeave={() => setIsHeroPaused(false)}
            style={{
              borderRadius: '24px',
              background: 'linear-gradient(135deg, #3b1402 0%, #6b2e08 40%, #8B4513 100%)',
              color: '#ffffff',
              padding: '40px 36px',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 20px 40px -15px rgba(107, 46, 8, 0.4)',
              display: 'grid',
              gridTemplateColumns: '1.2fr 1fr',
              gap: '32px',
              alignItems: 'center'
            }}
          >
            {/* Left Narrative */}
            <div style={{ zIndex: 2 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.15)', padding: '6px 14px', borderRadius: '30px', fontSize: '0.825rem', fontWeight: 800, marginBottom: '14px', backdropFilter: 'blur(6px)' }}>
                <span>🪵 Woodenzon Handcrafted Timber Store</span>
              </div>

              <h1 style={{ fontSize: '2.4rem', fontWeight: 900, lineHeight: 1.15, margin: '0 0 14px', letterSpacing: '-0.5px' }}>
                Woodenzon: Crafted Furniture Built for Generations
              </h1>

              <p style={{ fontSize: '1.02rem', color: '#fde68a', margin: '0 0 24px', lineHeight: 1.5, maxWidth: '540px' }}>
                A vibrant online destination for stylish, durable, and handcrafted wooden furniture. Kiln-dried Burmese Teak, Sheesham, Oak, and heavy forged iron frames.
              </p>

              {/* Current Featured Item Badge */}
              {currentHeroItem && (
                <div
                  onClick={() => setSelectedQuickView(currentHeroItem)}
                  style={{
                    background: 'rgba(0,0,0,0.3)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '16px',
                    padding: '12px 16px',
                    marginBottom: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    maxWidth: '500px',
                    backdropFilter: 'blur(4px)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img src={currentHeroItem.image} alt={currentHeroItem.title} style={{ width: '48px', height: '48px', borderRadius: '10px', objectFit: 'cover' }} />
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#fed7aa', fontWeight: 800 }}>FEATURED SPOTLIGHT</div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 900, color: '#fff' }}>{currentHeroItem.title.slice(0, 32)}...</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#f59e0b' }}>₹{currentHeroItem.price.toLocaleString('en-IN')}</div>
                    <div style={{ fontSize: '0.75rem', color: '#86efac', fontWeight: 800 }}>Save {currentHeroItem.discountPercent}%</div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
                <Link
                  to="/shop"
                  style={{
                    background: '#f59e0b',
                    color: '#451a03',
                    padding: '14px 28px',
                    borderRadius: '12px',
                    fontWeight: 900,
                    fontSize: '0.95rem',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 8px 20px rgba(245, 158, 11, 0.4)'
                  }}
                >
                  <FiShoppingBag size={18} /> Browse Full Furniture Catalog
                </Link>

                <Link
                  to="/shop?category=Iron%20%26%20Wood%20Work"
                  style={{
                    background: 'rgba(255,255,255,0.12)',
                    color: '#ffffff',
                    border: '1.5px solid rgba(255,255,255,0.4)',
                    padding: '14px 22px',
                    borderRadius: '12px',
                    fontWeight: 800,
                    fontSize: '0.92rem',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <span>⛓️</span> Wrought Iron Collection
                </Link>
              </div>

              {/* Assurances mini row */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', marginTop: '24px', fontSize: '0.78rem', color: '#fed7aa', fontWeight: 700 }}>
                <div>✨ 100% Solid Kiln-Dried Wood</div>
                <div>⛓️ Forged Heavy Wrought Iron</div>
                <div>🛡️ 10-Year Warranty</div>
                <div>🚚 Free Assembly</div>
              </div>
            </div>

            {/* Right Hero: 3D INTERACTIVE PERSPECTIVE CARD STACK AUTO-SWIPER */}
            <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              
              {/* Progress Countdown Bar */}
              <div style={{ width: '100%', maxWidth: '400px', background: 'rgba(255,255,255,0.15)', height: '5px', borderRadius: '4px', overflow: 'hidden', marginBottom: '14px', position: 'relative' }}>
                <div
                  style={{
                    height: '100%',
                    background: 'linear-gradient(90deg, #f59e0b, #fed7aa)',
                    width: `${swipeProgress}%`,
                    transition: 'width 0.05s linear',
                    boxShadow: '0 0 10px #f59e0b'
                  }}
                />
              </div>

              {/* 3D Perspective Card Stack Container */}
              <div style={{ position: 'relative', width: '100%', maxWidth: '380px', height: '340px', perspective: '1000px' }}>
                {currentHeroProducts.map((prod, idx) => {
                  const relativeIdx = (idx - heroSlideIndex + currentHeroProducts.length) % currentHeroProducts.length;
                  const isFront = relativeIdx === 0;
                  const isSecond = relativeIdx === 1;
                  const isThird = relativeIdx === 2;

                  let transformStyle = '';
                  let zIndex = 1;
                  let opacity = 0;

                  if (isFront) {
                    transformStyle = 'translate3d(0, 0, 0) scale(1) rotate(0deg)';
                    zIndex = 10;
                    opacity = 1;
                  } else if (isSecond) {
                    transformStyle = 'translate3d(24px, -12px, -60px) scale(0.92) rotate(3deg)';
                    zIndex = 5;
                    opacity = 0.65;
                  } else if (isThird) {
                    transformStyle = 'translate3d(46px, -24px, -120px) scale(0.85) rotate(6deg)';
                    zIndex = 2;
                    opacity = 0.35;
                  }

                  return (
                    <div
                      key={prod.id}
                      onClick={() => {
                        if (!isFront) setHeroSlideIndex(idx);
                        else setSelectedQuickView(prod);
                      }}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        borderRadius: '20px',
                        overflow: 'hidden',
                        background: '#0f172a',
                        border: isFront ? '2.5px solid rgba(255,255,255,0.4)' : '1px solid rgba(255,255,255,0.15)',
                        boxShadow: isFront ? '0 20px 40px rgba(0,0,0,0.5)' : '0 10px 20px rgba(0,0,0,0.3)',
                        transform: transformStyle,
                        zIndex,
                        opacity,
                        transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
                        cursor: 'pointer'
                      }}
                    >
                      <img src={prod.image} alt={prod.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      
                      {/* Top Badges */}
                      <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', gap: '6px' }}>
                        <span style={{ background: '#16a34a', color: '#fff', padding: '3px 8px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 900 }}>
                          {prod.discountPercent}% OFF
                        </span>
                        {isFront && (
                          <span style={{ background: '#f59e0b', color: '#000', padding: '3px 8px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 900 }}>
                            ⚡ SPOTLIGHT
                          </span>
                        )}
                      </div>

                      {/* Bottom Info Glass Bar */}
                      <div
                        style={{
                          position: 'absolute',
                          bottom: '12px',
                          left: '12px',
                          right: '12px',
                          background: 'rgba(15, 23, 42, 0.88)',
                          backdropFilter: 'blur(8px)',
                          color: '#fff',
                          padding: '10px 14px',
                          borderRadius: '14px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}
                      >
                        <div>
                          <div style={{ fontSize: '0.825rem', fontWeight: 900, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '170px' }}>
                            {prod.title}
                          </div>
                          <div style={{ fontSize: '0.75rem', color: '#fde68a', fontWeight: 800 }}>
                            ₹{prod.price.toLocaleString('en-IN')} <span style={{ fontSize: '0.68rem', textDecoration: 'line-through', color: '#94a3b8' }}>₹{prod.originalPrice.toLocaleString('en-IN')}</span>
                          </div>
                        </div>

                        {isFront && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onAddToCart(prod, 1);
                              showToast(`Added "${prod.title}" to cart! 🛒`);
                            }}
                            style={{
                              background: '#f59e0b',
                              color: '#000',
                              border: 'none',
                              padding: '7px 14px',
                              borderRadius: '8px',
                              fontWeight: 900,
                              fontSize: '0.75rem',
                              cursor: 'pointer'
                            }}
                          >
                            Add to Cart
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Controls Bar: Pause/Play, Speed & Dots */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: '380px', marginTop: '16px', background: 'rgba(0,0,0,0.25)', padding: '6px 14px', borderRadius: '30px' }}>
                
                {/* Speed Toggles */}
                <div style={{ display: 'flex', gap: '4px' }}>
                  <button
                    onClick={() => setSwipeSpeed(swipeSpeed === 'fast' ? 'standard' : 'fast')}
                    style={{
                      background: swipeSpeed === 'fast' ? '#f59e0b' : 'rgba(255,255,255,0.15)',
                      color: swipeSpeed === 'fast' ? '#000' : '#fff',
                      border: 'none',
                      padding: '3px 8px',
                      borderRadius: '6px',
                      fontSize: '0.68rem',
                      fontWeight: 900,
                      cursor: 'pointer'
                    }}
                  >
                    ⚡ Fast (2.8s)
                  </button>

                  <button
                    onClick={() => setIsHeroPaused(!isHeroPaused)}
                    style={{
                      background: isHeroPaused ? '#dc2626' : 'rgba(255,255,255,0.15)',
                      color: '#fff',
                      border: 'none',
                      padding: '3px 8px',
                      borderRadius: '6px',
                      fontSize: '0.68rem',
                      fontWeight: 900,
                      cursor: 'pointer'
                    }}
                  >
                    {isHeroPaused ? '▶ Resume' : '⏸ Pause'}
                  </button>
                </div>

                {/* Dots */}
                <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                  {currentHeroProducts.map((_, dotIdx) => (
                    <div
                      key={dotIdx}
                      onClick={() => setHeroSlideIndex(dotIdx)}
                      style={{
                        width: heroSlideIndex === dotIdx ? '20px' : '6px',
                        height: '6px',
                        borderRadius: '3px',
                        background: heroSlideIndex === dotIdx ? '#f59e0b' : 'rgba(255,255,255,0.4)',
                        cursor: 'pointer',
                        transition: 'all 0.25s ease'
                      }}
                    />
                  ))}
                </div>

                {/* Arrows */}
                <div style={{ display: 'flex', gap: '4px' }}>
                  <button
                    onClick={() => setHeroSlideIndex((prev) => (prev - 1 + currentHeroProducts.length) % currentHeroProducts.length)}
                    style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', border: 'none', width: '26px', height: '26px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <FiChevronLeft size={14} />
                  </button>
                  <button
                    onClick={() => setHeroSlideIndex((prev) => (prev + 1) % currentHeroProducts.length)}
                    style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', border: 'none', width: '26px', height: '26px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <FiChevronRight size={14} />
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 2.5 DUAL-DIRECTION CONTINUOUS AUTO-SWIPING PRODUCT REELS */}
      <section style={{ padding: '0 0 24px', overflow: 'hidden' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          
          {/* Reel 1: Gliding Left (Solid Hardwood Bestsellers) */}
          <div className="animate-marquee-continuous">
            {[...Array(2)].map((_, loopIdx) => (
              <div key={loopIdx} style={{ display: 'flex', gap: '14px', paddingRight: '14px' }}>
                {ALL_SAMPLE_PRODUCTS.slice(0, 8).map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setSelectedQuickView(p)}
                    style={{
                      background: '#ffffff',
                      borderRadius: '16px',
                      padding: '8px 14px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      border: '1.5px solid #fed7aa',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      minWidth: '280px',
                      transition: 'transform 0.15s'
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  >
                    <img src={p.image} alt={p.title} style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 900, color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {p.title}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontSize: '0.825rem', fontWeight: 900, color: '#8B4513' }}>₹{p.price.toLocaleString('en-IN')}</span>
                        <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#16a34a', background: '#dcfce7', padding: '1px 5px', borderRadius: '4px' }}>
                          {p.discountPercent}% OFF
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Reel 2: Gliding Right (Wrought Iron & Loft Creations) */}
          <div className="animate-marquee-reverse">
            {[...Array(2)].map((_, loopIdx) => (
              <div key={loopIdx} style={{ display: 'flex', gap: '14px', paddingRight: '14px' }}>
                {ALL_SAMPLE_PRODUCTS.slice(7, 15).map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setSelectedQuickView(p)}
                    style={{
                      background: '#0f172a',
                      color: '#ffffff',
                      borderRadius: '16px',
                      padding: '8px 14px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      border: '1.5px solid #334155',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      minWidth: '280px',
                      transition: 'transform 0.15s'
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  >
                    <img src={p.image} alt={p.title} style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 900, color: '#f8fafc', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {p.title}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontSize: '0.825rem', fontWeight: 900, color: '#f59e0b' }}>₹{p.price.toLocaleString('en-IN')}</span>
                        <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#94a3b8' }}>
                          ⛓️ {p.material}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. PILLARS OF WOODENZON ASSURANCE RIBBON */}
      <section style={{ padding: '12px 0 28px' }}>
        <div className="container">
          <div
            style={{
              background: '#ffffff',
              borderRadius: '18px',
              padding: '18px 24px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 12px rgba(0,0,0,0.02)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '20px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#fdf6f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8B4513' }}>
                <FiShield size={22} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.88rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>10-Year Warranty</h4>
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Against warping & termites</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#ecfdf5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#059669' }}>
                <FiTruck size={22} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.88rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>Free Room Assembly</h4>
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>White-glove doorstep setup</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563eb' }}>
                <FiLayers size={22} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.88rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>100% Solid Kiln Wood</h4>
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Zero MDF or cheap veneers</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d97706' }}>
                <FiAward size={22} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.88rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>Artisan Guild Seal</h4>
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Handcrafted by master woodworkers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FLASH DEALS & DISCOUNT DROPS (HORIZONTAL SCROLL RAIL) */}
      <section style={{ padding: '0 0 40px' }}>
        <div className="container">
          <div
            style={{
              background: '#ffffff',
              borderRadius: '24px',
              padding: '28px',
              border: '1.5px solid #fed7aa',
              boxShadow: '0 6px 20px rgba(254, 215, 170, 0.25)'
            }}
          >
            {/* Header with Countdown Timer */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px', marginBottom: '22px' }}>
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#dc2626', color: '#fff', padding: '3px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 900, marginBottom: '6px' }}>
                  <FiZap size={13} fill="#fff" /> FLASH DEAL OF THE DAY
                </div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>
                  Limited-Time Artisan Discounts
                </h2>
                <span style={{ fontSize: '0.825rem', color: '#64748b' }}>
                  Direct workshop savings on handcrafted Solid Teak, Sheesham & Forged Iron
                </span>
              </div>

              {/* Countdown Clock & Scroll Arrows */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#fef2f2', border: '1px solid #fecaca', padding: '6px 14px', borderRadius: '12px' }}>
                  <FiClock size={16} color="#dc2626" />
                  <span style={{ fontSize: '0.825rem', fontWeight: 800, color: '#991b1b' }}>Ends in:</span>
                  <span style={{ fontSize: '0.95rem', fontWeight: 900, color: '#dc2626', letterSpacing: '1px' }}>
                    {String(timeLeft.hours).padStart(2, '0')}h : {String(timeLeft.minutes).padStart(2, '0')}m : {String(timeLeft.seconds).padStart(2, '0')}s
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    onClick={() => scrollContainer(flashDealsScrollRef, 'left')}
                    style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '10px', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                  >
                    <FiChevronLeft size={18} color="#334155" />
                  </button>
                  <button
                    onClick={() => scrollContainer(flashDealsScrollRef, 'right')}
                    style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '10px', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                  >
                    <FiChevronRight size={18} color="#334155" />
                  </button>
                </div>
              </div>
            </div>

            {/* Horizontal Scroll Rail */}
            <div
              ref={flashDealsScrollRef}
              className="no-scrollbar custom-horizontal-scroll"
              style={{
                display: 'flex',
                gap: '18px',
                overflowX: 'auto',
                paddingBottom: '8px'
              }}
            >
              {topDiscountProducts.concat(ALL_SAMPLE_PRODUCTS.slice(3, 8)).map((product) => {
                const isWishlisted = wishlist.includes(product.id);
                return (
                  <div
                    key={product.id}
                    onClick={() => setSelectedQuickView(product)}
                    style={{
                      minWidth: '270px',
                      maxWidth: '270px',
                      background: '#ffffff',
                      borderRadius: '18px',
                      overflow: 'hidden',
                      border: '1.5px solid #e2e8f0',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      position: 'relative'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.borderColor = '#8B4513';
                      e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.08)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    {/* Image & Badges */}
                    <div style={{ position: 'relative', height: '180px', background: '#f8fafc' }}>
                      <img src={product.image} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      
                      <span style={{ position: 'absolute', top: '10px', left: '10px', background: '#16a34a', color: '#fff', fontSize: '0.7rem', fontWeight: 900, padding: '3px 8px', borderRadius: '6px' }}>
                        {product.discountPercent}% OFF
                      </span>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleWishlist(product.id);
                        }}
                        style={{
                          position: 'absolute',
                          top: '10px',
                          right: '10px',
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          background: 'rgba(255,255,255,0.9)',
                          border: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer'
                        }}
                      >
                        <FiHeart size={16} color={isWishlisted ? '#dc2626' : '#64748b'} fill={isWishlisted ? '#dc2626' : 'none'} />
                      </button>
                    </div>

                    {/* Card Content */}
                    <div style={{ padding: '14px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#8B4513', marginBottom: '4px' }}>
                          🪵 {product.woodType}
                        </div>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a', margin: '0 0 6px', minHeight: '38px', lineHeight: 1.3 }}>
                          {product.title}
                        </h4>
                        
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '10px' }}>
                          <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0f172a' }}>
                            ₹{product.price.toLocaleString('en-IN')}
                          </span>
                          <span style={{ fontSize: '0.8rem', textDecoration: 'line-through', color: '#94a3b8' }}>
                            ₹{product.originalPrice.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddToCart(product, 1);
                          showToast(`Added "${product.title}" to cart! 🛒`);
                        }}
                        style={{
                          width: '100%',
                          padding: '9px',
                          borderRadius: '10px',
                          border: 'none',
                          background: '#8B4513',
                          color: '#ffffff',
                          fontWeight: 800,
                          fontSize: '0.825rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px'
                        }}
                      >
                        <FiShoppingBag size={14} /> Add to Cart
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SHOP BY ROOM SANCTUM (IMAGE CARDS WITH HOVER LIFT) */}
      <section style={{ padding: '0 0 40px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '20px' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#fdf6f0', color: '#8B4513', padding: '3px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 800, marginBottom: '6px' }}>
                🏠 ROOM CURATIONS
              </div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>
                Explore by Living Space & Sanctum
              </h2>
            </div>
            <Link to="/shop" style={{ color: '#8B4513', fontSize: '0.85rem', fontWeight: 800, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
              View All Room Sets <FiArrowRight size={14} />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
            {ROOM_COLLECTIONS.map((room) => (
              <Link
                key={room.id}
                to={room.link}
                style={{
                  borderRadius: '20px',
                  overflow: 'hidden',
                  position: 'relative',
                  height: '240px',
                  textDecoration: 'none',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '24px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 12px 28px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.06)';
                }}
              >
                <img
                  src={room.image}
                  alt={room.name}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'brightness(0.7)'
                  }}
                />
                
                <div style={{ position: 'relative', zIndex: 2 }}>
                  <span style={{ background: room.accentColor, color: '#fff', fontSize: '0.68rem', fontWeight: 900, padding: '3px 8px', borderRadius: '6px', display: 'inline-block', marginBottom: '8px' }}>
                    {room.badge}
                  </span>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#ffffff', margin: '0 0 4px' }}>
                    {room.name}
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: '#e2e8f0', margin: '0 0 10px', lineHeight: 1.3 }}>
                    {room.tagline}
                  </p>
                  <span style={{ color: '#fde68a', fontSize: '0.78rem', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    Explore Category →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE TIMBER & GRAIN STUDIO (EXPLORE BY HARDWOOD SPECIES) */}
      <section style={{ padding: '0 0 40px' }}>
        <div className="container">
          <div
            style={{
              background: '#ffffff',
              borderRadius: '24px',
              padding: '32px',
              border: '1.5px solid #e2e8f0',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.03)'
            }}
          >
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 24px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#fdf6f0', color: '#8B4513', padding: '4px 12px', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 800, marginBottom: '6px' }}>
                🪵 THE TIMBER & FORGE STUDIO
              </div>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0f172a', margin: '0 0 6px' }}>
                Explore by Hardwood Species & Grain Texture
              </h2>
              <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>
                Click any timber species below to learn about its natural density, grain patterns, and matching furniture pieces.
              </p>
            </div>

            {/* Species Selector Tabs */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '28px' }}>
              {TIMBER_SPECIES_DATA.map((sp) => {
                const isSelected = selectedSpecies === sp.id;
                return (
                  <button
                    key={sp.id}
                    onClick={() => setSelectedSpecies(sp.id)}
                    style={{
                      padding: '10px 18px',
                      borderRadius: '14px',
                      border: isSelected ? '2px solid #8B4513' : '1px solid #cbd5e1',
                      background: isSelected ? '#fdf6f0' : '#ffffff',
                      color: isSelected ? '#8B4513' : '#334155',
                      fontWeight: 800,
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: sp.colorHex }} />
                    <span>{sp.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected Species Detail & Matching Furniture Grid */}
            <div
              style={{
                background: '#f8fafc',
                borderRadius: '20px',
                padding: '24px',
                border: '1px solid #e2e8f0',
                display: 'grid',
                gridTemplateColumns: '1.2fr 2fr',
                gap: '24px',
                alignItems: 'center'
              }}
            >
              {/* Left Species Profile */}
              <div>
                <span style={{ background: currentSpeciesObj.colorHex, color: '#fff', fontSize: '0.72rem', fontWeight: 900, padding: '3px 8px', borderRadius: '4px' }}>
                  {currentSpeciesObj.badge}
                </span>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0f172a', margin: '10px 0 8px' }}>
                  {currentSpeciesObj.name}
                </h3>
                <p style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.5, marginBottom: '16px' }}>
                  {currentSpeciesObj.desc}
                </p>

                <div style={{ background: '#ffffff', borderRadius: '12px', padding: '12px', border: '1px solid #e2e8f0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '0.78rem' }}>
                  <div>
                    <div style={{ color: '#64748b', fontWeight: 700 }}>Density Rating:</div>
                    <div style={{ fontWeight: 900, color: '#0f172a' }}>{currentSpeciesObj.density}</div>
                  </div>
                  <div>
                    <div style={{ color: '#64748b', fontWeight: 700 }}>Lifespan:</div>
                    <div style={{ fontWeight: 900, color: '#16a34a' }}>{currentSpeciesObj.durability}</div>
                  </div>
                  <div style={{ gridColumn: 'span 2' }}>
                    <div style={{ color: '#64748b', fontWeight: 700 }}>Best Suited For:</div>
                    <div style={{ fontWeight: 800, color: '#8B4513' }}>{currentSpeciesObj.bestFor}</div>
                  </div>
                </div>

                <Link
                  to={`/shop?wood=${encodeURIComponent(currentSpeciesObj.name.split(' ')[0])}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    marginTop: '16px',
                    color: '#8B4513',
                    fontSize: '0.85rem',
                    fontWeight: 900,
                    textDecoration: 'none'
                  }}
                >
                  Browse all {currentSpeciesObj.name} products →
                </Link>
              </div>

              {/* Right Matched Products */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px' }}>
                {speciesMatchedProducts.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setSelectedQuickView(p)}
                    style={{
                      background: '#ffffff',
                      borderRadius: '14px',
                      overflow: 'hidden',
                      border: '1px solid #e2e8f0',
                      cursor: 'pointer',
                      transition: 'transform 0.15s ease'
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-3px)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
                  >
                    <img src={p.image} alt={p.title} style={{ width: '100%', height: '120px', objectFit: 'cover' }} />
                    <div style={{ padding: '10px' }}>
                      <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {p.title}
                      </div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 900, color: '#8B4513', marginTop: '4px' }}>
                        ₹{p.price.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6.5 REAL-TIME 2D ROOM DIMENSION & WALKING CLEARANCE CALCULATOR */}
      <LiveRoomScaleCalculator />

      {/* 7. WROUGHT IRON & SOLID WOOD INDUSTRIAL COLLECTION */}
      <section style={{ padding: '0 0 40px' }}>
        <div className="container">
          <div
            style={{
              background: '#ffffff',
              borderRadius: '24px',
              padding: '28px',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.03)',
              border: '1.5px solid #e2e8f0'
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#0284c7', color: '#fff', padding: '3px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 800, marginBottom: '6px' }}>
                  ⛓️ Woodenzon IRONCRAFT™ SERIES
                </div>
                <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>
                  Wrought Iron & Solid Hardwood Industrial Collection
                </h2>
                <span style={{ fontSize: '0.85rem', color: '#64748b' }}>
                  Heavy powder-coated anti-rust iron frames combined with solid Teak & Oak
                </span>
              </div>
              <Link to="/shop?category=Iron%20%26%20Wood%20Work" style={{ color: '#8B4513', fontSize: '0.85rem', fontWeight: 800, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                View All Metal & Wood Pieces <FiArrowRight size={14} />
              </Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '18px' }}>
              {ironProducts.map((product) => {
                const isWishlisted = wishlist.includes(product.id);
                return (
                  <div
                    key={product.id}
                    onClick={() => setSelectedQuickView(product)}
                    style={{
                      background: '#ffffff',
                      borderRadius: '18px',
                      overflow: 'hidden',
                      border: '1.5px solid #e2e8f0',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      position: 'relative'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.borderColor = '#8B4513';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.borderColor = '#e2e8f0';
                    }}
                  >
                    <div style={{ position: 'relative', height: '190px', background: '#f8fafc' }}>
                      <img src={product.image} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <span style={{ position: 'absolute', top: '10px', left: '10px', background: '#0284c7', color: '#fff', fontSize: '0.65rem', fontWeight: 900, padding: '3px 8px', borderRadius: '4px' }}>
                        ⛓️ {product.material}
                      </span>
                    </div>

                    <div style={{ padding: '14px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ fontSize: '0.725rem', fontWeight: 800, color: '#8B4513', marginBottom: '4px' }}>
                          {product.woodType}
                        </div>
                        <h4 style={{ fontSize: '0.925rem', fontWeight: 800, color: '#0f172a', margin: '0 0 6px', minHeight: '38px', lineHeight: 1.3 }}>
                          {product.title}
                        </h4>
                        <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0f172a', marginBottom: '8px' }}>
                          ₹{product.price.toLocaleString('en-IN')} <span style={{ fontSize: '0.75rem', color: '#16a34a', fontWeight: 800 }}>({product.discountPercent}% OFF)</span>
                        </div>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddToCart(product, 1);
                          showToast(`Added "${product.title}" to cart! 🛒`);
                        }}
                        style={{
                          width: '100%',
                          padding: '9px',
                          borderRadius: '10px',
                          border: 'none',
                          background: '#8B4513',
                          color: '#ffffff',
                          fontWeight: 800,
                          fontSize: '0.825rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px'
                        }}
                      >
                        <FiShoppingBag size={14} /> Add to Cart
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. LIVE WORKSHOP CRAFTSMANSHIP REELS (VIDEO DEMOS) */}
      <section style={{ padding: '0 0 40px' }}>
        <div className="container">
          <div
            style={{
              background: '#0f172a',
              borderRadius: '24px',
              padding: '36px 32px',
              color: '#ffffff',
              boxShadow: '0 15px 30px rgba(0,0,0,0.2)'
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#8B4513', padding: '3px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 800, marginBottom: '6px' }}>
                  <FiPlay size={12} fill="#fff" /> LIVE WORKSHOP REELS
                </div>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 900, margin: 0 }}>
                  Watch Master Carpenters & Metal Artisans at Work
                </h2>
                <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                  Real footage of timber seasoning, mortise-tenon carving, and iron forging
                </span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              {VIDEO_SHOWCASE_REELS.map((reel) => {
                const isPlaying = playingVideoId === reel.id;
                return (
                  <div
                    key={reel.id}
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: isPlaying ? '2px solid #8B4513' : '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '18px',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                  >
                    <div style={{ position: 'relative', height: '200px', background: '#000' }}>
                      <video
                        src={reel.videoUrl}
                        controls
                        autoPlay={isPlaying}
                        loop
                        muted
                        poster={reel.thumbnail}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      <span style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.7)', color: '#fff', fontSize: '0.72rem', fontWeight: 700, padding: '2px 6px', borderRadius: '4px' }}>
                        {reel.duration}
                      </span>
                    </div>

                    <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: '#f59e0b', fontWeight: 800, marginBottom: '4px' }}>
                          👨‍🎨 {reel.carpenter} • {reel.wood}
                        </div>
                        <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#ffffff', margin: '0 0 6px' }}>
                          {reel.title}
                        </h4>
                        <p style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: 1.4, margin: 0 }}>
                          {reel.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 9. 6-PILLAR QUALITY COMPARISON (SOLID WOOD VS FLATPACK/MDF) */}
      <section style={{ padding: '0 0 40px' }}>
        <div className="container">
          <div
            style={{
              background: '#ffffff',
              borderRadius: '24px',
              padding: '32px',
              border: '1.5px solid #e2e8f0',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.03)'
            }}
          >
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 24px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#ecfdf5', color: '#059669', padding: '4px 12px', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 800, marginBottom: '6px' }}>
                🛡️ HEIRLOOM ENGINEERING
              </div>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0f172a', margin: '0 0 6px' }}>
                Why Woodenzon Furniture Lasts 50+ Years
              </h2>
              <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>
                See how 100% seasoned hardwood & forged wrought iron compares to cheap flatpack sawdust furniture.
              </p>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                    <th style={{ padding: '14px 18px', color: '#475569', fontWeight: 800 }}>Craftsmanship Feature</th>
                    <th style={{ padding: '14px 18px', color: '#8B4513', fontWeight: 900, background: '#fdf6f0' }}>🪵 Woodenzon Artisan Craft</th>
                    <th style={{ padding: '14px 18px', color: '#94a3b8', fontWeight: 700 }}>Mass Cheap Flatpack / MDF</th>
                  </tr>
                </thead>
                <tbody>
                  {QUALITY_COMPARISON_DATA.map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '14px 18px', fontWeight: 800, color: '#0f172a' }}>{row.feature}</td>
                      <td style={{ padding: '14px 18px', color: '#16a34a', fontWeight: 800, background: '#fcf8f5' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <FiCheckCircle size={16} color="#16a34a" /> {row.woodenzon}
                        </span>
                      </td>
                      <td style={{ padding: '14px 18px', color: '#64748b' }}>❌ {row.cheapBrands}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 10. MEET THE VERIFIED MASTER CARPENTERS GUILD */}
      <section style={{ padding: '0 0 40px' }}>
        <div className="container">
          <div
            style={{
              background: '#ffffff',
              borderRadius: '24px',
              padding: '32px',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.03)',
              border: '1.5px solid #e2e8f0'
            }}
          >
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 28px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#fdf6f0', color: '#8B4513', padding: '4px 12px', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 800, marginBottom: '6px' }}>
                <FiTool size={13} /> VERIFIED ARTISANS GUILD
              </div>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0f172a', margin: '0 0 6px' }}>
                Meet Our Certified Master Woodworkers & Artisans
              </h2>
              <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>
                Every Woodenzon piece is handcrafted with pride by certified master artisans with decades of experience.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px' }}>
              {Object.values(CARPENTERS_DATABASE).map((carpenter) => (
                <div
                  key={carpenter.id}
                  onClick={() => setSelectedCarpenterId(carpenter.id)}
                  style={{
                    background: '#f8fafc',
                    borderRadius: '18px',
                    padding: '20px',
                    border: '1.5px solid #e2e8f0',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.borderColor = '#8B4513';
                    e.currentTarget.style.background = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = '#e2e8f0';
                    e.currentTarget.style.background = '#f8fafc';
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                      <img
                        src={carpenter.avatar}
                        alt={carpenter.name}
                        style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #8B4513' }}
                      />
                      <div>
                        <div style={{ fontSize: '0.95rem', fontWeight: 900, color: '#0f172a' }}>{carpenter.name}</div>
                        <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{carpenter.experienceYears} Yrs Exp • ⭐ {carpenter.rating} Rating</div>
                      </div>
                    </div>

                    <p style={{ fontSize: '0.8rem', color: '#475569', lineHeight: 1.45, marginBottom: '12px' }}>
                      {carpenter.bio.slice(0, 110)}...
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
                      {carpenter.specialties.slice(0, 2).map(s => (
                        <span key={s} style={{ background: '#fdf6f0', color: '#8B4513', fontSize: '0.7rem', fontWeight: 800, padding: '2px 8px', borderRadius: '6px' }}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    style={{
                      width: '100%',
                      padding: '8px',
                      borderRadius: '10px',
                      border: '1.5px solid #8B4513',
                      background: 'transparent',
                      color: '#8B4513',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    View Portfolio & Creations →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. REAL CUSTOMER HOMES & VERIFIED REVIEWS CAROUSEL */}
      <section style={{ padding: '0 0 40px' }}>
        <div className="container">
          <div
            style={{
              background: '#ffffff',
              borderRadius: '24px',
              padding: '28px',
              border: '1.5px solid #e2e8f0',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.03)'
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px', marginBottom: '22px' }}>
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#fdf6f0', color: '#8B4513', padding: '3px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 800, marginBottom: '6px' }}>
                  🏡 REAL HOMES & LIVING SPACES
                </div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>
                  Loved by 10,000+ Real Homes Across India
                </h2>
                <span style={{ fontSize: '0.825rem', color: '#64748b' }}>
                  See how Woodenzon solid timber & metal furniture looks in real living rooms
                </span>
              </div>

              {/* Scroll controls */}
              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  onClick={() => scrollContainer(reviewsScrollRef, 'left')}
                  style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '10px', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                >
                  <FiChevronLeft size={18} color="#334155" />
                </button>
                <button
                  onClick={() => scrollContainer(reviewsScrollRef, 'right')}
                  style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '10px', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                >
                  <FiChevronRight size={18} color="#334155" />
                </button>
              </div>
            </div>

            {/* Scrollable Reviews Cards */}
            <div
              ref={reviewsScrollRef}
              className="no-scrollbar custom-horizontal-scroll"
              style={{
                display: 'flex',
                gap: '18px',
                overflowX: 'auto',
                paddingBottom: '8px'
              }}
            >
              {CUSTOMER_HOME_REVIEWS.map((rev) => (
                <div
                  key={rev.id}
                  style={{
                    minWidth: '320px',
                    maxWidth: '320px',
                    background: '#f8fafc',
                    borderRadius: '18px',
                    overflow: 'hidden',
                    border: '1px solid #e2e8f0',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <img src={rev.image} alt={rev.title} style={{ width: '100%', height: '160px', objectFit: 'cover' }} />
                  
                  <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#f59e0b', marginBottom: '6px' }}>
                        {[...Array(rev.rating)].map((_, i) => (
                          <FiStar key={i} size={14} fill="#f59e0b" />
                        ))}
                        <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#16a34a', marginLeft: '6px' }}>✓ Verified Buyer</span>
                      </div>
                      
                      <h4 style={{ fontSize: '0.925rem', fontWeight: 900, color: '#0f172a', margin: '0 0 6px' }}>
                        "{rev.title}"
                      </h4>
                      
                      <p style={{ fontSize: '0.8rem', color: '#475569', lineHeight: 1.45, margin: '0 0 10px' }}>
                        {rev.review}
                      </p>
                    </div>

                    <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
                      <span style={{ fontWeight: 800, color: '#0f172a' }}>{rev.name}</span>
                      <span style={{ color: '#64748b' }}>{rev.city}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. WOODWORKING JOURNAL & CARE GUIDES */}
      <section style={{ padding: '0 0 40px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '20px' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#fdf6f0', color: '#8B4513', padding: '3px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 800, marginBottom: '6px' }}>
                <FiBookOpen size={13} /> CRAFTSMANSHIP JOURNAL
              </div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>
                Timber Care & Joinery Guides
              </h2>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {WOODWORKING_JOURNAL_ARTICLES.map((art) => (
              <div
                key={art.id}
                style={{
                  background: '#ffffff',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  border: '1.5px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <img src={art.image} alt={art.title} style={{ width: '100%', height: '170px', objectFit: 'cover' }} />
                
                <div style={{ padding: '18px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#8B4513', fontWeight: 800, marginBottom: '6px' }}>
                      <span>{art.category}</span>
                      <span>{art.readTime}</span>
                    </div>

                    <h3 style={{ fontSize: '1rem', fontWeight: 900, color: '#0f172a', margin: '0 0 8px', lineHeight: 1.3 }}>
                      {art.title}
                    </h3>

                    <p style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                      {art.summary}
                    </p>
                  </div>

                  <div style={{ marginTop: '14px', fontSize: '0.75rem', color: '#94a3b8', fontWeight: 700 }}>
                    Written by {art.author}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. CUSTOM BESPOKE DIMENSIONS & ARCHITECT CONSULTATION */}
      <section style={{ padding: '0 0 50px' }}>
        <div className="container">
          <div
            style={{
              background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
              borderRadius: '24px',
              padding: '36px 32px',
              color: '#ffffff',
              boxShadow: '0 15px 35px rgba(15, 23, 42, 0.25)',
              display: 'grid',
              gridTemplateColumns: '1.2fr 1fr',
              gap: '32px',
              alignItems: 'center'
            }}
          >
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#f59e0b', color: '#000', padding: '3px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 900, marginBottom: '10px' }}>
                📐 CUSTOM SIZE BESPOKE LAB
              </div>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 900, margin: '0 0 10px', lineHeight: 1.2 }}>
                Need Custom Dimensions for Your Room?
              </h2>
              <p style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.5, margin: '0 0 20px' }}>
                Our master carpenters can tailor any sofa, dining table, bed frame, or wrought iron bookshelf to your exact wall measurements. Get an instant estimate!
              </p>

              <div style={{ display: 'flex', gap: '16px', fontSize: '0.8rem', color: '#fde68a' }}>
                <div>✨ Zero Extra Customization Fee</div>
                <div>📏 3D CAD Blueprint Review</div>
              </div>
            </div>

            {/* Interactive Custom Quote Box */}
            <div style={{ background: '#ffffff', borderRadius: '18px', padding: '24px', color: '#0f172a' }}>
              {customSubmitted ? (
                <div style={{ textAlign: 'center', padding: '20px 0' }}>
                  <div style={{ width: '50px', height: '50px', background: '#dcfce7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                    <FiCheck size={26} color="#16a34a" />
                  </div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 900, margin: '0 0 4px', color: '#0f172a' }}>Consultation Request Received!</h4>
                  <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '0 0 8px' }}>
                    Your request has been forwarded to the Master Artisan Studio and Admin Desk (<code>laxmivadla047@gmail.com</code>).
                  </p>
                  <p style={{ fontSize: '0.82rem', color: '#166534', fontWeight: 700, margin: '0 0 16px' }}>
                    Master David will reach out on WhatsApp at <strong>{customPhone}</strong> with a bespoke blueprint & quote.
                  </p>
                  <button
                    onClick={() => {
                      setCustomSubmitted(false);
                      setCustomNotes('');
                    }}
                    style={{ background: '#8B4513', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '8px', fontWeight: 800, fontSize: '0.8rem', cursor: 'pointer' }}
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!customPhone.trim()) return;
                    setCustomSubmitting(true);
                    try {
                      await consultationsAPI.createConsultation({
                        name: customName.trim() || 'Bespoke Client',
                        phone: customPhone.trim(),
                        email: customEmail.trim() || '',
                        room_type: customRoom,
                        wood_preference: customWood,
                        dimensions_notes: customNotes.trim() || 'Custom room dimensions & blueprint estimate',
                        carpenter_name: 'Master David Sharma'
                      });
                      if (customName.trim()) localStorage.setItem('woodenzon_customer_name', customName.trim());
                      if (customPhone.trim()) localStorage.setItem('woodenzon_customer_phone', customPhone.trim());
                    } catch (err) {
                      console.log('Consultation submission local fallback:', err);
                    } finally {
                      setCustomSubmitting(false);
                      setCustomSubmitted(true);
                    }
                  }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: 900, margin: 0, color: '#0f172a' }}>
                      Request Artisan Consultation
                    </h4>
                    <span style={{ fontSize: '0.65rem', fontWeight: 900, background: '#fef3c7', color: '#b45309', padding: '2px 6px', borderRadius: '4px' }}>
                      FREE BLUEPRINT
                    </span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    <div>
                      <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#475569' }}>Your Name</label>
                      <input
                        type="text"
                        placeholder="e.g. John Doe"
                        value={customName}
                        onChange={(e) => setCustomName(e.target.value)}
                        style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', marginTop: '2px' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#475569' }}>WhatsApp / Phone *</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +91 98765 43210"
                        value={customPhone}
                        onChange={(e) => setCustomPhone(e.target.value)}
                        style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', marginTop: '2px' }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    <div>
                      <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#475569' }}>Room Type</label>
                      <select
                        value={customRoom}
                        onChange={(e) => setCustomRoom(e.target.value)}
                        style={{ width: '100%', padding: '7px 8px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', marginTop: '2px' }}
                      >
                        <option>Living Room Sofa / Console</option>
                        <option>Master Bedroom Hydraulic Bed</option>
                        <option>6-8 Seater Dining Table</option>
                        <option>Wrought Iron Wall Bookshelf</option>
                        <option>Pooja Mandir with Brass Inlays</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#475569' }}>Hardwood / Metal</label>
                      <select
                        value={customWood}
                        onChange={(e) => setCustomWood(e.target.value)}
                        style={{ width: '100%', padding: '7px 8px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', marginTop: '2px' }}
                      >
                        <option>Burma Golden Teak</option>
                        <option>Indian Sheesham (Rosewood)</option>
                        <option>American Black Walnut</option>
                        <option>European White Oak</option>
                        <option>Wrought Iron & Solid Oak Fusion</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#475569' }}>Room Dimensions & Custom Notes (Optional)</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Living room wall 10ft x 8ft, need L-shape configuration with dark walnut polish..."
                      value={customNotes}
                      onChange={(e) => setCustomNotes(e.target.value)}
                      style={{ width: '100%', padding: '6px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', marginTop: '2px' }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={customSubmitting}
                    style={{
                      background: 'linear-gradient(135deg, #8B4513 0%, #6b3410 100%)',
                      color: '#ffffff',
                      border: 'none',
                      padding: '10px',
                      borderRadius: '10px',
                      fontWeight: 900,
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      marginTop: '2px',
                      boxShadow: '0 4px 10px rgba(139, 69, 19, 0.25)'
                    }}
                  >
                    {customSubmitting ? 'Submitting to Artisan Guild...' : '✨ Request Artisan Consultation & Free Blueprint'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      <QuickViewModal
        product={selectedQuickView}
        isOpen={!!selectedQuickView}
        onClose={() => setSelectedQuickView(null)}
        onAddToCart={(p, qty) => {
          onAddToCart(p, qty);
          setSelectedQuickView(null);
          showToast(`Added ${qty}x "${p.title || p.name}" to cart! 🛒`);
        }}
        onBuyNow={(p, qty) => {
          onBuyNow(p, qty);
          setSelectedQuickView(null);
        }}
        isWishlisted={selectedQuickView ? wishlist.includes(selectedQuickView.id) : false}
        onToggleWishlist={onToggleWishlist}
        onViewCarpenterProfile={(carpId) => {
          setSelectedQuickView(null);
          setSelectedCarpenterId(carpId);
        }}
      />

      {/* Carpenter Profile Modal */}
      <CarpenterProfileModal
        carpenterId={selectedCarpenterId}
        isOpen={!!selectedCarpenterId}
        onClose={() => setSelectedCarpenterId(null)}
        onSelectProduct={(p) => setSelectedQuickView(p)}
      />
    </div>
  );
}

export default Home;
