import { useState, useEffect } from 'react';
import { servicesAPI, usersAPI, bookingsAPI, cartAPI, wishlistAPI } from '../../services/api';
import { 
  FiGrid, FiList, FiPackage, FiInfo, FiCalendar, FiUser, 
  FiMapPin, FiClock, FiHeart, FiSliders, FiFileText, FiCamera, FiAlertCircle, FiShoppingCart
} from 'react-icons/fi';

const catalogCategories = [
  'all', 'Living Room', 'Bedroom', 'Kitchen', 'Dining', 'Office', 'Outdoor', 'Kids Furniture', 'Doors & Storage'
];

const inspirations = [
  { id: 1, title: 'Modern Living Room Concept', type: 'Modern', image: '🛋️', desc: 'Minimalist wood layouts with integrated shelves.' },
  { id: 2, title: 'Traditional Royal Bed', type: 'Traditional', image: '🛏️', desc: 'Teak wood headboards with handcrafted patterns.' },
  { id: 3, title: 'Modular L-Shape Kitchen', type: 'Modular Kitchen', image: '🍳', desc: 'Waterproof plywood structure with acrylic finish.' },
  { id: 4, title: 'Glass Door Wardrobe', type: 'Wardrobes', image: '🚪', desc: 'Sliding doors with embedded vanity lights.' }
];

