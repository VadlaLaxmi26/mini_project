import { useState, useEffect } from 'react';
import { FiShoppingBag, FiX, FiCheckCircle } from 'react-icons/fi';
import { ALL_SAMPLE_PRODUCTS } from '../data/furnitureDataset';

const RECENT_LIVE_SALES = [
  {
    name: 'Ananya S.',
    city: 'Koramangala, Bangalore',
    timeAgo: 'Just now',
    productId: 101,
    action: 'ordered'
  },
  {
    name: 'Rohit Verma',
    city: 'Bandra West, Mumbai',
    timeAgo: '2 minutes ago',
    productId: 102,
    action: 'ordered'
  },
  {
    name: 'Dr. Meenakshi K.',
    city: 'Jubilee Hills, Hyderabad',
    timeAgo: '4 minutes ago',
    productId: 104,
    action: 'customized dimensions for'
  },
  {
    name: 'Siddharth Roy',
    city: 'Vasant Vihar, Delhi',
    timeAgo: '6 minutes ago',
    productId: 106,
    action: 'ordered'
  },
  {
    name: 'Pooja Hegde',
    city: 'Indiranagar, Bangalore',
    timeAgo: '8 minutes ago',
    productId: 115,
    action: 'ordered'
  },
  {
    name: 'Capt. Arvind Menon',
    city: 'Kochi, Kerala',
    timeAgo: '11 minutes ago',
    productId: 105,
    action: 'booked carpenter consultation for'
  }
];

function LivePurchaseToast({ onSelectProduct }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (isDismissed) return;

    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % RECENT_LIVE_SALES.length);
        setIsVisible(true);
      }, 800);
    }, 9000);

    return () => clearInterval(interval);
  }, [isDismissed]);

  if (isDismissed) return null;

  const currentSale = RECENT_LIVE_SALES[currentIndex];
  const product = ALL_SAMPLE_PRODUCTS.find((p) => p.id === currentSale.productId) || ALL_SAMPLE_PRODUCTS[0];

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        left: '24px',
        zIndex: 99998,
        maxWidth: '340px',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        border: '1.5px solid #fed7aa',
        borderRadius: '16px',
        padding: '12px 14px',
        boxShadow: '0 12px 30px rgba(0, 0, 0, 0.12)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.95)',
        opacity: isVisible ? 1 : 0,
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        cursor: 'pointer'
      }}
      onClick={() => onSelectProduct && onSelectProduct(product)}
    >
      {/* Product Thumbnail */}
      <div style={{ position: 'relative', width: '52px', height: '52px', flexShrink: 0 }}>
        <img
          src={product.image}
          alt={product.title}
          style={{ width: '100%', height: '100%', borderRadius: '10px', objectFit: 'cover', border: '1px solid #e2e8f0' }}
        />
        <span
          style={{
            position: 'absolute',
            bottom: '-4px',
            right: '-4px',
            background: '#16a34a',
            color: '#fff',
            borderRadius: '50%',
            width: '18px',
            height: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
          }}
        >
          <FiShoppingBag size={10} />
        </span>
      </div>

      {/* Sale Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
          <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#22c55e', animation: 'pulse 1.5s infinite' }} />
          <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#16a34a', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Real-Time Activity
          </span>
          <span style={{ fontSize: '0.68rem', color: '#94a3b8' }}>• {currentSale.timeAgo}</span>
        </div>

        <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          <strong>{currentSale.name}</strong> ({currentSale.city.split(',')[0]}) {currentSale.action}
        </div>

        <div style={{ fontSize: '0.78rem', color: '#8B4513', fontWeight: 800, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {product.title} (₹{product.price.toLocaleString('en-IN')})
        </div>
      </div>

      {/* Dismiss Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          setIsDismissed(true);
        }}
        style={{
          background: 'none',
          border: 'none',
          color: '#94a3b8',
          cursor: 'pointer',
          padding: '4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          alignSelf: 'flex-start'
        }}
        title="Dismiss notifications"
      >
        <FiX size={14} />
      </button>
    </div>
  );
}

export default LivePurchaseToast;
