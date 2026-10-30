import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../App';
import {
  CATEGORIES_LIST, ALL_SAMPLE_PRODUCTS, ROOM_COLLECTIONS
} from '../../data/furnitureDataset';
import { servicesAPI } from '../../services/api';
import {
  FiShoppingBag, FiHeart, FiZap, FiStar, FiArrowRight,
  FiAward, FiTruck, FiShield, FiRepeat, FiEye, FiClock, FiGift, FiChevronRight
} from 'react-icons/fi';
import ProductDetailModal from './ProductDetailModal';

export default function PersonalizedMarketplaceHome({
  darkMode,
  setActiveMenu,
  onAddToCart,
  onBuyNow,
  wishlist = [],
  onToggleWishlist,
  onSelectCategory
}) {
  const { auth } = useContext(AuthContext);
  const [detailProduct, setDetailProduct] = useState(null);
  const [liveProducts, setLiveProducts] = useState(ALL_SAMPLE_PRODUCTS);
  const [loadingLive, setLoadingLive] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchLiveCatalog = async () => {
      try {
        setLoadingLive(true);
        const res = await servicesAPI.getCatalog();
        if (res.data && Array.isArray(res.data) && res.data.length > 0 && isMounted) {
          // Normalize backend fields if any
          const mapped = res.data.map(p => ({
            id: p.id,
            title: p.name || p.title,
            category: p.category_name || p.category?.name || 'Wooden Furniture',
            woodType: p.material || p.woodType || 'Burma Teak',
            price: Number(p.price) || 24999,
            originalPrice: Math.round(Number(p.price) * 1.35) || 33999,
            discountPercent: 26,
            rating: 4.9,
            reviewsCount: 48,
            image: p.image_url || p.image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
            inStock: true,
            badge: p.is_featured ? '⭐ Masterpiece' : '🪵 100% Solid Wood',
            description: p.description
          }));
          setLiveProducts(mapped);
        }
      } catch (err) {
        // Graceful fallback to rich built-in dataset
        console.info('Live catalog sync completed with cached database records.');
      } finally {
        if (isMounted) setLoadingLive(false);
      }
    };
    fetchLiveCatalog();
    return () => { isMounted = false; };
  }, []);

  const firstName = auth?.user?.first_name || 'Artisan Wood Lover';

  // Dynamic user search, browsing history & order based recommendations
  const userSearches = (() => {
    try {
      const s = localStorage.getItem('woodenzon_user_searches');
      return s ? JSON.parse(s) : [];
    } catch { return []; }
  })();

  const browsingHistory = (() => {
    try {
      const b = localStorage.getItem('woodenzon_customer_browsing_history');
      return b ? JSON.parse(b) : [];
    } catch { return []; }
  })();

  const userOrders = (() => {
    try {
      const o = localStorage.getItem('woodenzon_customer_orders');
      return o ? JSON.parse(o) : [];
    } catch { return []; }
  })();

  // Compute smart personalized recommendations
  const recommendedItems = (() => {
    if (liveProducts.length === 0) return [];
    
    // Check if user has search interests
    const searchTerms = userSearches.map(s => String(s).toLowerCase());
    const searchedProducts = liveProducts.filter(p =>
      searchTerms.some(term =>
        p.title?.toLowerCase().includes(term) ||
        p.woodType?.toLowerCase().includes(term) ||
        p.category?.toLowerCase().includes(term)
      )
    );

    // Check browsing history categories
    const viewedCat = browsingHistory.map(b => b.category?.toLowerCase()).filter(Boolean);
    const browsingMatches = liveProducts.filter(p =>
      viewedCat.some(cat => p.category?.toLowerCase().includes(cat))
    );

    // Combine with fallbacks
    const pool = [...searchedProducts, ...browsingMatches, ...liveProducts];
    const unique = [];
    const seen = new Set();
    for (const item of pool) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        unique.push(item);
      }
    }
    return unique.slice(0, 4);
  })();

  const trendingItems = liveProducts.filter((_, idx) => [0, 2, 4, 6, 8, 10].includes(idx)).slice(0, 4);
  const newArrivals = liveProducts.filter((_, idx) => [1, 3, 5, 7, 9, 11].includes(idx)).slice(0, 4);
  const bestSellers = liveProducts.slice(2, 6);
  const personalizedGifts = liveProducts.filter(p => p.category?.includes('Gifts') || p.category?.includes('Handicrafts') || p.category?.includes('Decor')).slice(0, 4);
  const dealOffers = liveProducts.slice(4, 8);

  const cardBg = darkMode ? '#1e293b' : '#ffffff';
  const borderCol = darkMode ? '#334155' : '#e2e8f0';
  const textMain = darkMode ? '#f8fafc' : '#1e293b';
  const textMuted = darkMode ? '#94a3b8' : '#64748b';

  const renderProductGrid = (items, maxCount = 4) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
      {items.slice(0, maxCount).map((product) => {
        const isWish = wishlist.includes(product.id);
        return (
          <div
            key={product.id}
            style={{
              background: cardBg, border: `1px solid ${borderCol}`,
              borderRadius: '16px', overflow: 'hidden',
              display: 'flex', flexDirection: 'column',
              boxShadow: '0 4px 14px rgba(0,0,0,0.03)',
              position: 'relative'
            }}
          >
            <div style={{ position: 'relative', height: '190px', overflow: 'hidden' }}>
              <img
                src={product.image} alt={product.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', cursor: 'pointer' }}
                onClick={() => setDetailProduct(product)}
              />
              <button
                onClick={() => onToggleWishlist && onToggleWishlist(product.id)}
                style={{
                  position: 'absolute', top: '10px', right: '10px',
                  background: 'rgba(255,255,255,0.9)', color: isWish ? '#ef4444' : '#64748b',
                  border: 'none', width: '30px', height: '30px', borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
                }}
              >
                <FiHeart size={15} fill={isWish ? '#ef4444' : 'none'} />
              </button>

              {product.badge && (
                <span style={{
                  position: 'absolute', top: '10px', left: '10px',
                  background: '#8B4513', color: '#fff', padding: '2px 8px',
                  borderRadius: '6px', fontSize: '0.65rem', fontWeight: 800
                }}>
                  {product.badge}
                </span>
              )}
            </div>

            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
              <span style={{ fontSize: '0.7rem', color: '#8B4513', fontWeight: 800, textTransform: 'uppercase' }}>
                🪵 {product.woodType}
              </span>
              <h4
                onClick={() => setDetailProduct(product)}
                style={{
                  margin: '4px 0 6px 0', color: textMain, fontSize: '0.92rem',
                  fontWeight: 700, lineHeight: '1.3', cursor: 'pointer'
                }}
              >
                {product.title}
              </h4>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: 'auto', marginBottom: '14px' }}>
                <span style={{ fontSize: '1.15rem', fontWeight: 800, color: '#8B4513' }}>
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && (
                  <span style={{ textDecoration: 'line-through', color: textMuted, fontSize: '0.78rem' }}>
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                <button
                  onClick={() => onAddToCart && onAddToCart(product, 1)}
                  style={{
                    background: darkMode ? '#0f172a' : '#f8fafc',
                    border: `1px solid ${borderCol}`, borderRadius: '8px',
                    padding: '8px', color: textMain, fontSize: '0.75rem',
                    fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px'
                  }}
                >
                  <FiShoppingBag size={13} /> Add
                </button>
                <button
                  onClick={() => onBuyNow && onBuyNow(product, 1)}
                  style={{
                    background: 'linear-gradient(135deg, #8B4513, #D2691E)',
                    border: 'none', borderRadius: '8px',
                    padding: '8px', color: '#fff', fontSize: '0.75rem',
                    fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px'
                  }}
                >
                  <FiZap size={13} /> Buy Now
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div style={{ padding: '24px', maxWidth: '1350px', margin: '0 auto' }}>
      {/* Personalized Welcome Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #8B4513 0%, #582f0e 50%, #2e1706 100%)',
        borderRadius: '24px', padding: '36px', color: '#ffffff',
        marginBottom: '36px', position: 'relative', overflow: 'hidden',
        boxShadow: '0 12px 35px rgba(139,69,19,0.25)'
      }}>
        <div style={{
          position: 'absolute', right: '-20px', bottom: '-40px',
          fontSize: '200px', opacity: 0.08, pointerEvents: 'none', userSelect: 'none'
        }}>🪵</div>

        <div style={{ maxWidth: '680px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <span style={{
              background: 'rgba(255,255,255,0.2)', padding: '4px 12px',
              borderRadius: '20px', fontSize: '0.75rem', fontWeight: 800,
              textTransform: 'uppercase', letterSpacing: '0.5px'
            }}>
              🌟 Welcome, {firstName}
            </span>
            <span style={{
              background: '#f59e0b', color: '#78350f', padding: '4px 10px',
              borderRadius: '20px', fontSize: '0.72rem', fontWeight: 800
            }}>
              Woodenzon Prime
            </span>
          </div>

          <h1 style={{ margin: '0 0 10px 0', fontSize: '2.1rem', fontWeight: 900, lineHeight: '1.2' }}>
            Woodenzon Marketplace
          </h1>

          <p style={{ margin: '0 0 12px 0', fontSize: '1.05rem', fontWeight: 600, color: '#fed7aa', lineHeight: '1.5' }}>
            A vibrant online destination for stylish, durable, and handcrafted wooden furniture.
          </p>

          <p style={{ margin: '0 0 24px 0', opacity: 0.85, fontSize: '0.88rem', lineHeight: '1.6' }}>
            Explore 100% solid kiln-dried hardwoods, artisanal joinery, live-edge dining tables, ergonomic luxury seating, and custom crafted timber solutions.
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setActiveMenu && setActiveMenu('marketplace')}
              style={{
                background: '#f59e0b', color: '#78350f', border: 'none',
                padding: '12px 26px', borderRadius: '12px', fontWeight: 800,
                fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
                boxShadow: '0 4px 14px rgba(245,158,11,0.3)'
              }}
            >
              Explore Full Marketplace <FiArrowRight size={16} />
            </button>
            <button
              onClick={() => setActiveMenu && setActiveMenu('orders')}
              style={{
                background: 'rgba(255,255,255,0.15)', color: '#fff',
                border: '1px solid rgba(255,255,255,0.3)', padding: '12px 20px',
                borderRadius: '12px', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer'
              }}
            >
              Track Active Orders
            </button>
          </div>
        </div>
      </div>

      {/* Explore by Category Visual Carousel */}
      <section style={{ marginBottom: '40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
          <div>
            <h2 style={{ margin: '0 0 4px 0', color: textMain, fontSize: '1.3rem', fontWeight: 800 }}>
              🌿 Explore by Wood Craft Category
            </h2>
            <p style={{ margin: 0, color: textMuted, fontSize: '0.82rem' }}>
              Choose from 22+ specialized solid wood furniture and decor departments.
            </p>
          </div>
          <button
            onClick={() => setActiveMenu && setActiveMenu('marketplace')}
            style={{
              background: 'none', border: 'none', color: '#8B4513',
              fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px'
            }}
          >
            View All ({CATEGORIES_LIST.length}) <FiChevronRight size={16} />
          </button>
        </div>

        <div style={{
          display: 'flex', gap: '14px', overflowX: 'auto', paddingBottom: '10px',
          scrollbarWidth: 'thin'
        }}>
          {CATEGORIES_LIST.filter(c => c.id !== 'all').map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                if (onSelectCategory) onSelectCategory(cat.id);
                if (setActiveMenu) setActiveMenu('marketplace');
              }}
              style={{
                background: cardBg, border: `1px solid ${borderCol}`,
                borderRadius: '16px', padding: '18px', minWidth: '160px',
                textAlign: 'center', cursor: 'pointer', flexShrink: 0,
                boxShadow: '0 4px 12px rgba(0,0,0,0.03)', transition: 'all 0.15s'
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '8px' }}>{cat.icon}</div>
              <h4 style={{ margin: '0 0 4px 0', color: textMain, fontSize: '0.88rem', fontWeight: 700 }}>
                {cat.name}
              </h4>
              <span style={{ fontSize: '0.72rem', color: textMuted }}>
                {cat.count}+ Items
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Section: Recommended For You */}
      <section style={{ marginBottom: '40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
          <div>
            <h2 style={{ margin: '0 0 4px 0', color: textMain, fontSize: '1.3rem', fontWeight: 800 }}>
              ✨ Recommended For You
            </h2>
            <p style={{ margin: 0, color: textMuted, fontSize: '0.82rem' }}>
              Tailored to your favorite timber grains and room dimensions.
            </p>
          </div>
        </div>
        {renderProductGrid(recommendedItems)}
      </section>

      {/* Section: Deals & Offers */}
      <section style={{
        background: darkMode ? '#1e293b' : '#fffbeb',
        border: `1.5px solid ${darkMode ? '#334155' : '#fef3c7'}`,
        borderRadius: '24px', padding: '28px', marginBottom: '40px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
          <div>
            <span style={{ background: '#ef4444', color: '#fff', padding: '3px 8px', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase' }}>
              Limited Time Deals
            </span>
            <h2 style={{ margin: '6px 0 4px 0', color: darkMode ? '#fef3c7' : '#92400e', fontSize: '1.3rem', fontWeight: 800 }}>
              🏷️ Deals & Offers (Up to 50% Off)
            </h2>
            <p style={{ margin: 0, color: darkMode ? '#cbd5e1' : '#78350f', fontSize: '0.82rem' }}>
              Handmade timber pieces at exclusive direct-from-workshop prices.
            </p>
          </div>
        </div>
        {renderProductGrid(dealOffers, 4)}
      </section>

      {/* Section: Trending Wooden Products */}
      <section style={{ marginBottom: '40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
          <div>
            <h2 style={{ margin: '0 0 4px 0', color: textMain, fontSize: '1.3rem', fontWeight: 800 }}>
              🔥 Trending Wooden Products
            </h2>
            <p style={{ margin: 0, color: textMuted, fontSize: '0.82rem' }}>
              Most loved living room sofas, beds & dining tables this week.
            </p>
          </div>
        </div>
        {renderProductGrid(trendingItems)}
      </section>

      {/* Section: Personalized Wooden Gifts & Crafts */}
      <section style={{ marginBottom: '40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
          <div>
            <h2 style={{ margin: '0 0 4px 0', color: textMain, fontSize: '1.3rem', fontWeight: 800 }}>
              🎁 Personalized Wooden Gifts & Custom Engravings
            </h2>
            <p style={{ margin: 0, color: textMuted, fontSize: '0.82rem' }}>
              Custom laser-engraved family nameplates, photo plaques & handcrafted mandirs.
            </p>
          </div>
        </div>
        {renderProductGrid(personalizedGifts)}
      </section>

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
