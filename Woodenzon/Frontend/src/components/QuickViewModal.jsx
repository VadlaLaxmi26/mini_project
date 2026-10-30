import { useState } from 'react';
import { 
  FiX, 
  FiHeart, 
  FiShare2, 
  FiShield, 
  FiTruck, 
  FiRefreshCw, 
  FiCheck, 
  FiStar, 
  FiShoppingBag, 
  FiZap, 
  FiTool, 
  FiAward, 
  FiUser, 
  FiPlay, 
  FiLayers,
  FiCreditCard,
  FiPercent,
  FiHelpCircle,
  FiCheckCircle,
  FiPlus
} from 'react-icons/fi';
import { WOOD_GRAIN_SPECS, CARPENTERS_DATABASE, ALL_SAMPLE_PRODUCTS } from '../data/furnitureDataset';

function QuickViewModal({ 
  product, 
  isOpen, 
  onClose, 
  onAddToCart, 
  onBuyNow, 
  isWishlisted, 
  onToggleWishlist,
  onViewCarpenterProfile 
}) {
  const [selectedImgIdx, setSelectedImgIdx] = useState(0);
  const [activeMediaTab, setActiveMediaTab] = useState('photos'); // 'photos' | 'video'
  const [pincode, setPincode] = useState(() => localStorage.getItem('woodenzon_pincode') || '');
  const [pincodeChecked, setPincodeChecked] = useState(() => !!localStorage.getItem('woodenzon_pincode'));
  const [pincodeError, setPincodeError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [copied, setCopied] = useState(false);
  const [customRequestSent, setCustomRequestSent] = useState(false);
  const [selectedFinish, setSelectedFinish] = useState('Natural Golden Teak');
  const [applyVoucher, setApplyVoucher] = useState(true);
  const [activeTab, setActiveTab] = useState('specs'); // 'specs' | 'emi' | 'compare' | 'qa'

  if (!isOpen || !product) return null;

  const images = product.images && product.images.length > 0 ? product.images : [product.image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800'];
  const formattedPrice = (product.price || 0).toLocaleString('en-IN');
  const formattedOriginalPrice = (product.originalPrice || Math.round(product.price * 1.6)).toLocaleString('en-IN');
  const discountPercent = product.discountPercent || Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) || 40;
  const savings = ((product.originalPrice || Math.round(product.price * 1.6)) - product.price).toLocaleString('en-IN');

  const carpenter = CARPENTERS_DATABASE[product.carpenterId] || {
    name: 'Master David Sharma',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    experienceYears: 16,
    rating: 4.9,
    badge: 'Master Artisan'
  };

  const woodInfo = WOOD_GRAIN_SPECS[product.woodType] || {
    hardness: '1,155 lbf Janka',
    moistureContent: '8% - 10% (Kiln-Dried)',
    lifespan: '50+ Years',
    naturalOil: 'High (Natural Termite & Water Proof)'
  };

  // Frequently Bought Together Bundle Item
  const bundleItem = ALL_SAMPLE_PRODUCTS.find(p => p.id !== product.id && (p.category === 'Dining' || p.category === 'Iron & Wood Work')) || ALL_SAMPLE_PRODUCTS[1];
  const bundlePrice = (product.price + bundleItem.price - 1500).toLocaleString('en-IN');

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const emiMonthly = Math.round(product.price / 12).toLocaleString('en-IN');

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.8)',
        backdropFilter: 'blur(8px)',
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          width: '100%',
          maxWidth: '1020px',
          maxHeight: '94vh',
          overflowY: 'auto',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.3)',
          padding: '28px',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
            background: '#f1f5f9',
            border: 'none',
            borderRadius: '50%',
            width: '38px',
            height: '38px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#64748b',
            zIndex: 10
          }}
        >
          <FiX size={20} />
        </button>

        {/* Main 2-Column Product Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
          
          {/* Left Column: Image / Video Gallery */}
          <div>
            {product.videoUrl && (
              <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                <button
                  onClick={() => setActiveMediaTab('photos')}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '8px',
                    border: 'none',
                    background: activeMediaTab === 'photos' ? '#8B4513' : '#f1f5f9',
                    color: activeMediaTab === 'photos' ? '#fff' : '#475569',
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  HD Photos ({images.length})
                </button>
                <button
                  onClick={() => setActiveMediaTab('video')}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '8px',
                    border: 'none',
                    background: activeMediaTab === 'video' ? '#8B4513' : '#f1f5f9',
                    color: activeMediaTab === 'video' ? '#fff' : '#475569',
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <FiPlay size={12} /> Craftsmanship Video
                </button>
              </div>
            )}

            <div
              style={{
                position: 'relative',
                borderRadius: '18px',
                overflow: 'hidden',
                background: '#f8fafc',
                height: '340px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1.5px solid #e2e8f0'
              }}
            >
              {activeMediaTab === 'video' && product.videoUrl ? (
                <video
                  src={product.videoUrl}
                  controls
                  autoPlay
                  loop
                  muted
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <img
                  src={images[selectedImgIdx] || images[0]}
                  alt={product.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              )}

              {/* Badges */}
              <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ background: '#16a34a', color: '#fff', fontSize: '0.72rem', fontWeight: 900, padding: '3px 8px', borderRadius: '6px' }}>
                  {discountPercent}% OFF
                </span>
                <span style={{ background: '#0284c7', color: '#fff', fontSize: '0.68rem', fontWeight: 900, padding: '2px 6px', borderRadius: '4px' }}>
                  WOODENZON ASSURED
                </span>
              </div>

              {/* Wishlist Button */}
              <button
                onClick={() => onToggleWishlist(product.id)}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  background: '#ffffff',
                  border: 'none',
                  borderRadius: '50%',
                  width: '38px',
                  height: '38px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.15)'
                }}
              >
                <FiHeart size={18} color={isWishlisted ? '#dc2626' : '#64748b'} fill={isWishlisted ? '#dc2626' : 'none'} />
              </button>
            </div>

            {/* Thumbnail Row */}
            {images.length > 1 && (
              <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
                {images.map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setSelectedImgIdx(idx);
                      setActiveMediaTab('photos');
                    }}
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '10px',
                      overflow: 'hidden',
                      border: selectedImgIdx === idx && activeMediaTab === 'photos' ? '2px solid #8B4513' : '1px solid #e2e8f0',
                      cursor: 'pointer'
                    }}
                  >
                    <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ))}
              </div>
            )}

            {/* Finish Switcher (Woodenzon Timber Swatches) */}
            <div style={{ marginTop: '18px', background: '#f8fafc', padding: '14px', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '8px' }}>
                Selected Finish: <strong style={{ color: '#8B4513' }}>{selectedFinish}</strong>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {[
                  { name: 'Natural Golden Teak', color: '#d97706' },
                  { name: 'Rich Walnut Espresso', color: '#451a03' },
                  { name: 'Honey Sheesham', color: '#8B4513' },
                  { name: 'Nordic Light Oak', color: '#fde68a' },
                  { name: 'Forged Matte Black Iron', color: '#0f172a' }
                ].map((f) => (
                  <button
                    key={f.name}
                    onClick={() => setSelectedFinish(f.name)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '5px 10px',
                      borderRadius: '8px',
                      border: selectedFinish === f.name ? '2px solid #8B4513' : '1px solid #cbd5e1',
                      background: selectedFinish === f.name ? '#fff' : '#f1f5f9',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: f.color }} />
                    <span>{f.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Title, Woodenzon Direct Pricing, Delivery & Offers */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              {/* Category & Rating */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#8B4513', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {product.category} • {product.woodType}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#fef3c7', padding: '3px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 900, color: '#b45309' }}>
                  <FiStar size={13} fill="#f59e0b" color="#f59e0b" />
                  <span>{product.rating || 4.9}</span>
                  <span style={{ color: '#64748b' }}>({product.reviewCount || 120} verified reviews)</span>
                </div>
              </div>

              {/* Title */}
              <h2 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0f172a', margin: '0 0 12px', lineHeight: 1.25 }}>
                {product.title}
              </h2>

              {/* Woodenzon Direct Dynamic Price Block */}
              <div style={{ background: '#fdf8f4', padding: '14px 18px', borderRadius: '16px', border: '1.5px solid #fed7aa', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
                  <span style={{ fontSize: '1.8rem', fontWeight: 900, color: '#8B4513' }}>
                    ₹{formattedPrice}
                  </span>
                  <span style={{ fontSize: '0.95rem', textDecoration: 'line-through', color: '#94a3b8' }}>
                    ₹{formattedOriginalPrice}
                  </span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 900, color: '#16a34a' }}>
                    Save ₹{savings} ({discountPercent}% OFF)
                  </span>
                </div>

                {/* Instant Voucher Checkbox */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px', fontSize: '0.8rem', fontWeight: 800, color: '#0f172a' }}>
                  <input
                    type="checkbox"
                    checked={applyVoucher}
                    onChange={(e) => setApplyVoucher(e.target.checked)}
                    style={{ accentColor: '#8B4513', width: '16px', height: '16px', cursor: 'pointer' }}
                  />
                  <span>
                    Apply <strong>₹500 Woodenzon Festive Voucher</strong> with code <code style={{ background: '#8B4513', color: '#fff', padding: '1px 5px', borderRadius: '4px' }}>WOODENZON500</code>
                  </span>
                </div>

                {/* No Cost EMI Info */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px', fontSize: '0.78rem', color: '#475569' }}>
                  <FiCreditCard size={14} color="#0284c7" />
                  <span>No Cost EMI starts from <strong>₹{emiMonthly}/month</strong> on HDFC, ICICI, SBI Cards</span>
                </div>
              </div>

              {/* Master Carpenter Profile Badge */}
              <div
                onClick={() => onViewCarpenterProfile && onViewCarpenterProfile(product.carpenterId)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  padding: '10px 14px',
                  marginBottom: '16px',
                  cursor: 'pointer'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {carpenter.avatar ? (
                    <img src={carpenter.avatar} alt={carpenter.name} onError={(e) => { e.currentTarget.style.display = 'none'; }} style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #8B4513' }} />
                  ) : (
                    <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'linear-gradient(135deg, #8B4513, #D2691E)', color: '#fff', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {(carpenter.name || 'C')[0]}
                    </div>
                  )}
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 900, color: '#0f172a' }}>{carpenter.name}</div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{carpenter.experienceYears} Years Exp • ⭐ {carpenter.rating} Artisan Guild</div>
                  </div>
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#8B4513' }}>View Profile →</span>
              </div>

              {/* Express Delivery & Pincode Checker */}
              <div style={{ background: '#f0fdf4', padding: '12px 14px', borderRadius: '14px', border: '1px solid #bbf7d0', marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 900, color: '#166534', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <FiTruck size={16} /> FREE Express Delivery & Doorstep Assembly
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => {
                      setPincode(e.target.value);
                      setPincodeChecked(false);
                      setPincodeError('');
                    }}
                    placeholder="Enter 6-digit Pincode"
                    style={{ padding: '6px 10px', borderRadius: '8px', border: pincodeError ? '1.5px solid #ef4444' : '1px solid #86efac', fontSize: '0.8rem', width: '130px' }}
                  />
                  <button
                    onClick={() => {
                      if (pincode.trim().length >= 4) {
                        setPincodeChecked(true);
                        setPincodeError('');
                        localStorage.setItem('woodenzon_pincode', pincode.trim());
                      } else {
                        setPincodeChecked(false);
                        setPincodeError('Pincode required (e.g. 560001)');
                      }
                    }}
                    style={{ background: '#166534', color: '#fff', border: 'none', padding: '6px 14px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 800, cursor: 'pointer' }}
                  >
                    Check
                  </button>
                  <span style={{ fontSize: '0.75rem', color: pincodeError ? '#dc2626' : (pincodeChecked ? '#15803d' : '#64748b'), alignSelf: 'center', fontWeight: 700 }}>
                    {pincodeError ? pincodeError : (pincodeChecked ? `✓ Delivery available to ${pincode} in 2-3 business days` : 'Enter pincode to check doorstep delivery')}
                  </span>
                </div>
              </div>

              {/* Frequently Bought Together Bundle */}
              {bundleItem && (
                <div style={{ background: '#ffffff', border: '1.5px solid #e2e8f0', borderRadius: '16px', padding: '12px 14px', marginBottom: '18px' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 900, color: '#0f172a', marginBottom: '8px' }}>
                    📦 Frequently Bought Together (Save Extra ₹1,500):
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <img src={product.image} alt="" style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' }} />
                    <FiPlus size={14} color="#64748b" />
                    <img src={bundleItem.image} alt="" style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        + {bundleItem.title}
                      </div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 900, color: '#8B4513' }}>
                        Bundle Total: ₹{bundlePrice}
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        onAddToCart(product, 1);
                        onAddToCart(bundleItem, 1);
                      }}
                      style={{ background: '#f59e0b', color: '#000', border: 'none', padding: '6px 10px', borderRadius: '8px', fontSize: '0.72rem', fontWeight: 900, cursor: 'pointer' }}
                    >
                      Add Both to Cart
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* Action Buttons: Add to Cart & Buy Now */}
            <div style={{ display: 'flex', gap: '10px', borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
              
              {/* Quantity Select */}
              <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid #cbd5e1', borderRadius: '12px', background: '#f8fafc' }}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{ padding: '8px 12px', background: 'none', border: 'none', fontWeight: 900, cursor: 'pointer', fontSize: '1rem' }}
                >
                  -
                </button>
                <span style={{ padding: '0 8px', fontWeight: 900, fontSize: '0.9rem' }}>{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  style={{ padding: '8px 12px', background: 'none', border: 'none', fontWeight: 900, cursor: 'pointer', fontSize: '1rem' }}
                >
                  +
                </button>
              </div>

              {/* Add to Cart */}
              <button
                onClick={() => onAddToCart(product, quantity)}
                style={{
                  flex: 1,
                  padding: '12px',
                  borderRadius: '12px',
                  border: 'none',
                  background: '#8B4513',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 12px rgba(139, 69, 19, 0.25)'
                }}
              >
                <FiShoppingBag size={18} /> Add to Cart (₹{(product.price * quantity).toLocaleString('en-IN')})
              </button>

              {/* Buy Now (Instant Checkout) */}
              <button
                onClick={() => onBuyNow(product, quantity)}
                style={{
                  flex: 1,
                  padding: '12px',
                  borderRadius: '12px',
                  border: 'none',
                  background: '#f59e0b',
                  color: '#451a03',
                  fontWeight: 900,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 12px rgba(245, 158, 11, 0.3)'
                }}
              >
                <FiZap size={18} /> Instant Buy Now
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default QuickViewModal;
