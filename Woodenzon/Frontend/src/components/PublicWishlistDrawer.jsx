import { FiX, FiTrash2, FiShoppingBag, FiHeart, FiArrowRight, FiStar } from 'react-icons/fi';
import { ALL_SAMPLE_PRODUCTS } from '../data/furnitureDataset';

function PublicWishlistDrawer({ isOpen, onClose, wishlistIds = [], onRemoveFromWishlist, onAddToCart }) {
  if (!isOpen) return null;

  const wishlistedProducts = ALL_SAMPLE_PRODUCTS.filter(p => wishlistIds.includes(p.id));

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.7)',
        backdropFilter: 'blur(5px)',
        zIndex: 999999,
        display: 'flex',
        justifyContent: 'flex-end'
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#ffffff',
          width: '100%',
          maxWidth: '460px',
          height: '100%',
          boxShadow: '-10px 0 30px rgba(0, 0, 0, 0.2)',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid #f1f5f9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#fee2e2', color: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FiHeart size={20} fill="#ef4444" />
            </div>
            <div>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>
                My Wishlist ({wishlistedProducts.length})
              </h2>
              <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                Saved solid wood & iron favorites
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: '#f1f5f9',
              border: 'none',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#64748b'
            }}
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
          {wishlistedProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 10px' }}>
              <div style={{ fontSize: '3rem', marginBottom: '12px' }}>❤️</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1e293b', marginBottom: '6px' }}>
                Your Wishlist is Empty
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '20px' }}>
                Tap the heart icon on any solid wood or iron piece to save it here!
              </p>
              <button
                onClick={onClose}
                style={{
                  padding: '10px 22px',
                  borderRadius: '10px',
                  border: 'none',
                  background: '#8B4513',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  cursor: 'pointer'
                }}
              >
                Browse Furniture
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {wishlistedProducts.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    gap: '12px',
                    padding: '12px',
                    borderRadius: '16px',
                    border: '1.5px solid #f1f5f9',
                    background: '#f8fafc'
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: '80px', height: '80px', borderRadius: '10px', objectFit: 'cover' }}
                  />
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <h4 style={{ fontSize: '0.875rem', fontWeight: 800, color: '#0f172a', margin: '0 0 2px', lineHeight: 1.3 }}>
                          {item.title}
                        </h4>
                        <button
                          onClick={() => onRemoveFromWishlist(item.id)}
                          style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '2px' }}
                          title="Remove from wishlist"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#8B4513', fontWeight: 700 }}>
                        {item.woodType}
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
                      <div style={{ fontSize: '0.95rem', fontWeight: 900, color: '#0f172a' }}>
                        ₹{item.price.toLocaleString('en-IN')}
                      </div>
                      <button
                        onClick={() => {
                          onAddToCart(item, 1);
                          onRemoveFromWishlist(item.id);
                        }}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '8px',
                          border: 'none',
                          background: '#8B4513',
                          color: '#ffffff',
                          fontSize: '0.78rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}
                      >
                        <FiShoppingBag size={12} /> Move to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PublicWishlistDrawer;
