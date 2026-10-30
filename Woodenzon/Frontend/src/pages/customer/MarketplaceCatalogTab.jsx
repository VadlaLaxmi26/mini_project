import React, { useState, useMemo } from 'react';
import {
  CATEGORIES_LIST, ALL_SAMPLE_PRODUCTS, WOOD_TYPES, MATERIAL_TYPES
} from '../../data/furnitureDataset';
import {
  FiSearch, FiSliders, FiHeart, FiShoppingBag, FiZap,
  FiStar, FiEye, FiCheck, FiFilter, FiX
} from 'react-icons/fi';
import ProductDetailModal from './ProductDetailModal';

export default function MarketplaceCatalogTab({
  darkMode,
  onAddToCart,
  onBuyNow,
  wishlist = [],
  onToggleWishlist,
  initialCategory = 'all'
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWood, setSelectedWood] = useState('All Wood Types');
  const [selectedMaterial, setSelectedMaterial] = useState('All Materials');
  const [priceRange, setPriceRange] = useState(60000);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('recommended'); // 'recommended' | 'popularity' | 'price_low' | 'price_high' | 'rating' | 'newest'
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [detailProduct, setDetailProduct] = useState(null);

  // Filter & Sort logic
  const filteredProducts = useMemo(() => {
    return ALL_SAMPLE_PRODUCTS.filter((product) => {
      // Category filter
      if (selectedCategory !== 'all') {
        const matchCat = product.category === selectedCategory || product.parentCategory === selectedCategory;
        if (!matchCat) return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchText =
          product.title.toLowerCase().includes(q) ||
          product.woodType.toLowerCase().includes(q) ||
          product.category.toLowerCase().includes(q) ||
          (product.description && product.description.toLowerCase().includes(q));
        if (!matchText) return false;
      }

      // Wood type filter
      if (selectedWood !== 'All Wood Types' && product.woodType !== selectedWood) {
        return false;
      }

      // Material filter
      if (selectedMaterial !== 'All Materials' && product.material !== selectedMaterial) {
        return false;
      }

      // Price filter
      if (product.price > priceRange) {
        return false;
      }

      // Rating filter
      if (ratingFilter > 0 && (product.rating || 0) < ratingFilter) {
        return false;
      }

      // In stock
      if (inStockOnly && !product.inStock) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price_low') return a.price - b.price;
      if (sortBy === 'price_high') return b.price - a.price;
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      if (sortBy === 'popularity') return (b.reviewCount || 0) - (a.reviewCount || 0);
      if (sortBy === 'newest') return b.id - a.id;
      return 0; // recommended
    });
  }, [selectedCategory, searchQuery, selectedWood, selectedMaterial, priceRange, ratingFilter, inStockOnly, sortBy]);

  const cardBg = darkMode ? '#1e293b' : '#ffffff';
  const borderCol = darkMode ? '#334155' : '#e2e8f0';
  const textMain = darkMode ? '#f8fafc' : '#1e293b';
  const textMuted = darkMode ? '#94a3b8' : '#64748b';

  return (
    <div style={{ padding: '24px', maxWidth: '1350px', margin: '0 auto' }}>
      {/* Marketplace Header */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h1 style={{ margin: '0 0 6px 0', fontSize: '1.6rem', fontWeight: 900, color: textMain, display: 'flex', alignItems: 'center', gap: '8px' }}>
              🪵 Woodenzon Marketplace
            </h1>
            <p style={{ margin: 0, color: textMuted, fontSize: '0.88rem', fontWeight: 500 }}>
              Woodenzon: A vibrant online destination for stylish, durable, and handcrafted wooden furniture.
            </p>
          </div>

          {/* Search Bar & Sorting */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ position: 'relative', width: '280px' }}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search teak, dining table, toys..."
                style={{
                  width: '100%', padding: '10px 14px 10px 36px', borderRadius: '10px',
                  border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                  color: textMain, fontSize: '0.85rem', outline: 'none'
                }}
              />
              <FiSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: textMuted }} />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: '10px 14px', borderRadius: '10px',
                border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                color: textMain, fontSize: '0.85rem', fontWeight: 600, outline: 'none'
              }}
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="popularity">Sort: Most Popular</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="rating">Highest Rated (★ 4.9+)</option>
              <option value="newest">New Arrivals</option>
            </select>
          </div>
        </div>
      </div>

      {/* Horizontal Category Carousel / Filter Pills */}
      <div style={{
        display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '14px',
        marginBottom: '24px', borderBottom: `1px solid ${borderCol}`, scrollbarWidth: 'thin'
      }}>
        {CATEGORIES_LIST.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              style={{
                background: isSelected ? 'linear-gradient(135deg, #8B4513, #D2691E)' : darkMode ? '#1e293b' : '#ffffff',
                color: isSelected ? '#ffffff' : textMain,
                border: `1.5px solid ${isSelected ? '#8B4513' : borderCol}`,
                padding: '8px 16px', borderRadius: '24px',
                fontSize: '0.82rem', fontWeight: isSelected ? 800 : 600,
                cursor: 'pointer', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '6px',
                boxShadow: isSelected ? '0 4px 12px rgba(139,69,19,0.25)' : 'none',
                transition: 'all 0.15s'
              }}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Main Grid with Filter Sidebar & Product Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '28px' }}>
        {/* Left Filter Sidebar */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Filter Container */}
          <div style={{
            background: cardBg, border: `1px solid ${borderCol}`,
            borderRadius: '16px', padding: '20px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h4 style={{ margin: 0, color: textMain, fontSize: '0.95rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <FiFilter color="#8B4513" /> Filters
              </h4>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedWood('All Wood Types');
                  setSelectedMaterial('All Materials');
                  setPriceRange(60000);
                  setRatingFilter(0);
                  setInStockOnly(false);
                  setSearchQuery('');
                }}
                style={{ background: 'none', border: 'none', color: '#8B4513', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', padding: 0 }}
              >
                Reset All
              </button>
            </div>

            {/* Price Range Slider */}
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>
                <span>Max Price</span>
                <span style={{ color: '#8B4513' }}>₹{priceRange.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range" min="1000" max="60000" step="1000"
                value={priceRange} onChange={(e) => setPriceRange(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#8B4513', cursor: 'pointer' }}
              />
            </div>

            {/* Wood Species Filter */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: textMuted, marginBottom: '6px' }}>
                Wood Species
              </label>
              <select
                value={selectedWood} onChange={(e) => setSelectedWood(e.target.value)}
                style={{
                  width: '100%', padding: '8px', borderRadius: '8px',
                  border: `1.5px solid ${borderCol}`, background: darkMode ? '#0f172a' : '#f8fafc',
                  color: textMain, fontSize: '0.82rem', outline: 'none'
                }}
              >
                {WOOD_TYPES.map((w) => (
                  <option key={w} value={w}>{w}</option>
                ))}
              </select>
            </div>

            {/* In Stock Only Checkbox */}
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.82rem', fontWeight: 600, color: textMain }}>
              <input
                type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)}
                style={{ accentColor: '#8B4513' }}
              />
              In-Stock Only
            </label>
          </div>
        </aside>

        {/* Product Cards Grid */}
        <main>
          {filteredProducts.length === 0 ? (
            <div style={{
              background: cardBg, border: `1px solid ${borderCol}`,
              borderRadius: '20px', padding: '60px 20px', textAlign: 'center'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🪵🔍</div>
              <h3 style={{ margin: '0 0 8px 0', color: textMain, fontSize: '1.2rem', fontWeight: 700 }}>No Products Match Your Filter</h3>
              <p style={{ margin: 0, color: textMuted, fontSize: '0.85rem' }}>Try adjusting price ranges, wood species, or search keywords.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px' }}>
              {filteredProducts.map((product) => {
                const isWish = wishlist.includes(product.id);
                return (
                  <div
                    key={product.id}
                    style={{
                      background: cardBg, border: `1px solid ${borderCol}`,
                      borderRadius: '18px', overflow: 'hidden',
                      display: 'flex', flexDirection: 'column',
                      boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
                      position: 'relative', transition: 'transform 0.2s, box-shadow 0.2s'
                    }}
                  >
                    {/* Thumbnail & Badges */}
                    <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                      <img
                        src={product.image} alt={product.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', cursor: 'pointer' }}
                        onClick={() => setDetailProduct(product)}
                      />

                      {/* Wishlist Button */}
                      <button
                        onClick={() => onToggleWishlist && onToggleWishlist(product.id)}
                        style={{
                          position: 'absolute', top: '12px', right: '12px',
                          background: 'rgba(255,255,255,0.9)', color: isWish ? '#ef4444' : '#64748b',
                          border: 'none', width: '34px', height: '34px', borderRadius: '50%',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.2)', zIndex: 2
                        }}
                        title={isWish ? 'Remove from Wishlist' : 'Add to Wishlist'}
                      >
                        <FiHeart size={16} fill={isWish ? '#ef4444' : 'none'} />
                      </button>

                      {product.badge && (
                        <span style={{
                          position: 'absolute', top: '12px', left: '12px',
                          background: '#8B4513', color: '#fff', padding: '3px 8px',
                          borderRadius: '6px', fontSize: '0.68rem', fontWeight: 800
                        }}>
                          {product.badge}
                        </span>
                      )}

                      {/* Quick View Button on Hover */}
                      <button
                        onClick={() => setDetailProduct(product)}
                        style={{
                          position: 'absolute', bottom: '10px', left: '50%', transform: 'translateX(-50%)',
                          background: 'rgba(0,0,0,0.75)', color: '#fff', border: 'none',
                          padding: '6px 14px', borderRadius: '20px', fontSize: '0.72rem', fontWeight: 700,
                          cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', backdropFilter: 'blur(4px)'
                        }}
                      >
                        <FiEye size={12} /> Quick View
                      </button>
                    </div>

                    {/* Product Details */}
                    <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                      <span style={{
                        fontSize: '0.72rem', color: '#8B4513', fontWeight: 800,
                        textTransform: 'uppercase', marginBottom: '4px'
                      }}>
                        🪵 {product.woodType}
                      </span>

                      <h3
                        onClick={() => setDetailProduct(product)}
                        style={{
                          margin: '0 0 6px 0', fontSize: '0.98rem', fontWeight: 700,
                          color: textMain, lineHeight: '1.4', cursor: 'pointer'
                        }}
                      >
                        {product.title}
                      </h3>

                      {/* Rating */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px', fontSize: '0.78rem' }}>
                        <span style={{ color: '#f59e0b' }}>★</span>
                        <span style={{ fontWeight: 700, color: textMain }}>{product.rating || 4.9}</span>
                        <span style={{ color: textMuted }}>({product.reviewCount || 180})</span>
                      </div>

                      {/* Price Section */}
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: 'auto', marginBottom: '16px' }}>
                        <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#8B4513' }}>
                          ₹{product.price.toLocaleString('en-IN')}
                        </span>
                        {product.originalPrice && (
                          <span style={{ textDecoration: 'line-through', color: textMuted, fontSize: '0.85rem' }}>
                            ₹{product.originalPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>

                      {/* Action Buttons: Add to Cart & Buy Now */}
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                        <button
                          onClick={() => onAddToCart && onAddToCart(product, 1)}
                          style={{
                            background: darkMode ? '#0f172a' : '#f8fafc',
                            border: `1.5px solid ${borderCol}`, borderRadius: '10px',
                            padding: '9px', color: textMain, fontSize: '0.78rem',
                            fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px'
                          }}
                        >
                          <FiShoppingBag size={14} /> To Cart
                        </button>
                        <button
                          onClick={() => onBuyNow && onBuyNow(product, 1)}
                          style={{
                            background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                            border: 'none', borderRadius: '10px',
                            padding: '9px', color: '#fff', fontSize: '0.78rem',
                            fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px',
                            boxShadow: '0 2px 8px rgba(139,69,19,0.25)'
                          }}
                        >
                          <FiZap size={14} /> Buy Now
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* Product Detail Modal */}
      {detailProduct && (
        <ProductDetailModal
          product={detailProduct}
          isOpen={!!detailProduct}
          onClose={() => setDetailProduct(null)}
          onAddToCart={onAddToCart}
          onBuyNow={onBuyNow}
          isWishlisted={wishlist.includes(detailProduct.id)}
          onToggleWishlist={onToggleWishlist}
          darkMode={darkMode}
        />
      )}
    </div>
  );
}
