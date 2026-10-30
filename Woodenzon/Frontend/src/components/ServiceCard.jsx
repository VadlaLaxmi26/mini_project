function ServiceCard({ service }) {
  // Simulate a discount markup for display purposes
  const basePrice = parseFloat(service.base_price) || 0;
  const mrp = Math.round(basePrice * 1.3);
  const discount = Math.round(((mrp - basePrice) / mrp) * 100);
  // Simulate a rating from the base price (just for display)
  const rating = (4 + Math.random()).toFixed(1);
  const reviewCount = Math.floor(Math.random() * 800) + 100;

  const renderStars = (r) => {
    const full = Math.floor(r);
    const half = r - full >= 0.5;
    return Array.from({ length: 5 }, (_, i) => {
      if (i < full) return '★';
      if (i === full && half) return '✩';
      return '☆';
    }).join('');
  };

  // Real-time high-fidelity Unsplash images for services
  const serviceImages = {
    'Sofa Framework & Repair': 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
    'Wooden Floor Polishing': 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=600&q=80',
    'Cabinet Assembly & Hinges': 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80',
    'Modular Wardrobe Fitting': 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=600&q=80',
    'Bespoke Bedframe Assembly': 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80',
    'Teak Deck Restorations': 'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=600&q=80',
    'Sliding Door Track Fitting': 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80',
  };

  const categoryIcons = {
    'Living Room Services': '🛋️',
    'Kitchen & Modular Units': '🍳',
    'Bedroom Furniture': '🛏️',
    'Outdoor & Balcony': '🌿',
    'Doors & Storage': '🚪',
  };

  const icon = categoryIcons[service.category_name] || '🪵';
  const displayImage = service.image || serviceImages[service.name] || 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80';

  return (
    <div className="ecom-service-card">
      {/* Badge */}
      <div className="ecom-badge-top-left">Assured ✓</div>

      {/* Image / Visual Block */}
      <div className="ecom-card-image">
        <img 
          src={displayImage} 
          alt={service.name} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
        {/* Wishlist */}
        <button className="ecom-wishlist-btn" title="Save for later">♡</button>
      </div>

      {/* Card Content */}
      <div className="ecom-card-body">
        <p className="ecom-card-category">{service.category_name || 'Carpentry Service'}</p>
        <h3 className="ecom-card-title">{service.name}</h3>

        {/* Rating Row */}
        <div className="ecom-rating-row">
          <span className="ecom-stars">{renderStars(parseFloat(rating))}</span>
          <span className="ecom-rating-value">{rating}</span>
          <span className="ecom-review-count">({reviewCount.toLocaleString()})</span>
        </div>

        {/* Price Block */}
        <div className="ecom-price-block">
          <span className="ecom-price">₹{basePrice.toLocaleString('en-IN')}</span>
          <span className="ecom-mrp">₹{mrp.toLocaleString('en-IN')}</span>
          <span className="ecom-discount">{discount}% off</span>
        </div>

        <p className="ecom-delivery-info">⏱ {service.duration_estimate || '3–7 Days Completion'}</p>
        <p className="ecom-desc">{service.description?.substring(0, 70)}...</p>

        {/* Action Buttons */}
        <div className="ecom-card-actions">
          <button className="ecom-btn-book">Book Now</button>
          <button className="ecom-btn-quote">Get Quote</button>
        </div>
      </div>
    </div>
  );
}

export default ServiceCard;
