import { useState, useEffect, useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { servicesAPI } from '../services/api';
import { 
  ALL_SAMPLE_PRODUCTS, 
  CATEGORIES_LIST, 
  WOOD_TYPES, 
  MATERIAL_TYPES, 
  BRANDS_COLLECTIONS, 
  SIZE_CATEGORIES, 
  CARPENTERS_DATABASE 
} from '../data/furnitureDataset';
import QuickViewModal from '../components/QuickViewModal';
import CarpenterProfileModal from '../components/CarpenterProfileModal';
import { 
  FiSearch, 
  FiFilter, 
  FiGrid, 
  FiList, 
  FiStar, 
  FiHeart, 
  FiShoppingBag, 
  FiZap, 
  FiEye, 
  FiCheck, 
  FiSliders, 
  FiTruck, 
  FiShield, 
  FiTag, 
  FiX,
  FiAward,
  FiUser,
  FiChevronLeft,
  FiChevronRight
} from 'react-icons/fi';

const QUICK_CATEGORY_LINKS = [
  { label: '☰ All Furniture Store', category: 'all', discount: null, icon: '🪵' },
  { label: '🔥 Mega Deals 50% Off', category: 'all', discount: 40, icon: '🔥' },
  { label: '⛓️ Wrought Iron & Wood', category: 'Iron & Wood Work', discount: null, icon: '⛓️' },
  { label: '🛋️ Living Room', category: 'Living Room', discount: null, icon: '🛋️' },
  { label: '🛏️ Bedroom & Beds', category: 'Bedroom', discount: null, icon: '🛏️' },
  { label: '🍽️ Dining & Kitchen', category: 'Dining', discount: null, icon: '🍽️' },
  { label: '💼 Office & Study', category: 'Study & Office', discount: null, icon: '💼' },
  { label: '🚪 Storage & Mandir', category: 'Doors & Storage', discount: null, icon: '🚪' },
  { label: '🌿 Outdoor Teak & Cast Iron', category: 'Balcony & Outdoor', discount: null, icon: '🌿' },
  { label: '🧸 Kids Furniture', category: 'Kids Furniture', discount: null, icon: '🧸' }
];

function PublicCatalog({ onAddToCart, onBuyNow, cartItems = [], wishlist = [], onToggleWishlist }) {
  const location = useLocation();
  const [allProducts, setAllProducts] = useState(ALL_SAMPLE_PRODUCTS);
  const [loading, setLoading] = useState(false);

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedWood, setSelectedWood] = useState('All Wood Types');
  const [selectedMaterial, setSelectedMaterial] = useState('All Materials');
  const [selectedBrand, setSelectedBrand] = useState('All Brands');
  const [selectedSize, setSelectedSize] = useState('All Sizes');
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [minRating, setMinRating] = useState(0);
  const [minDiscount, setMinDiscount] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [assuredOnly, setAssuredOnly] = useState(false);
  const [sortBy, setSortBy] = useState('popularity'); // 'popularity' | 'price-asc' | 'price-desc' | 'rating' | 'discount'
  const [viewMode, setViewMode] = useState('grid');
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);

  // Quick View & Carpenter Modals State
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [activeCarpenterId, setActiveCarpenterId] = useState(null);
  const [toastMsg, setToastMsg] = useState(null);

  const topDealsScrollRef = useRef(null);

  // Sync search / category from URL query parameters
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const search = params.get('search');
    const category = params.get('category');
    const discount = params.get('discount');
    const wood = params.get('wood');
    
    if (search) setSearchQuery(search);
    else setSearchQuery('');

    if (category) setSelectedCategory(category);
    else if (!params.has('category') && !search) setSelectedCategory('all');

    if (discount) setMinDiscount(Number(discount));
    else setMinDiscount(0);

    if (wood) setSelectedWood(wood);
  }, [location.search]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const scrollDeals = (direction) => {
    if (topDealsScrollRef.current) {
      const scrollAmt = direction === 'left' ? -320 : 320;
      topDealsScrollRef.current.scrollBy({ left: scrollAmt, behavior: 'smooth' });
    }
  };

  // Filter products
  const filteredProducts = allProducts.filter((product) => {
    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = (product.title || product.name || '').toLowerCase().includes(q);
      const matchDesc = (product.description || '').toLowerCase().includes(q);
      const matchCat = (product.category || '').toLowerCase().includes(q);
      const matchWood = (product.woodType || '').toLowerCase().includes(q);
      const matchMaterial = (product.material || '').toLowerCase().includes(q);
      const matchBrand = (product.brand || '').toLowerCase().includes(q);
      const matchTags = (product.tags || []).some(t => t.toLowerCase().includes(q));
      if (!matchTitle && !matchDesc && !matchCat && !matchWood && !matchMaterial && !matchBrand && !matchTags) {
        return false;
      }
    }

    // Category
    if (selectedCategory !== 'all') {
      const catA = (product.category || '').toLowerCase();
      const catB = selectedCategory.toLowerCase();
      if (catA !== catB && !catA.includes(catB) && !catB.includes(catA)) {
        return false;
      }
    }

    // Wood Type
    if (selectedWood !== 'All Wood Types') {
      if (!(product.woodType || '').toLowerCase().includes(selectedWood.toLowerCase().split(' ')[0])) {
        return false;
      }
    }

    // Material
    if (selectedMaterial !== 'All Materials') {
      if ((product.material || '').toLowerCase() !== selectedMaterial.toLowerCase()) {
        return false;
      }
    }

    // Brand
    if (selectedBrand !== 'All Brands') {
      if ((product.brand || '').toLowerCase() !== selectedBrand.toLowerCase()) {
        return false;
      }
    }

    // Size
    if (selectedSize !== 'All Sizes') {
      if ((product.size || '').toLowerCase() !== selectedSize.toLowerCase()) {
        return false;
      }
    }

    // Price
    if (product.price < priceRange[0] || product.price > priceRange[1]) {
      return false;
    }

    // Rating
    if (minRating > 0 && (product.rating || 4.5) < minRating) {
      return false;
    }

    // Discount
    const disc = product.discountPercent || 40;
    if (minDiscount > 0 && disc < minDiscount) {
      return false;
    }

    // In stock
    if (inStockOnly && !product.inStock) {
      return false;
    }

    // Assured
    if (assuredOnly && !product.isAssured) {
      return false;
    }

    return true;
  });

  // Sort
  filteredProducts.sort((a, b) => {
    if (sortBy === 'price-asc') return (a.price || 0) - (b.price || 0);
    if (sortBy === 'price-desc') return (b.price || 0) - (a.price || 0);
    if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
    if (sortBy === 'discount') return (b.discountPercent || 0) - (a.discountPercent || 0);
    return (b.reviewCount || 0) - (a.reviewCount || 0);
  });

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedWood('All Wood Types');
    setSelectedMaterial('All Materials');
    setSelectedBrand('All Brands');
    setSelectedSize('All Sizes');
    setPriceRange([0, 100000]);
    setMinRating(0);
    setMinDiscount(0);
    setInStockOnly(false);
    setAssuredOnly(false);
    setSortBy('popularity');
  };

  const topDealsList = [...ALL_SAMPLE_PRODUCTS].sort((a, b) => b.discountPercent - a.discountPercent).slice(0, 8);

  const activeFiltersCount = 
    (selectedCategory !== 'all' ? 1 : 0) +
    (selectedWood !== 'All Wood Types' ? 1 : 0) +
    (selectedMaterial !== 'All Materials' ? 1 : 0) +
    (selectedBrand !== 'All Brands' ? 1 : 0) +
    (selectedSize !== 'All Sizes' ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (minDiscount > 0 ? 1 : 0) +
    (priceRange[1] < 100000 ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (assuredOnly ? 1 : 0);

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', paddingTop: '108px', paddingBottom: '60px', width: '100%' }}>
      
      {/* Toast Notification */}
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
            fontWeight: 800
          }}
        >
          <FiCheck size={18} color="#16a34a" /> {toastMsg}
        </div>
      )}

      {/* 1. HORIZONTAL FULL-WIDTH CATEGORY QUICK PILLS */}
      <section style={{ background: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: '10px 24px', overflowX: 'auto' }} className="no-scrollbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: 'max-content' }}>
          {QUICK_CATEGORY_LINKS.map((linkItem, idx) => {
            const isSelected = 
              (linkItem.category === 'all' && !linkItem.discount && selectedCategory === 'all' && minDiscount === 0) ||
              (linkItem.discount === 40 && minDiscount === 40) ||
              (linkItem.category !== 'all' && selectedCategory.toLowerCase() === linkItem.category.toLowerCase());

            return (
              <button
                key={idx}
                onClick={() => {
                  setSelectedCategory(linkItem.category);
                  if (linkItem.discount) setMinDiscount(linkItem.discount);
                  else setMinDiscount(0);
                }}
                style={{
                  padding: '7px 14px',
                  borderRadius: '20px',
                  border: isSelected ? '1.5px solid #8B4513' : '1px solid #e2e8f0',
                  background: isSelected ? '#8B4513' : '#f8fafc',
                  color: isSelected ? '#ffffff' : '#1e293b',
                  fontSize: '0.825rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.15s ease'
                }}
              >
                <span>{linkItem.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. TOP LIVE DEALS AUTO-SCROLLING RIBBON */}
      <section style={{ background: '#fffbeb', borderBottom: '1.5px solid #fed7aa', padding: '10px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#dc2626', color: '#fff', padding: '4px 10px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 900, flexShrink: 0 }}>
            <FiZap size={13} fill="#fff" /> TOP LIVE DEALS:
          </div>

          {/* Deals Scroll container */}
          <div
            ref={topDealsScrollRef}
            className="no-scrollbar custom-horizontal-scroll"
            style={{
              display: 'flex',
              gap: '12px',
              overflowX: 'auto',
              flex: 1,
              alignItems: 'center'
            }}
          >
            {topDealsList.map((deal) => (
              <div
                key={deal.id}
                onClick={() => setQuickViewProduct(deal)}
                style={{
                  background: '#ffffff',
                  border: '1px solid #fed7aa',
                  borderRadius: '12px',
                  padding: '5px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  cursor: 'pointer',
                  flexShrink: 0,
                  transition: 'transform 0.15s ease'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              >
                <img src={deal.image} alt={deal.title} style={{ width: '32px', height: '32px', borderRadius: '6px', objectFit: 'cover' }} />
                <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0f172a' }}>{deal.title.slice(0, 24)}...</span>
                <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#16a34a', background: '#dcfce7', padding: '2px 6px', borderRadius: '4px' }}>
                  {deal.discountPercent}% OFF
                </span>
                <span style={{ fontSize: '0.85rem', fontWeight: 900, color: '#8B4513' }}>
                  ₹{deal.price.toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', gap: '4px', flexShrink: 0 }}>
            <button
              onClick={() => scrollDeals('left')}
              style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#ffffff', border: '1px solid #fed7aa', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
            >
              <FiChevronLeft size={14} color="#78350f" />
            </button>
            <button
              onClick={() => scrollDeals('right')}
              style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#ffffff', border: '1px solid #fed7aa', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
            >
              <FiChevronRight size={14} color="#78350f" />
            </button>
          </div>

        </div>
      </section>

      {/* 3. FULL-SCREEN CATALOG HEADER & QUICK ACTION BAR */}
      <section style={{ padding: '20px 28px 10px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
          
          {/* Title & Active Filter Tags */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>
                {searchQuery ? `Search Results for "${searchQuery}"` : selectedCategory !== 'all' ? selectedCategory : 'Handcrafted Hardwood & Wrought Iron Collection'}
              </h1>
              <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '0.75rem', fontWeight: 800, padding: '3px 8px', borderRadius: '6px' }}>
                {filteredProducts.length} Designs Live
              </span>
            </div>

            {/* Quick Timber Filters */}
            <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
              {['All Wood Types', 'Burma Teak', 'Indian Sheesham', 'American Walnut', 'White Oak', 'Wrought Iron'].map((w) => {
                const isSelected = (w === 'All Wood Types' && selectedWood === 'All Wood Types') || selectedWood.toLowerCase().includes(w.toLowerCase().split(' ')[0]);
                return (
                  <button
                    key={w}
                    onClick={() => setSelectedWood(w)}
                    style={{
                      padding: '4px 10px',
                      borderRadius: '8px',
                      border: isSelected ? '1.5px solid #8B4513' : '1px solid #cbd5e1',
                      background: isSelected ? '#fdf6f0' : '#ffffff',
                      color: isSelected ? '#8B4513' : '#64748b',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    {w}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sorters & Filter Drawer Trigger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            
            {/* Filter Drawer Toggle */}
            <button
              onClick={() => setShowFilterDrawer(true)}
              style={{
                padding: '9px 16px',
                borderRadius: '10px',
                border: activeFiltersCount > 0 ? '1.5px solid #8B4513' : '1px solid #cbd5e1',
                background: activeFiltersCount > 0 ? '#fdf6f0' : '#ffffff',
                color: activeFiltersCount > 0 ? '#8B4513' : '#1e293b',
                fontWeight: 800,
                fontSize: '0.825rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <FiSliders size={15} />
              <span>Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
            </button>

            {/* Sort Select */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: '9px 14px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                background: '#ffffff',
                color: '#1e293b',
                fontWeight: 800,
                fontSize: '0.825rem',
                cursor: 'pointer'
              }}
            >
              <option value="popularity">🔥 Sort by Popularity</option>
              <option value="price-asc">💰 Price: Low to High</option>
              <option value="price-desc">💎 Price: High to Low</option>
              <option value="rating">⭐ Customer Rating (High to Low)</option>
              <option value="discount">🏷️ Highest Discount %</option>
            </select>

            {/* View Mode */}
            <div style={{ display: 'flex', border: '1px solid #cbd5e1', borderRadius: '10px', overflow: 'hidden', background: '#ffffff' }}>
              <button
                onClick={() => setViewMode('grid')}
                style={{
                  padding: '8px 10px',
                  border: 'none',
                  background: viewMode === 'grid' ? '#8B4513' : '#ffffff',
                  color: viewMode === 'grid' ? '#ffffff' : '#64748b',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center'
                }}
                title="Grid View"
              >
                <FiGrid size={16} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                style={{
                  padding: '8px 10px',
                  border: 'none',
                  background: viewMode === 'list' ? '#8B4513' : '#ffffff',
                  color: viewMode === 'list' ? '#ffffff' : '#64748b',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center'
                }}
                title="List View"
              >
                <FiList size={16} />
              </button>
            </div>

            {/* Clear All Filters Button */}
            {activeFiltersCount > 0 && (
              <button
                onClick={clearAllFilters}
                style={{
                  padding: '8px 12px',
                  borderRadius: '10px',
                  border: 'none',
                  background: '#fee2e2',
                  color: '#dc2626',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <FiX size={14} /> Clear All
              </button>
            )}

          </div>
        </div>
      </section>

      {/* 4. FULL-SCREEN PRODUCT GRID */}
      <section style={{ padding: '16px 28px' }}>
        {filteredProducts.length === 0 ? (
          <div style={{ background: '#ffffff', borderRadius: '24px', padding: '60px 20px', textAlign: 'center', border: '1px solid #e2e8f0', margin: '20px 0' }}>
            <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🔍</div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0f172a', marginBottom: '6px' }}>
              No Matching Furniture Found
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '20px' }}>
              Try loosening your filters or search for another solid wood species like <strong>Teak</strong>, <strong>Sheesham</strong>, or <strong>Wrought Iron</strong>.
            </p>
            <button
              onClick={clearAllFilters}
              style={{ background: '#8B4513', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: '10px', fontWeight: 800, fontSize: '0.85rem', cursor: 'pointer' }}
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(260px, 1fr))' : '1fr',
              gap: '20px'
            }}
          >
            {filteredProducts.map((product) => {
              const isWishlisted = wishlist.includes(product.id);
              const carpenter = CARPENTERS_DATABASE[product.carpenterId] || CARPENTERS_DATABASE['david-sharma'];

              return (
                <div
                  key={product.id}
                  onClick={() => setQuickViewProduct(product)}
                  style={{
                    background: '#ffffff',
                    borderRadius: '18px',
                    overflow: 'hidden',
                    border: '1.5px solid #e2e8f0',
                    display: 'flex',
                    flexDirection: viewMode === 'grid' ? 'column' : 'row',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.borderColor = '#8B4513';
                    e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = '#e2e8f0';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {/* Image Container */}
                  <div style={{ position: 'relative', height: viewMode === 'grid' ? '210px' : '180px', width: viewMode === 'grid' ? '100%' : '260px', flexShrink: 0, background: '#f8fafc' }}>
                    <img src={product.image} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    
                    {/* Discount & Material Badges */}
                    <div style={{ position: 'absolute', top: '10px', left: '10px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ background: '#16a34a', color: '#fff', fontSize: '0.68rem', fontWeight: 900, padding: '3px 7px', borderRadius: '6px' }}>
                        {product.discountPercent}% OFF
                      </span>
                      {product.material && product.material.includes('Iron') && (
                        <span style={{ background: '#0284c7', color: '#fff', fontSize: '0.65rem', fontWeight: 900, padding: '2px 6px', borderRadius: '4px' }}>
                          ⛓️ Wrought Iron
                        </span>
                      )}
                    </div>

                    {/* Wishlist Heart */}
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
                        cursor: 'pointer',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.15)'
                      }}
                    >
                      <FiHeart size={16} color={isWishlisted ? '#dc2626' : '#64748b'} fill={isWishlisted ? '#dc2626' : 'none'} />
                    </button>
                  </div>

                  {/* Product Details */}
                  <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      {/* Wood type & rating */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#8B4513' }}>
                          🪵 {product.woodType}
                        </span>
                        <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#f59e0b', display: 'flex', alignItems: 'center', gap: '2px' }}>
                          <FiStar size={12} fill="#f59e0b" /> {product.rating} ({product.reviewCount})
                        </span>
                      </div>

                      {/* Title */}
                      <h3 style={{ fontSize: '0.95rem', fontWeight: 900, color: '#0f172a', margin: '0 0 6px', lineHeight: 1.3, minHeight: viewMode === 'grid' ? '38px' : 'auto' }}>
                        {product.title}
                      </h3>

                      {/* Master Carpenter Tag */}
                      <div
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveCarpenterId(product.carpenterId);
                        }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          background: '#f8fafc',
                          padding: '3px 8px',
                          borderRadius: '6px',
                          border: '1px solid #e2e8f0',
                          fontSize: '0.68rem',
                          color: '#475569',
                          fontWeight: 700,
                          marginBottom: '10px'
                        }}
                      >
                        <img src={carpenter.avatar} alt={carpenter.name} style={{ width: '16px', height: '16px', borderRadius: '50%', objectFit: 'cover' }} />
                        <span>Crafted by <strong>{carpenter.name.split(' ')[1]}</strong></span>
                      </div>

                      {/* Price row */}
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '12px' }}>
                        <span style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0f172a' }}>
                          ₹{product.price.toLocaleString('en-IN')}
                        </span>
                        <span style={{ fontSize: '0.8rem', textDecoration: 'line-through', color: '#94a3b8' }}>
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddToCart(product, 1);
                          showToast(`Added "${product.title}" to cart! 🛒`);
                        }}
                        style={{
                          flex: 1,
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

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onBuyNow(product, 1);
                        }}
                        style={{
                          padding: '9px 14px',
                          borderRadius: '10px',
                          border: '1.5px solid #8B4513',
                          background: '#fff',
                          color: '#8B4513',
                          fontWeight: 800,
                          fontSize: '0.825rem',
                          cursor: 'pointer'
                        }}
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 5. SLIDE-OUT ADVANCED FILTER DRAWER */}
      {showFilterDrawer && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(6px)',
            zIndex: 999999,
            display: 'flex',
            justifyContent: 'flex-end'
          }}
          onClick={() => setShowFilterDrawer(false)}
        >
          <div
            style={{
              background: '#ffffff',
              width: '100%',
              maxWidth: '380px',
              height: '100%',
              padding: '24px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #e2e8f0', paddingBottom: '14px' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>
                  Advanced Filters
                </h3>
                <button
                  onClick={() => setShowFilterDrawer(false)}
                  style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}
                >
                  <FiX size={20} />
                </button>
              </div>

              {/* Price Filter */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ fontSize: '0.825rem', fontWeight: 800, color: '#0f172a', display: 'block', marginBottom: '6px' }}>
                  Max Price: ₹{priceRange[1].toLocaleString('en-IN')}
                </label>
                <input
                  type="range"
                  min="5000"
                  max="100000"
                  step="2500"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                  style={{ width: '100%', accentColor: '#8B4513', cursor: 'pointer' }}
                />
              </div>

              {/* Brand Filter */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ fontSize: '0.825rem', fontWeight: 800, color: '#0f172a', display: 'block', marginBottom: '6px' }}>
                  Brand Collection
                </label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                >
                  {BRANDS_COLLECTIONS.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              {/* Material Filter */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ fontSize: '0.825rem', fontWeight: 800, color: '#0f172a', display: 'block', marginBottom: '6px' }}>
                  Material & Frame
                </label>
                <select
                  value={selectedMaterial}
                  onChange={(e) => setSelectedMaterial(e.target.value)}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                >
                  {MATERIAL_TYPES.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              {/* Size Filter */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ fontSize: '0.825rem', fontWeight: 800, color: '#0f172a', display: 'block', marginBottom: '6px' }}>
                  Furniture Dimensions / Size
                </label>
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                >
                  {SIZE_CATEGORIES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              {/* Minimum Rating */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ fontSize: '0.825rem', fontWeight: 800, color: '#0f172a', display: 'block', marginBottom: '6px' }}>
                  Minimum Customer Rating
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[4.5, 4.8, 4.9].map((r) => (
                    <button
                      key={r}
                      onClick={() => setMinRating(minRating === r ? 0 : r)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '8px',
                        border: minRating === r ? '1.5px solid #8B4513' : '1px solid #cbd5e1',
                        background: minRating === r ? '#fdf6f0' : '#ffffff',
                        color: minRating === r ? '#8B4513' : '#475569',
                        fontWeight: 800,
                        fontSize: '0.78rem',
                        cursor: 'pointer'
                      }}
                    >
                      ⭐ {r}+ Stars
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
              <button
                onClick={clearAllFilters}
                style={{ flex: 1, padding: '10px', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#fff', color: '#475569', fontWeight: 800, cursor: 'pointer' }}
              >
                Reset
              </button>
              <button
                onClick={() => setShowFilterDrawer(false)}
                style={{ flex: 1, padding: '10px', borderRadius: '10px', border: 'none', background: '#8B4513', color: '#fff', fontWeight: 800, cursor: 'pointer' }}
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(p, qty) => {
          onAddToCart(p, qty);
          setQuickViewProduct(null);
          showToast(`Added ${qty}x "${p.title || p.name}" to cart! 🛒`);
        }}
        onBuyNow={(p, qty) => {
          onBuyNow(p, qty);
          setQuickViewProduct(null);
        }}
        isWishlisted={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
        onToggleWishlist={onToggleWishlist}
        onViewCarpenterProfile={(carpId) => {
          setQuickViewProduct(null);
          setActiveCarpenterId(carpId);
        }}
      />

      {/* Carpenter Profile Modal */}
      <CarpenterProfileModal
        carpenterId={activeCarpenterId}
        isOpen={!!activeCarpenterId}
        onClose={() => setActiveCarpenterId(null)}
        onSelectProduct={(p) => setQuickViewProduct(p)}
      />
    </div>
  );
}

export default PublicCatalog;
