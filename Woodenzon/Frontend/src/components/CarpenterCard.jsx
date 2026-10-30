function CarpenterCard({ carpenter }) {
  const rating = parseFloat(carpenter.rating) || 4.5;
  const reviews = carpenter.total_reviews || 0;

  const renderStars = (r) => {
    const full = Math.floor(r);
    const half = r - full >= 0.5;
    return Array.from({ length: 5 }, (_, i) => {
      if (i < full) return '★';
      if (i === full && half) return '✩';
      return '☆';
    }).join('');
  };

  const initials = (carpenter.full_name || carpenter.username || 'C')
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const avatarColors = ['#8B4513', '#A0522D', '#6B3410', '#CD853F', '#D2691E'];
  const avatarColor = avatarColors[(carpenter.id || 0) % avatarColors.length];

  return (
    <div className="ecom-carpenter-card">
      {/* Availability Badge */}
      <div className={`ecom-avail-badge ${carpenter.is_available ? 'available' : 'busy'}`}>
        {carpenter.is_available ? '● Available Now' : '● Busy'}
      </div>

      {/* Profile Header */}
      <div className="ecom-carpenter-header">
        <div className="ecom-avatar" style={{ backgroundColor: avatarColor }}>
          {carpenter.profile_image ? (
            <img
              src={carpenter.profile_image}
              alt={carpenter.full_name || carpenter.username}
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
            />
          ) : (
            initials
          )}
        </div>
        <div className="ecom-carpenter-info">
          <h3 className="ecom-carpenter-name">
            {carpenter.full_name || carpenter.username}
            <span className="ecom-verified-badge" title="Verified Professional">✓</span>
          </h3>
          <p className="ecom-carpenter-exp">{carpenter.experience_years || 0}+ yrs experience</p>
          <div className="ecom-rating-row">
            <span className="ecom-stars">{renderStars(rating)}</span>
            <span className="ecom-rating-value">{rating}</span>
            <span className="ecom-review-count">({reviews.toLocaleString()} reviews)</span>
          </div>
        </div>
      </div>

      {/* Skills / Bio */}
      <p className="ecom-carpenter-bio">
        {carpenter.bio ? carpenter.bio.substring(0, 90) + '…' : 'Certified professional carpenter with expertise in custom woodwork.'}
      </p>

      {/* Stats Row */}
      <div className="ecom-carpenter-stats">
        <div className="ecom-stat-item">
          <span className="ecom-stat-value">₹{carpenter.hourly_rate || '0'}</span>
          <span className="ecom-stat-label">Per Hour</span>
        </div>
        <div className="ecom-stat-divider" />
        <div className="ecom-stat-item">
          <span className="ecom-stat-value">{reviews}</span>
          <span className="ecom-stat-label">Jobs Done</span>
        </div>
        <div className="ecom-stat-divider" />
        <div className="ecom-stat-item">
          <span className="ecom-stat-value">{rating}</span>
          <span className="ecom-stat-label">Rating</span>
        </div>
      </div>

      {/* Service Area */}
      {carpenter.service_area && (
        <p className="ecom-service-area">📍 {carpenter.service_area}</p>
      )}

      {/* CTA Buttons */}
      <div className="ecom-card-actions">
        <button className="ecom-btn-book">Book Now</button>
        <button className="ecom-btn-quote">View Profile</button>
      </div>
    </div>
  );
}

export default CarpenterCard;
