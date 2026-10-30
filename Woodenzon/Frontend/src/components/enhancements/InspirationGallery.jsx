import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { servicesAPI } from '../../services/api';

const CATEGORIES = ["All", "Living Room", "Kitchen", "Bedroom", "Outdoor", "Office"];

const GRADIENTS = {
  "Living Room": "linear-gradient(135deg, #92400e 0%, #b45309 50%, #78350f 100%)",
  "Kitchen": "linear-gradient(135deg, #451a03 0%, #78350f 50%, #92400e 100%)",
  "Bedroom": "linear-gradient(135deg, #7c2d12 0%, #9a3412 50%, #c2410c 100%)",
  "Outdoor": "linear-gradient(135deg, #365314 0%, #4d7c0f 50%, #65a30d 100%)",
  "Office": "linear-gradient(135deg, #1e3a5f 0%, #1d4ed8 50%, #1e40af 100%)",
  "Default": "linear-gradient(135deg, #92400e 0%, #d97706 100%)",
};

const BADGES = ["Top Pick", "Trending 🔥", "Exclusive", "Best Seller", "Staff Choice", "New Arrival"];

const renderStars = (rating) => {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return Array.from({ length: 5 }, (_, i) => {
    if (i < full) return <span key={i} style={{ color: '#f59e0b' }}>★</span>;
    if (i === full && half) return <span key={i} style={{ color: '#f59e0b' }}>✩</span>;
    return <span key={i} style={{ color: '#d1d5db' }}>☆</span>;
  });
};