function Catalog({ darkMode, setActiveMenu, searchQuery }) {
  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [catalogItems, setCatalogItems] = useState([]);
  const [carpenters, setCarpenters] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  
  // Wishlist, Compare and Boards States
  const [wishlist, setWishlist] = useState([]); // stores furniture ids that are wishlisted
  const [wishlistItemMap, setWishlistItemMap] = useState({}); // furnitureId -> wishlistItemId
  const [wishlistLoading, setWishlistLoading] = useState({});
  const [cartLoading, setCartLoading] = useState(false);
  const [cartAdded, setCartAdded] = useState({});
  const [toast, setToast] = useState(null); // { msg, type: 'success'|'error' }
  const [compareList, setCompareList] = useState([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [designBoards, setDesignBoards] = useState({
    'Dream Living Room': [1],
    'Bedroom Ideas': []
  });
  const [activeBoardSelect, setActiveBoardSelect] = useState(null);

  // Customization & Booking State
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingType, setBookingType] = useState('purchase'); // purchase / rent
  const [selectedItem, setSelectedItem] = useState(null);
  
  const [bookingForm, setBookingForm] = useState({
    carpenter: '',
    woodType: 'Pine',
    color: 'Natural',
    length: 4,
    width: 3,
    height: 3,
    polishType: 'Matte',
    materialQuality: 'Standard',
    address: '',
    specialInstructions: '',
    scheduled_date: '',
    scheduled_time: '',
    rentalMonths: 3,
    references: []
  });
  
  // Estimator breakdown state
  const [costBreakdown, setCostBreakdown] = useState({
    wood: 0, labor: 1000, hardware: 500, finishing: 500, transport: 300, taxes: 0, total: 0
  });
  const [bookingLoading, setBookingLoading] = useState(false);

  // Image search states
  const [showImgSearchModal, setShowImgSearchModal] = useState(false);
  const [imgSearchFile, setImgSearchFile] = useState(null);
  const [imgSearchLoading, setImgSearchLoading] = useState(false);
  const [imgSearchMatch, setImgSearchMatch] = useState(null);

  // AI Budget Planner state
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [budgetPlan, setBudgetPlan] = useState({ budget: 15000, room: 'Living Room' });
  const [budgetResult, setBudgetResult] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesRes, servicesRes, catalogRes, carpentersRes, wishlistRes] = await Promise.all([
          servicesAPI.getCategories(),
          servicesAPI.getServices(),
          servicesAPI.getCatalog(),
          usersAPI.getCarpenters(),
          wishlistAPI.getWishlist().catch(() => ({ data: [] }))
        ]);
        
        setCategories(categoriesRes.data || []);
        setServices(servicesRes.data || []);
        setCatalogItems(catalogRes.data || []);
        setCarpenters(carpentersRes.data || []);

        // Build wishlist id sets
        const wlItems = Array.isArray(wishlistRes.data) ? wishlistRes.data : (wishlistRes.data?.results || []);
        const ids = wlItems.filter(w => w.furniture).map(w => w.furniture?.id || w.furniture);
        const map = {};
        wlItems.forEach(w => { if (w.furniture) map[w.furniture?.id || w.furniture] = w.id; });
        setWishlist(ids);
        setWishlistItemMap(map);
      } catch (error) {
        console.error('Error fetching catalog data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Detailed Cost Estimator calculations
  useEffect(() => {
    if (!selectedItem) return;
    const base = parseFloat(selectedItem.price || selectedItem.base_price || 3000);
    
    // Multipliers
    const woodMultipliers = { Teak: 1.5, Oak: 1.3, Mahogany: 1.6, Pine: 1.0, Plywood: 0.9 };
    const woodMult = woodMultipliers[bookingForm.woodType] || 1.0;
    const volumeMultiplier = (bookingForm.length * bookingForm.width * bookingForm.height) / 36;
    
    const woodCost = Math.round(base * 0.4 * woodMult * volumeMultiplier);
    const labor = Math.round(base * 0.3 * volumeMultiplier);
    const hardware = bookingForm.materialQuality === 'Luxury' ? 1500 : (bookingForm.materialQuality === 'Premium' ? 800 : 400);
    
    const polishMarkups = { Matte: 500, Gloss: 1000, 'Semi-Gloss': 750, Melamine: 1500 };
    const finishing = polishMarkups[bookingForm.polishType] || 500;
    
    const transport = 500;
    const subtotal = woodCost + labor + hardware + finishing + transport;
    const taxes = Math.round(subtotal * 0.18); // GST 18%
    const total = subtotal + taxes;

    setCostBreakdown({ wood: woodCost, labor, hardware, finishing, transport, taxes, total });
  }, [bookingForm.woodType, bookingForm.length, bookingForm.width, bookingForm.height, bookingForm.polishType, bookingForm.materialQuality, selectedItem]);

  const handleBookClick = (item) => {
    setSelectedItem(item);
    setBookingType('purchase');
    setBookingForm({
      carpenter: carpenters.length > 0 ? carpenters[0].id : '',
      woodType: item.material || 'Pine',
      color: 'Natural',
      length: 4,
      width: 3,
      height: 3,
      polishType: 'Matte',
      materialQuality: 'Standard',
      address: '',
      specialInstructions: '',
      scheduled_date: '',
      scheduled_time: '',
      rentalMonths: 3,
      references: []
    });
    setShowBookingModal(true);
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingLoading(true);
    try {
      const payload = {
        carpenter: bookingForm.carpenter,
        service_name: selectedItem.name,
        description: `Customized Item Order (${bookingType.toUpperCase()}):
- Wood Type: ${bookingForm.woodType}
- Color: ${bookingForm.color}
- Polish: ${bookingForm.polishType}
- Dimensions: ${bookingForm.length}x${bookingForm.width}x${bookingForm.height} ft
- Quality: ${bookingForm.materialQuality}
${bookingType === 'rent' ? `- Rental Duration: ${bookingForm.rentalMonths} months` : ''}`,
        address: bookingForm.address,
        scheduled_date: bookingForm.scheduled_date,
        scheduled_time: bookingForm.scheduled_time,
        estimated_duration: selectedItem.duration_estimate || '5 days',
        price: bookingType === 'rent' ? Math.round(costBreakdown.total * 0.05 * bookingForm.rentalMonths) : costBreakdown.total,
        notes: bookingForm.specialInstructions
      };

      await bookingsAPI.createBooking(payload);
      alert('Order requested successfully!');
      setShowBookingModal(false);
      setActiveMenu('bookings');
    } catch (error) {
      console.error(error);
      alert('Failed to request booking.');
    } finally {
      setBookingLoading(false);
    }
  };

  const handleImgSearchUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImgSearchFile(URL.createObjectURL(file));
    setImgSearchLoading(true);
    setTimeout(() => {
      setImgSearchMatch({
        similarity: '89%',
        item: catalogItems[0] || { name: 'Classic Oak Coffee Table', price: 4500, material: 'Oak' },
        alternativeCarpenter: carpenters[0] || { first_name: 'John', last_name: 'Smith' }
      });
      setImgSearchLoading(false);
    }, 2000);
  };

  const generateBudgetPlan = (e) => {
    e.preventDefault();
    const limit = parseInt(budgetPlan.budget);
    let plan = [];
    
    if (budgetPlan.room === 'Living Room') {
      plan = [
        { item: 'Compact TV Unit', wood: 'Plywood & Laminate', cost: Math.round(limit * 0.35), reason: 'Saves solid wood costs' },
        { item: 'Oak Coffee Table', wood: 'Sustainable Oak', cost: Math.round(limit * 0.25), reason: 'Adds premium center look' },
        { item: 'Wall Floating Shelves', wood: 'MDF Polish finish', cost: Math.round(limit * 0.15), reason: 'Budget-friendly space saver' }
      ];
    } else {
      plan = [
        { item: 'Queen Bed Framework', wood: 'Sheesham Wood', cost: Math.round(limit * 0.55), reason: 'High durability essential for beds' },
        { item: 'Side Bed drawers', wood: 'MDF Veneer', cost: Math.round(limit * 0.25), reason: 'Matching aesthetics at 40% less cost' }
      ];
    }
    
    setBudgetResult({
      total: plan.reduce((s, p) => s + p.cost, 0),
      plan,
      woodCompare: 'Teak/Rosewood will exceed budget. Sheesham and engineered Plywood/MDF are recommended.'
    });
  };

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  const toggleWishlist = async (furnitureId, productName) => {
    // Optimistic UI update immediately
    const alreadySaved = wishlist.includes(furnitureId);
    setWishlistLoading(prev => ({ ...prev, [furnitureId]: true }));

    if (alreadySaved) {
      setWishlist(prev => prev.filter(id => id !== furnitureId));
    } else {
      setWishlist(prev => [...prev, furnitureId]);
    }

    try {
      const res = await wishlistAPI.toggleWishlist(furnitureId);
      const saved = res.data.saved;

      if (saved) {
        // Item was added — store its wishlist record id for future delete
        const newItemId = res.data.item?.id;
        if (newItemId) {
          setWishlistItemMap(prev => ({ ...prev, [furnitureId]: newItemId }));
        }
        setWishlist(prev => prev.includes(furnitureId) ? prev : [...prev, furnitureId]);
        showToast(`❤️ "${productName}" saved to wishlist!`, 'success');
      } else {
        // Item was removed
        setWishlist(prev => prev.filter(id => id !== furnitureId));
        const newMap = { ...wishlistItemMap };
        delete newMap[furnitureId];
        setWishlistItemMap(newMap);
        showToast(`💔 "${productName}" removed from wishlist.`, 'info');
      }
    } catch (err) {
      // Revert optimistic update on error
      if (alreadySaved) {
        setWishlist(prev => [...prev, furnitureId]);
      } else {
        setWishlist(prev => prev.filter(id => id !== furnitureId));
      }
      console.error('Wishlist toggle error:', err);
      showToast('Failed to update wishlist. Please try again.', 'error');
    } finally {
      setWishlistLoading(prev => ({ ...prev, [furnitureId]: false }));
    }
  };

  const handleAddToCart = async (item) => {
    setCartLoading(true);
    try {
      await cartAPI.addToCart({
        furniture: item.id,
        quantity: 1,
        wood_type: item.material || 'Burmese Teak',
        finishing: 'Melamine Glossy',
        custom_dimensions: item.dimensions || 'Standard',
        price: parseFloat(item.price)
      });
      setCartAdded(prev => ({ ...prev, [item.id]: true }));
      setTimeout(() => setCartAdded(prev => ({ ...prev, [item.id]: false })), 2000);
    } catch (e) {
      console.error(e);
      alert('Failed to add to cart. Please try again.');
    } finally {
      setCartLoading(false);
    }
  };

  const toggleCompare = (item) => {
    if (compareList.some(c => c.id === item.id)) {
      setCompareList(compareList.filter(c => c.id !== item.id));
    } else {
      if (compareList.length >= 3) {
        alert('You can compare a maximum of 3 items at a time.');
        return;
      }
      setCompareList([...compareList, item]);
    }
  };

  const addToBoard = (boardName, itemId) => {
    const list = designBoards[boardName] || [];
    if (list.includes(itemId)) return;
    setDesignBoards({ ...designBoards, [boardName]: [...list, itemId] });
    setActiveBoardSelect(null);
    alert(`Item saved to Board: ${boardName}`);
  };

  const filteredCatalog = catalogItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || 
      (item.category_name || '').toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = !searchQuery || 
      (item.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.material || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div style={{ padding: '24px', position: 'relative' }}>

      {/* Floating Toast Notification */}
      {toast && (
        <div style={{
          position: 'fixed', bottom: '28px', left: '50%', transform: 'translateX(-50%)',
          background: toast.type === 'error' ? '#ef4444' : toast.type === 'info' ? '#475569' : '#16a34a',
          color: '#fff', borderRadius: '12px', padding: '12px 24px',
          fontSize: '0.88rem', fontWeight: 700, boxShadow: '0 8px 25px rgba(0,0,0,0.25)',
          zIndex: 9999, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '8px',
          animation: 'slideUp 0.3s ease'
        }}>
          {toast.msg}
        </div>
      )}
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateX(-50%) translateY(20px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>

      {/* Category List & Quick AI Buttons */}
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', flex: 1, paddingBottom: '8px' }}>
          {catalogCategories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '8px 16px', borderRadius: '20px',
                border: `1.5px solid ${selectedCategory === cat ? '#8B4513' : (darkMode ? '#334155' : '#e2e8f0')}`,
                backgroundColor: selectedCategory === cat ? '#8B4513' : 'transparent',
                color: selectedCategory === cat ? '#fff' : (darkMode ? '#cbd5e1' : '#475569'),
                fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => setShowImgSearchModal(true)} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: darkMode ? '#334155' : '#f1f5f9', border: 'none', padding: '8px 14px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer', color: darkMode ? '#cbd5e1' : '#475569' }}>
            <FiCamera /> Image Search
          </button>
          <button onClick={() => setShowBudgetModal(true)} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#8B4513', border: 'none', padding: '8px 14px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer', color: '#fff' }}>
            💼 AI Budget Planner
          </button>
        </div>
      </div>

      {/* Compare Bar */}
      {compareList.length > 0 && (
        <div style={{
          position: 'fixed', bottom: '20px', right: '20px',
          backgroundColor: '#8B4513', color: '#fff', borderRadius: '30px',
          padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '14px',
          boxShadow: '0 10px 15px -3px rgba(0,0,0,0.3)', zIndex: 1000
        }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>Compare ({compareList.length} items)</span>
          <button onClick={() => setShowCompareModal(true)} style={{ background: '#fff', color: '#8B4513', border: 'none', borderRadius: '15px', padding: '6px 12px', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}>
            Compare Now
          </button>
          <button onClick={() => setCompareList([])} style={{ background: 'none', border: 'none', color: '#fff', fontSize: '0.75rem', cursor: 'pointer' }}>✕</button>
        </div>
      )}

      {/* Catalog Cards */}
      <h2 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.25rem', fontWeight: 700, marginBottom: '16px' }}>
        Furniture Catalog Models
      </h2>

      {filteredCatalog.length === 0 ? (
        <p style={{ color: '#64748b', marginBottom: '32px' }}>No items listed under this category.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px', marginBottom: '45px' }}>
          {filteredCatalog.map((item, idx) => {
            const isWishlisted = wishlist.includes(item.id);
            const isCompared = compareList.some(c => c.id === item.id);
            const basePrice = parseFloat(item.price) || 4500;
            const mrp = Math.round(basePrice * 1.3);
            const discount = Math.round(((mrp - basePrice) / mrp) * 100);
            const rating = (4.0 + (item.id % 10) * 0.08).toFixed(1);
            const reviewCount = (item.id * 37 + 120);
            const catIcons = { 'Living Room': '🛋️', 'Bedroom': '🛏️', 'Kitchen': '🍳', 'Dining': '🍽️', 'Office': '💼', 'Outdoor': '🌿', 'Kids Furniture': '🧸', 'Doors & Storage': '🚪' };
            const emoji = catIcons[item.category_name] || '🪑';
            const badges = ['BEST SELLER', 'TOP RATED', 'EXCLUSIVE', 'NEW ARRIVAL', 'LIMITED EDITION'];
            const badge = badges[item.id % badges.length];

            return (
              <div
                key={item.id}
                className="ecom-catalog-card"
                style={{ background: darkMode ? '#1e293b' : '#fff', borderColor: darkMode ? '#334155' : '#e2e8f0' }}
              >
                {/* Image Block */}
                <div className="ecom-catalog-image-wrap">
                  {/* Top-left badge */}
                  <span className="ecom-catalog-badge">{badge}</span>

                  {/* Wishlist Button (image corner) */}
                  <button
                    className={`ecom-catalog-wishlist ${isWishlisted ? 'active' : ''}`}
                    onClick={() => toggleWishlist(item.id, item.name)}
                    title={isWishlisted ? 'Remove from Wishlist' : 'Save to Wishlist'}
                    disabled={wishlistLoading[item.id]}
                    style={{ opacity: wishlistLoading[item.id] ? 0.6 : 1 }}
                  >
                    {wishlistLoading[item.id] ? '⏳' : isWishlisted ? '❤️' : '♡'}
                  </button>

                  {/* Product Visual */}
                  <div className="ecom-catalog-emoji-block" style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    {item.image_url ? (
                      <img src={item.image_url} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <span style={{ fontSize: '3.5rem', filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.15))' }}>{emoji}</span>
                    )}
                  </div>

                  {/* Hover Overlay */}
                  <div className="ecom-catalog-hover-overlay">
                    <button className="ecom-overlay-quick-view" onClick={() => handleBookClick(item)}>
                      ⚡ Quick Book
                    </button>
                  </div>
                </div>

                {/* Card Body */}
                <div className="ecom-catalog-body" style={{ color: darkMode ? '#f1f5f9' : '#1e293b' }}>
                  {/* Category */}
                  <p className="ecom-card-category">{item.category_name || 'Furniture'}</p>

                  {/* Title */}
                  <h3 className="ecom-catalog-title" style={{ color: darkMode ? '#f1f5f9' : '#1e293b' }}>
                    {item.name}
                  </h3>

                  {/* Ratings */}
                  <div className="ecom-rating-row">
                    {Array.from({ length: 5 }, (_, i) => (
                      <span key={i} style={{ color: i < Math.floor(parseFloat(rating)) ? '#f59e0b' : '#d1d5db', fontSize: '0.9rem' }}>★</span>
                    ))}
                    <span className="ecom-rating-value">{rating}</span>
                    <span className="ecom-review-count">({reviewCount.toLocaleString()})</span>
                  </div>

                  {/* Price Block */}
                  <div className="ecom-price-block">
                    <span className="ecom-price">₹{basePrice.toLocaleString('en-IN')}</span>
                    <span className="ecom-mrp">₹{mrp.toLocaleString('en-IN')}</span>
                    <span className="ecom-discount">{discount}% off</span>
                  </div>

                  {/* Specs */}
                  <div className="ecom-catalog-specs">
                    <span>📏 {item.dimensions || 'Standard Size'}</span>
                    <span>🪵 {item.material || 'Teak Wood'}</span>
                  </div>

                  {/* Delivery & Quality Tags */}
                  <div className="ecom-delivery-tags">
                    <span className="ecom-tag-green">✓ Free Delivery</span>
                    <span className="ecom-tag-blue">🛡 Quality Assured</span>
                  </div>

                  {/* Compare Row */}
                  <div className="ecom-compare-row">
                    <label className="ecom-compare-label" style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>
                      <input type="checkbox" checked={isCompared} onChange={() => toggleCompare(item)} style={{ accentColor: '#8B4513' }} />
                      Compare
                    </label>
                    <button
                      onClick={() => { setActiveBoardSelect(activeBoardSelect === item.id ? null : item.id); }}
                      className="ecom-pin-btn"
                      style={{ color: darkMode ? '#94a3b8' : '#64748b', borderColor: darkMode ? '#334155' : '#e2e8f0' }}
                    >
                      📌 Save
                    </button>
                  </div>

                  {/* Board Select Dropdown */}
                  {activeBoardSelect === item.id && (
                    <div className="ecom-board-dropdown" style={{ background: darkMode ? '#0f172a' : '#f8fafc', borderColor: '#e2e8f0' }}>
                      <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', marginBottom: '4px' }}>Add to Board:</p>
                      {Object.keys(designBoards).map(board => (
                        <button key={board} onClick={() => addToBoard(board, item.id)} className="ecom-board-btn">
                          + {board}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* CTA Buttons */}
                  <div className="ecom-card-actions" style={{ marginTop: '12px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    <button
                      onClick={() => handleAddToCart(item)}
                      style={{
                        flex: 1, background: cartAdded[item.id] ? '#22c55e' : 'linear-gradient(135deg, #8B4513, #D2691E)',
                        color: '#fff', border: 'none', borderRadius: '10px', padding: '10px 14px',
                        fontWeight: 800, fontSize: '0.82rem', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                        transition: 'all 0.2s'
                      }}
                    >
                      <FiShoppingCart size={14} />
                      {cartAdded[item.id] ? 'Added!' : 'Add to Cart'}
                    </button>
                    <button onClick={() => handleBookClick(item)} className="ecom-btn-book" style={{ flex: 1, fontSize: '0.82rem' }}>
                      Customize
                    </button>
                    <button
                      onClick={() => toggleWishlist(item.id, item.name)}
                      disabled={wishlistLoading[item.id]}
                      style={{
                        background: isWishlisted ? 'rgba(239,68,68,0.12)' : (darkMode ? '#334155' : '#f1f5f9'),
                        border: isWishlisted ? '1.5px solid rgba(239,68,68,0.3)' : `1.5px solid ${darkMode ? '#475569' : '#e2e8f0'}`,
                        borderRadius: '10px', padding: '10px 12px',
                        cursor: wishlistLoading[item.id] ? 'not-allowed' : 'pointer',
                        color: isWishlisted ? '#ef4444' : (darkMode ? '#94a3b8' : '#64748b'),
                        display: 'flex', alignItems: 'center', fontSize: '1rem',
                        transition: 'all 0.2s', opacity: wishlistLoading[item.id] ? 0.7 : 1,
                        transform: isWishlisted ? 'scale(1.08)' : 'scale(1)'
                      }}
                      title={isWishlisted ? 'Remove from Wishlist' : 'Save to Wishlist'}
                    >
                      {wishlistLoading[item.id] ? '⏳' : isWishlisted ? '❤️' : '🤍'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Design Boards & inspirations */}
      <h2 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.25rem', fontWeight: 700, marginBottom: '16px' }}>
        My Saved Design Boards
      </h2>
      <div style={{ display: 'flex', gap: '16px', marginBottom: '40px', flexWrap: 'wrap' }}>
        {Object.keys(designBoards).map(board => (
          <div key={board} style={{ background: darkMode ? '#1e293b' : '#fff', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, padding: '16px', borderRadius: '12px', minWidth: '180px' }}>
            <h4 style={{ fontWeight: 700, color: darkMode ? '#f1f5f9' : '#1e293b' }}>📂 {board}</h4>
            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{designBoards[board].length} items pinned</span>
          </div>
        ))}
      </div>

      {/* Image Search Modal */}
      {showImgSearchModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1001, padding: '16px' }}>
          <div style={{ background: darkMode ? '#1e293b' : '#fff', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, borderRadius: '16px', width: '100%', maxWidth: '440px', padding: '24px' }}>
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontWeight: 800, fontSize: '1.15rem', marginBottom: '8px' }}>
              Furniture Image Search
            </h3>
            <p style={{ color: '#64748b', fontSize: '0.8rem', marginBottom: '16px' }}>
              Upload any furniture layout to scan visual matches in our catalog database.
            </p>
            
            <div style={{ marginBottom: '20px' }}>
              <input type="file" accept="image/*" onChange={handleImgSearchUpload} />
            </div>

            {imgSearchLoading && <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Matching layout visual coordinates...</p>}

            {imgSearchMatch && (
              <div style={{ padding: '14px', borderRadius: '10px', background: darkMode ? '#0f172a' : '#f8fafc', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, fontSize: '0.8rem', color: darkMode ? '#cbd5e1' : '#475569' }}>
                <div style={{ marginBottom: '6px' }}>🌟 <strong>Similarity percentage:</strong> {imgSearchMatch.similarity}</div>
                <div style={{ marginBottom: '6px' }}>🪑 <strong>Matched Model:</strong> {imgSearchMatch.item.name}</div>
                <div>👤 <strong>Recommended builder:</strong> {imgSearchMatch.alternativeCarpenter.first_name} {imgSearchMatch.alternativeCarpenter.last_name}</div>
                
                <button onClick={() => { setShowImgSearchModal(false); handleBookClick(imgSearchMatch.item); }} style={{ width: '100%', background: '#8B4513', color: '#fff', border: 'none', borderRadius: '6px', padding: '8px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer', marginTop: '10px' }}>
                  Request Carpenter Quote
                </button>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
              <button onClick={() => { setShowImgSearchModal(false); setImgSearchMatch(null); }} style={{ padding: '8px 16px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: 'transparent', color: '#64748b', cursor: 'pointer' }}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* AI Budget Planner Modal */}
      {showBudgetModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1001, padding: '16px' }}>
          <div style={{ background: darkMode ? '#1e293b' : '#fff', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, borderRadius: '16px', width: '100%', maxWidth: '480px', padding: '24px' }}>
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontWeight: 800, fontSize: '1.2rem', marginBottom: '8px' }}>
              💼 AI Budget Planner & Material Guide
            </h3>
            
            <form onSubmit={generateBudgetPlan}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Target Budget (₹)</label>
                  <input type="number" value={budgetPlan.budget} onChange={e => setBudgetPlan({ ...budgetPlan, budget: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #ccc' }} required />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Room Type</label>
                  <select value={budgetPlan.room} onChange={e => setBudgetPlan({ ...budgetPlan, room: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #ccc' }}>
                    <option value="Living Room">Living Room</option>
                    <option value="Bedroom">Bedroom</option>
                  </select>
                </div>
              </div>
              <button type="submit" style={{ width: '100%', background: '#8B4513', color: '#fff', border: 'none', borderRadius: '8px', padding: '10px', fontWeight: 700, cursor: 'pointer', marginBottom: '16px' }}>
                Calculate Wood Plan
              </button>
            </form>

            {budgetResult && (
              <div style={{ padding: '14px', borderRadius: '10px', background: darkMode ? '#0f172a' : '#f8fafc', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, fontSize: '0.8rem' }}>
                <h4 style={{ fontWeight: 700, marginBottom: '8px' }}>Calculated plan matching limit:</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '10px' }}>
                  {budgetResult.plan.map((p, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #eee', paddingBottom: '4px' }}>
                      <span>{p.item} ({p.wood})</span>
                      <strong>₹{p.cost}</strong>
                    </div>
                  ))}
                </div>
                <div style={{ color: '#8B4513', fontWeight: 700 }}>⚠️ Material advice:</div>
                <p style={{ color: '#64748b', fontSize: '0.75rem', marginTop: '2px' }}>{budgetResult.woodCompare}</p>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
              <button onClick={() => { setShowBudgetModal(false); setBudgetResult(null); }} style={{ padding: '8px 16px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: 'transparent', color: '#64748b', cursor: 'pointer' }}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Compare Modal */}
      {showCompareModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1001, padding: '16px' }}>
          <div style={{ background: darkMode ? '#1e293b' : '#fff', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, borderRadius: '16px', width: '100%', maxWidth: '600px', padding: '24px' }}>
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontWeight: 800, fontSize: '1.2rem', marginBottom: '20px' }}>
              Compare Specs
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${compareList.length + 1}, 1fr)`, gap: '14px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.8rem', fontWeight: 700, color: '#64748b' }}>
                <div style={{ height: '40px' }}>Product</div>
                <div>Price</div>
                <div>Material</div>
                <div>Dimensions</div>
                <div>Est. Delivery</div>
              </div>
              {compareList.map(item => (
                <div key={item.id} style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.8rem', color: darkMode ? '#cbd5e1' : '#475569' }}>
                  <div style={{ fontWeight: 700, height: '40px', overflow: 'hidden' }}>{item.name}</div>
                  <div style={{ color: '#8B4513', fontWeight: 800 }}>₹{parseFloat(item.price).toLocaleString('en-IN')}</div>
                  <div>{item.material || 'Teak Wood'}</div>
                  <div>{item.dimensions || 'Standard'}</div>
                  <div>{item.duration_estimate || '5-7 Days'}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button onClick={() => setCompareList([])} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: '#ef4444', color: '#fff', cursor: 'pointer' }}>Clear All</button>
              <button onClick={() => setShowCompareModal(false)} style={{ padding: '8px 24px', borderRadius: '8px', border: 'none', background: '#8B4513', color: '#fff', cursor: 'pointer' }}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Customize & Book/Rent Modal */}
      {showBookingModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1001, padding: '16px' }}>
          <div style={{
            background: darkMode ? '#1e293b' : '#fff', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
            borderRadius: '16px', width: '100%', maxWidth: '550px', maxHeight: '90vh', overflowY: 'auto', padding: '24px'
          }}>
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontWeight: 800, fontSize: '1.2rem', marginBottom: '6px' }}>
              Customize and Estimate: {selectedItem?.name}
            </h3>

            {/* Rent vs Purchase toggle */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              <button type="button" onClick={() => setBookingType('purchase')} style={{ flex: 1, padding: '8px', borderRadius: '8px', border: 'none', background: bookingType === 'purchase' ? '#8B4513' : '#eee', color: bookingType === 'purchase' ? '#fff' : '#64748b', fontWeight: 700, cursor: 'pointer' }}>
                Buy Furniture
              </button>
              <button type="button" onClick={() => setBookingType('rent')} style={{ flex: 1, padding: '8px', borderRadius: '8px', border: 'none', background: bookingType === 'rent' ? '#8B4513' : '#eee', color: bookingType === 'rent' ? '#fff' : '#64748b', fontWeight: 700, cursor: 'pointer' }}>
                Rent Furniture
              </button>
            </div>
            
            {/* Cost Estimator Table */}
            <div style={{
              background: darkMode ? '#0f172a' : '#f8fafc',
              border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              padding: '14px', borderRadius: '12px', marginBottom: '20px', fontSize: '0.8rem'
            }}>
              <h4 style={{ fontWeight: 700, color: '#8B4513', marginBottom: '8px' }}>Smart Cost Estimator</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                <span>Wood Cost:</span> <strong>₹{costBreakdown.wood.toLocaleString()}</strong>
                <span>Labor:</span> <strong>₹{costBreakdown.labor.toLocaleString()}</strong>
                <span>Hardware Accessories:</span> <strong>₹{costBreakdown.hardware.toLocaleString()}</strong>
                <span>Finishing/Polish:</span> <strong>₹{costBreakdown.finishing.toLocaleString()}</strong>
                <span>Transportation:</span> <strong>₹{costBreakdown.transport.toLocaleString()}</strong>
                <span>Taxes (GST 18%):</span> <strong>₹{costBreakdown.taxes.toLocaleString()}</strong>
                <span style={{ borderTop: '1px solid #ccc', paddingTop: '6px', fontWeight: 700 }}>Final Custom Estimate:</span>
                <strong style={{ borderTop: '1px solid #ccc', paddingTop: '6px', fontSize: '1.05rem', color: '#8B4513' }}>
                  ₹{bookingType === 'rent' 
                    ? `${Math.round(costBreakdown.total * 0.05 * bookingForm.rentalMonths).toLocaleString()} (₹${Math.round(costBreakdown.total * 0.05)}/mo)` 
                    : costBreakdown.total.toLocaleString()
                  }
                </strong>
              </div>
            </div>

            <form onSubmit={handleBookingSubmit}>
              {bookingType === 'rent' && (
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Rental Duration (Months)</label>
                  <select value={bookingForm.rentalMonths} onChange={e => setBookingForm({ ...bookingForm, rentalMonths: parseInt(e.target.value) })} style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}` }}>
                    <option value={3}>3 Months</option>
                    <option value={6}>6 Months</option>
                    <option value={12}>12 Months (Extendable)</option>
                  </select>
                </div>
              )}

              {/* Carpenter list */}
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Preferred Carpenter</label>
                <select value={bookingForm.carpenter} onChange={e => setBookingForm({ ...bookingForm, carpenter: e.target.value })} style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b' }} required>
                  <option value="">Select carpenter...</option>
                  {carpenters.map(c => (
                    <option key={c.id} value={c.id}>{c.first_name} {c.last_name || c.username} (★{parseFloat(c.rating || 0).toFixed(1)})</option>
                  ))}
                </select>
              </div>

              {/* Wood & Color customization */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Wood Type</label>
                  <select value={bookingForm.woodType} onChange={e => setBookingForm({ ...bookingForm, woodType: e.target.value })} style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
                    <option value="Pine">Pine Wood</option>
                    <option value="Teak">Teak Wood</option>
                    <option value="Oak">Oak Wood</option>
                    <option value="Mahogany">Mahogany Wood</option>
                    <option value="Plywood">Engineered Plywood</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Polish Color</label>
                  <select value={bookingForm.color} onChange={e => setBookingForm({ ...bookingForm, color: e.target.value })} style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
                    <option value="Natural">Natural Polish</option>
                    <option value="Walnut">Walnut Dark</option>
                    <option value="Cherry">Cherry Rosewood</option>
                    <option value="White">Classic White lacquer</option>
                    <option value="Black">Matte Black lacquer</option>
                  </select>
                </div>
              </div>

              {/* Dimensions */}
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Dimensions (Length x Width x Height in ft)</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                  <input type="number" min="1" max="12" value={bookingForm.length} onChange={e => setBookingForm({ ...bookingForm, length: parseInt(e.target.value) || 1 })} style={{ padding: '8px', borderRadius: '8px', border: '1px solid #ccc' }} placeholder="Len" />
                  <input type="number" min="1" max="12" value={bookingForm.width} onChange={e => setBookingForm({ ...bookingForm, width: parseInt(e.target.value) || 1 })} style={{ padding: '8px', borderRadius: '8px', border: '1px solid #ccc' }} placeholder="Width" />
                  <input type="number" min="1" max="12" value={bookingForm.height} onChange={e => setBookingForm({ ...bookingForm, height: parseInt(e.target.value) || 1 })} style={{ padding: '8px', borderRadius: '8px', border: '1px solid #ccc' }} placeholder="Height" />
                </div>
              </div>

              {/* Polish & Material Quality */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Polish Finish</label>
                  <select value={bookingForm.polishType} onChange={e => setBookingForm({ ...bookingForm, polishType: e.target.value })} style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
                    <option value="Matte">Matte finish</option>
                    <option value="Gloss">High Gloss varnish</option>
                    <option value="Semi-Gloss">Semi-Gloss coating</option>
                    <option value="Melamine">Melamine waterproof polish</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Material Quality</label>
                  <select value={bookingForm.materialQuality} onChange={e => setBookingForm({ ...bookingForm, materialQuality: e.target.value })} style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
                    <option value="Standard">Standard (Local pine boards)</option>
                    <option value="Premium">Premium (Imported timbers)</option>
                    <option value="Luxury">Luxury (Bespoke fine grains)</option>
                  </select>
                </div>
              </div>

              {/* Booking slot calendar */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Date</label>
                  <input type="date" value={bookingForm.scheduled_date} onChange={e => setBookingForm({ ...bookingForm, scheduled_date: e.target.value })} style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}` }} required />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Time Slot</label>
                  <input type="time" value={bookingForm.scheduled_time} onChange={e => setBookingForm({ ...bookingForm, scheduled_time: e.target.value })} style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}` }} required />
                </div>
              </div>

              {/* Address */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Service Address</label>
                <textarea value={bookingForm.address} onChange={e => setBookingForm({ ...bookingForm, address: e.target.value })} placeholder="Worksite address..." style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, outline: 'none', minHeight: '50px' }} required />
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => setShowBookingModal(false)} style={{ padding: '10px 18px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: 'transparent', color: '#64748b', cursor: 'pointer' }}>Cancel</button>
                <button type="submit" disabled={bookingLoading} style={{ padding: '10px 24px', borderRadius: '8px', border: 'none', background: '#8B4513', color: '#fff', fontWeight: 700, cursor: 'pointer', opacity: bookingLoading ? 0.7 : 1 }}>
                  {bookingLoading ? 'Requesting...' : (bookingType === 'rent' ? 'Request Rent' : 'Confirm Order')}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Catalog;