export default function InspirationGallery({ onRequestDesign }) {
  const [selectedCat, setSelectedCat] = useState("All");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wishlisted, setWishlisted] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    fetchInspirations();
  }, [selectedCat, currentPage]);

  const fetchInspirations = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        limit: 15,
        category: selectedCat
      };
      const res = await servicesAPI.getInspirations(params);
      // Backend returns either paginated object { count, total_pages, results } or simple list
      if (res.data && res.data.results) {
        setItems(res.data.results);
        setTotalPages(res.data.total_pages || 1);
        setTotalCount(res.data.count || 0);
      } else {
        setItems(res.data || []);
        setTotalPages(1);
        setTotalCount(res.data ? res.data.length : 0);
      }
    } catch (err) {
      console.error("Failed to load inspirations:", err);
      setItems([]);
      setTotalPages(1);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (cat) => {
    setSelectedCat(cat);
    setCurrentPage(1);
  };

  const handleLike = async (id) => {
    try {
      const res = await servicesAPI.likeInspiration(id);
      setItems(prev => prev.map(item =>
        item.id === id ? { ...item, likes: res.data.likes, has_liked: res.data.liked } : item
      ));
    } catch (err) {
      console.error("Failed to like design:", err);
    }
  };

  const toggleWishlist = (id) => {
    setWishlisted(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredItems = items;

  return (
    <section className="ecom-gallery-section">
      <div className="ecom-gallery-container">
        {/* Section Header */}
        <div className="ecom-section-header">
          <div>
            <h2 className="ecom-section-title">Furniture Inspiration Gallery</h2>
            <p className="ecom-section-subtitle">Explore trending carpentry designs completed by our master craftsmen</p>
          </div>
          <span className="ecom-section-badge">{filteredItems.length} Designs</span>
        </div>

        {/* Category Filters */}
        <div className="ecom-category-filters">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`ecom-filter-btn ${selectedCat === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        {loading ? (
          <div className="ecom-loading">
            {[1, 2, 3].map(i => (
              <div key={i} className="ecom-skeleton-card">
                <div className="ecom-skeleton-image" />
                <div className="ecom-skeleton-body">
                  <div className="ecom-skeleton-line short" />
                  <div className="ecom-skeleton-line" />
                  <div className="ecom-skeleton-line medium" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div layout className="ecom-cards-grid">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => {
                const grad = GRADIENTS[item.category] || GRADIENTS["Default"];
                const badge = BADGES[item.id % BADGES.length];
                const rating = Math.min(5, (4 + (item.likes % 10) * 0.1)).toFixed(1);
                const reviewCount = item.likes * 3 + 47;
                const basePrice = 4500 + (item.id * 1500);
                const mrpPrice = Math.round(basePrice * 1.28);
                const discountPct = Math.round(((mrpPrice - basePrice) / mrpPrice) * 100);
                const isWishlisted = wishlisted[item.id] || item.has_liked;

                return (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="ecom-insp-card"
                  >
                    {/* Visual Image Block */}
                    <div className="ecom-insp-image">
                      {item.image_url ? (
                        <img 
                          src={item.image_url} 
                          alt={item.title} 
                          className="ecom-insp-img" 
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} 
                        />
                      ) : (
                        <div className="ecom-insp-gradient-bg" style={{ background: grad, width: '100%', height: '100%' }} />
                      )}
                      
                      {/* Top Badges */}
                      <span className="ecom-insp-badge-tl">{badge}</span>
                      <span className="ecom-insp-wood-badge">🪵 {item.wood}</span>

                      {/* Wishlist */}
                      <button
                        className={`ecom-insp-wishlist ${isWishlisted ? 'active' : ''}`}
                        onClick={() => { handleLike(item.id); toggleWishlist(item.id); }}
                        title="Save to wishlist"
                      >
                        {isWishlisted ? '❤️' : '♡'}
                      </button>

                      {/* Emoji fallback overlay if desired, but here we can overlay it nicely or omit */}
                      {!item.image_url && <div className="ecom-insp-emoji">{item.emoji}</div>}

                      {/* Hover Overlay */}
                      <div className="ecom-insp-overlay">
                        <span>Request Design</span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="ecom-insp-body">
                      <p className="ecom-card-category">{item.category}</p>
                      <h3 className="ecom-insp-title">{item.title}</h3>

                      {/* Ratings */}
                      <div className="ecom-rating-row">
                        <span className="ecom-stars-inline">{renderStars(parseFloat(rating))}</span>
                        <span className="ecom-rating-value">{rating}</span>
                        <span className="ecom-review-count">({reviewCount.toLocaleString()})</span>
                      </div>

                      {/* Pricing */}
                      <div className="ecom-price-block">
                        <span className="ecom-price">₹{basePrice.toLocaleString('en-IN')}</span>
                        <span className="ecom-mrp">₹{mrpPrice.toLocaleString('en-IN')}</span>
                        <span className="ecom-discount">{discountPct}% off</span>
                      </div>

                      {/* Tags */}
                      <div className="ecom-tag-row">
                        <span className="ecom-tag">Handcrafted</span>
                        <span className="ecom-tag">Custom Order</span>
                        <span className="ecom-tag">{item.category}</span>
                      </div>

                      {/* Actions */}
                      <div className="ecom-insp-actions">
                        <button
                          className="ecom-btn-book"
                          onClick={() => onRequestDesign ? onRequestDesign(item) : alert(`Design request: "${item.title}" saved!`)}
                        >
                          Request Quote
                        </button>
                        <button
                          className="ecom-btn-wishlist-icon"
                          onClick={() => { handleLike(item.id); toggleWishlist(item.id); }}
                          title="Add to wishlist"
                        >
                          {isWishlisted ? '❤️' : '♡'}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Pagination Controls */}
        {selectedCat === "All" && totalPages > 1 && (
          <div className="ecom-gallery-pagination">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1 || loading}
              className="gallery-pagination-btn"
            >
              ← Previous
            </button>
            <span className="gallery-pagination-info">
              Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong> ({totalCount} Designs)
            </span>
            <button 
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages || loading}
              className="gallery-pagination-btn"
            >
              Next →
            </button>
          </div>
        )}
      </div>

      <style>{`
        .ecom-gallery-pagination {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          margin-top: 40px;
          padding-top: 20px;
          border-top: 1px solid #e2e8f0;
        }

        .gallery-pagination-btn {
          padding: 10px 20px;
          border-radius: 8px;
          border: 1px solid #EADFC9;
          background: #FFFFFF;
          color: #8B4513;
          font-weight: 700;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .gallery-pagination-btn:hover:not(:disabled) {
          background: #FAF6F0;
          border-color: #8B4513;
          transform: translateY(-1px);
        }

        .gallery-pagination-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .gallery-pagination-info {
          font-size: 0.9rem;
          color: #6E5D53;
        }

        .gallery-pagination-info strong {
          color: #2D1A10;
        }
      `}</style>
    </section>
  );
}
