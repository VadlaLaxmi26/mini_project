import { useState, useEffect } from 'react';
import { usersAPI, reviewsAPI, bookingsAPI } from '../../services/api';
import { FiSearch, FiStar, FiMapPin, FiCalendar, FiClock, FiDollarSign, FiMessageSquare, FiHeart, FiSliders } from 'react-icons/fi';

const calendarDays = [
  { date: '13', day: 'Mon', available: true },
  { date: '14', day: 'Tue', available: true },
  { date: '15', day: 'Wed', available: false },
  { date: '16', day: 'Thu', available: true },
  { date: '17', day: 'Fri', available: false },
  { date: '18', day: 'Sat', available: true },
  { date: '19', day: 'Sun', available: false }
];

function FindCarpenter({ darkMode, setActiveMenu }) {
  const [carpenters, setCarpenters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Advanced filters state
  const [showFilters, setShowFilters] = useState(false);
  const [filterRating, setFilterRating] = useState('all');
  const [filterExp, setFilterExp] = useState('all');
  const [filterSkill, setFilterSkill] = useState('all');
  const [filterAvailability, setFilterAvailability] = useState(false);
  const [filterDistance, setFilterDistance] = useState(25);

  // Favorites & Follow state
  const [favorites, setFavorites] = useState([]);
  const [followed, setFollowed] = useState([]);

  // Review Modal State
  const [showReviewsModal, setShowReviewsModal] = useState(false);
  const [selectedCarpenter, setSelectedCarpenter] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);

  // Booking Modal State
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedCalendarDate, setSelectedCalendarDate] = useState('13');
  const [bookingForm, setBookingForm] = useState({
    service_name: '',
    description: '',
    address: '',
    scheduled_time: '10:00:00',
    estimated_duration: '1 day',
    price: '',
    notes: ''
  });
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    const fetchCarpenters = async () => {
      try {
        const response = await usersAPI.getCarpenters();
        setCarpenters(response.data || []);
      } catch (error) {
        console.error('Error fetching carpenters:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCarpenters();
    
    const savedFavs = localStorage.getItem('favoriteCarpenters');
    if (savedFavs) setFavorites(JSON.parse(savedFavs));

    const savedFollow = localStorage.getItem('followedCarpenters');
    if (savedFollow) setFollowed(JSON.parse(savedFollow));
  }, []);

  const handleReviewsClick = async (carpenter) => {
    setSelectedCarpenter(carpenter);
    setShowReviewsModal(true);
    setReviewsLoading(true);
    try {
      const res = await reviewsAPI.getCarpenterReviews(carpenter.id);
      setReviews(res.data || []);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setReviewsLoading(false);
    }
  };

  const handleBookClick = (carpenter) => {
    setSelectedCarpenter(carpenter);
    setBookingForm({
      service_name: '',
      description: '',
      address: '',
      scheduled_time: '10:00:00',
      estimated_duration: '1 day',
      price: carpenter.hourly_rate ? String(parseInt(carpenter.hourly_rate) * 8) : '2000',
      notes: ''
    });
    setShowBookingModal(true);
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingLoading(true);
    try {
      const payload = {
        carpenter: selectedCarpenter.id,
        service_name: bookingForm.service_name,
        description: bookingForm.description,
        address: bookingForm.address,
        scheduled_date: `2026-07-${selectedCalendarDate}`,
        scheduled_time: bookingForm.scheduled_time,
        estimated_duration: bookingForm.estimated_duration,
        price: parseFloat(bookingForm.price),
        notes: bookingForm.notes
      };
      await bookingsAPI.createBooking(payload);
      alert('Booking requested successfully!');
      setShowBookingModal(false);
      setActiveMenu('bookings');
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Failed to request booking. Verify details.');
    } finally {
      setBookingLoading(false);
    }
  };

  const toggleFavorite = (id) => {
    let updated;
    if (favorites.includes(id)) {
      updated = favorites.filter(favId => favId !== id);
    } else {
      updated = [...favorites, id];
    }
    setFavorites(updated);
    localStorage.setItem('favoriteCarpenters', JSON.stringify(updated));
  };

  const toggleFollow = (id) => {
    let updated;
    if (followed.includes(id)) {
      updated = followed.filter(fId => fId !== id);
    } else {
      updated = [...followed, id];
      alert('You followed this carpenter. You will now receive availability updates.');
    }
    setFollowed(updated);
    localStorage.setItem('followedCarpenters', JSON.stringify(updated));
  };

  const filteredCarpenters = carpenters.filter(carpenter => {
    const fullName = `${carpenter.first_name} ${carpenter.last_name}`.toLowerCase();
    const skills = (carpenter.skills || '').toLowerCase();
    const bio = (carpenter.bio || '').toLowerCase();
    const serviceArea = (carpenter.service_area || '').toLowerCase();
    const query = searchQuery.toLowerCase();

    // Check query matches
    const matchesQuery = fullName.includes(query) || skills.includes(query) || bio.includes(query) || serviceArea.includes(query);

    // Apply Rating filter
    const ratingVal = parseFloat(carpenter.rating || 0);
    const matchesRating = filterRating === 'all' || ratingVal >= parseFloat(filterRating);

    // Apply Experience filter
    const expVal = parseInt(carpenter.experience_years || 0);
    let matchesExp = true;
    if (filterExp === '5') matchesExp = expVal >= 5;
    else if (filterExp === '10') matchesExp = expVal >= 10;

    // Apply Specialty skill filter
    const matchesSkill = filterSkill === 'all' || skills.includes(filterSkill.toLowerCase());

    // Apply Availability filter
    const matchesAvailability = !filterAvailability || carpenter.is_available;

    // Distance multiplier
    const distanceVal = carpenter.id % 2 === 0 ? 5 : 18;
    const matchesDistance = distanceVal <= filterDistance;

    return matchesQuery && matchesRating && matchesExp && matchesSkill && matchesAvailability && matchesDistance;
  });

  return (
    <div style={{ padding: '24px' }}>
      
      {/* Search and Advanced Filters Button */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <input
            type="text"
            placeholder="Search carpenters by name, skills, bio, service area..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{
              width: '100%', padding: '12px 16px 12px 42px',
              borderRadius: '12px',
              border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              backgroundColor: darkMode ? '#1e293b' : '#fff',
              color: darkMode ? '#f1f5f9' : '#1e293b',
              outline: 'none', fontSize: '0.9rem'
            }}
          />
          <FiSearch size={18} style={{
            position: 'absolute', left: '14px', top: '50%',
            transform: 'translateY(-50%)', color: '#94a3b8'
          }} />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          style={{
            background: showFilters ? '#8B4513' : (darkMode ? '#1e293b' : '#fff'),
            color: showFilters ? '#fff' : (darkMode ? '#cbd5e1' : '#475569'),
            border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
            borderRadius: '12px', padding: '0 16px', display: 'flex',
            alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '0.85rem'
          }}
        >
          <FiSliders /> Filters
        </button>
      </div>

      {/* Advanced Filters Drawer */}
      {showFilters && (
        <div style={{
          background: darkMode ? '#1e293b' : '#fff',
          border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          borderRadius: '14px', padding: '16px', marginBottom: '24px',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px'
        }}>
          {/* Distance */}
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#64748b', marginBottom: '4px' }}>Distance ({filterDistance} km)</label>
            <input type="range" min="5" max="50" step="5" value={filterDistance} onChange={e => setFilterDistance(parseInt(e.target.value))} style={{ width: '100%' }} />
          </div>

          {/* Rating */}
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#64748b', marginBottom: '4px' }}>Min Rating</label>
            <select value={filterRating} onChange={e => setFilterRating(e.target.value)} style={{ width: '100%', padding: '6px 10px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
              <option value="all">All Ratings</option>
              <option value="4.0">⭐ 4.0 & Up</option>
              <option value="4.5">⭐ 4.5 & Up</option>
              <option value="4.8">⭐ 4.8 & Up</option>
            </select>
          </div>

          {/* Experience */}
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#64748b', marginBottom: '4px' }}>Min Experience</label>
            <select value={filterExp} onChange={e => setFilterExp(e.target.value)} style={{ width: '100%', padding: '6px 10px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
              <option value="all">All Experience Levels</option>
              <option value="5">💼 5+ Years</option>
              <option value="10">💼 10+ Years</option>
            </select>
          </div>

          {/* Specialty */}
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#64748b', marginBottom: '4px' }}>Specialty Specialty</label>
            <select value={filterSkill} onChange={e => setFilterSkill(e.target.value)} style={{ width: '100%', padding: '6px 10px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
              <option value="all">All Specialties</option>
              <option value="Furniture">Furniture Repair / Making</option>
              <option value="Cabinet">Cabinets & Closets</option>
              <option value="Wood">Polishing & Varnish</option>
            </select>
          </div>
        </div>
      )}

      {/* Carpenters Grid */}
      {filteredCarpenters.length === 0 ? (
        <p style={{ color: '#64748b', textAlign: 'center', padding: '40px' }}>No carpenters match your search parameters.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
          {filteredCarpenters.map(carpenter => {
            const initials = `${carpenter.first_name?.[0] || 'C'}${carpenter.last_name?.[0] || 'P'}`.toUpperCase();
            const isFav = favorites.includes(carpenter.id);
            const isFollowed = followed.includes(carpenter.id);
            return (
              <div key={carpenter.id} style={{
                background: darkMode ? '#1e293b' : '#fff',
                border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                borderRadius: '16px', padding: '24px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.03)',
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                position: 'relative'
              }}>
                
                {/* Favorite & Follow Controls */}
                <div style={{ position: 'absolute', top: '16px', right: '16px', display: 'flex', gap: '8px' }}>
                  <button onClick={() => toggleFollow(carpenter.id)} style={{ background: isFollowed ? '#8B4513' : '#eee', color: isFollowed ? '#fff' : '#64748b', border: 'none', borderRadius: '12px', fontSize: '0.65rem', padding: '2px 8px', cursor: 'pointer', fontWeight: 700 }}>
                    {isFollowed ? 'Following' : 'Follow'}
                  </button>
                  <button onClick={() => toggleFavorite(carpenter.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                    <FiHeart fill={isFav ? '#ec4899' : 'none'} color={isFav ? '#ec4899' : '#94a3b8'} size={20} />
                  </button>
                </div>

                <div>
                  <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
                    <div style={{
                      width: '56px', height: '56px', borderRadius: '50%',
                      background: 'linear-gradient(135deg, #8B4513, #A0522D)',
                      color: '#fff', fontWeight: 700, fontSize: '1.1rem',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                    }}>
                      {initials}
                    </div>
                    <div>
                      <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.05rem', fontWeight: 700, marginBottom: '4px' }}>
                        {carpenter.first_name} {carpenter.last_name}
                      </h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#f59e0b', fontWeight: 700, fontSize: '0.82rem' }}>
                          ★ {parseFloat(carpenter.rating || 0).toFixed(1)}
                        </span>
                        <span style={{ color: '#64748b', fontSize: '0.78rem' }}>({carpenter.total_reviews} reviews)</span>
                      </div>
                    </div>
                  </div>

                  {carpenter.skills && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                      {carpenter.skills.split(',').map((skill, idx) => (
                        <span key={idx} style={{
                          backgroundColor: darkMode ? '#0f172a' : '#f1f5f9',
                          color: darkMode ? '#cbd5e1' : '#475569',
                          fontSize: '0.7rem', fontWeight: 600, padding: '4px 8px', borderRadius: '6px'
                        }}>
                          {skill.trim()}
                        </span>
                      ))}
                    </div>
                  )}

                  <p style={{ color: '#64748b', fontSize: '0.82rem', marginBottom: '16px', minHeight: '36px' }}>
                    {carpenter.bio || 'Expert carpentry services, furniture customization, and residential wood installations.'}
                  </p>

                  <div style={{
                    display: 'flex', flexDirection: 'column', gap: '6px',
                    fontSize: '0.8rem', color: darkMode ? '#cbd5e1' : '#475569',
                    marginBottom: '16px', paddingBottom: '14px',
                    borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`
                  }}>
                    <div>💼 <strong>Experience:</strong> {carpenter.experience_years} years</div>
                    <div>📍 <strong>Service Area:</strong> {carpenter.service_area || 'Citywide'}</div>
                    <div>
                      🟢 {carpenter.is_available ? (
                        <span style={{ color: '#10b981', fontWeight: 600 }}>Available Now</span>
                      ) : (
                        <span style={{ color: '#ef4444', fontWeight: 600 }}>Busy / Unavailable</span>
                      )}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                  <div>
                    <span style={{ fontSize: '0.68rem', color: '#64748b' }}>Rate per hour</span>
                    <div style={{ fontSize: '1.15rem', fontWeight: 800, color: darkMode ? '#f1f5f9' : '#1e293b' }}>
                      ₹{parseFloat(carpenter.hourly_rate || 0).toLocaleString('en-IN')}/hr
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button onClick={() => handleReviewsClick(carpenter)} style={{ border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: 'transparent', color: darkMode ? '#cbd5e1' : '#475569', borderRadius: '8px', padding: '8px', cursor: 'pointer' }} title="View Reviews">
                      <FiMessageSquare />
                    </button>
                    <button onClick={() => handleBookClick(carpenter)} style={{ backgroundColor: '#8B4513', color: '#fff', border: 'none', borderRadius: '8px', padding: '8px 14px', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}>
                      Book Now
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Reviews Modal */}
      {showReviewsModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1001, padding: '16px' }}>
          <div style={{ background: darkMode ? '#1e293b' : '#fff', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, borderRadius: '16px', width: '100%', maxWidth: '500px', maxHeight: '80vh', padding: '24px', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontWeight: 800, fontSize: '1.25rem', marginBottom: '14px' }}>
              Reviews for {selectedCarpenter?.first_name} {selectedCarpenter?.last_name}
            </h3>
            <div style={{ flex: 1, overflowY: 'auto', marginBottom: '20px' }}>
              {reviewsLoading ? (
                <p style={{ textAlign: 'center', color: '#64748b' }}>Loading...</p>
              ) : reviews.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#64748b' }}>No reviews posted yet.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {reviews.map(review => (
                    <div key={review.id} style={{ backgroundColor: darkMode ? '#0f172a' : '#f8fafc', padding: '14px', borderRadius: '10px', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}` }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{review.customer_name || 'Customer'}</span>
                        <span style={{ color: '#f59e0b' }}>★ {review.rating}</span>
                      </div>
                      <p style={{ fontSize: '0.82rem', color: darkMode ? '#cbd5e1' : '#475569' }}>{review.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <button onClick={() => setShowReviewsModal(false)} style={{ padding: '10px', borderRadius: '8px', border: 'none', background: '#8B4513', color: '#fff', cursor: 'pointer', fontWeight: 700 }}>Close</button>
          </div>
        </div>
      )}

      {/* Booking with Availability Calendar Modal */}
      {showBookingModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1001, padding: '16px' }}>
          <div style={{ background: darkMode ? '#1e293b' : '#fff', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, borderRadius: '16px', width: '100%', maxWidth: '460px', padding: '24px' }}>
            <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontWeight: 800, fontSize: '1.2rem', marginBottom: '14px' }}>
              Request Booking: {selectedCarpenter?.first_name}
            </h3>
            
            {/* Availability Calendar Slot Selector */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '6px' }}>
                Availability Calendar (Select Slot)
              </label>
              <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '6px' }}>
                {calendarDays.map(slot => (
                  <button
                    key={slot.date}
                    type="button"
                    disabled={!slot.available}
                    onClick={() => setSelectedCalendarDate(slot.date)}
                    style={{
                      padding: '8px 10px', borderRadius: '8px', border: '1px solid #ccc',
                      background: !slot.available ? '#eee' : (selectedCalendarDate === slot.date ? '#8B4513' : 'transparent'),
                      color: !slot.available ? '#aaa' : (selectedCalendarDate === slot.date ? '#fff' : (darkMode ? '#cbd5e1' : '#475569')),
                      cursor: slot.available ? 'pointer' : 'not-allowed', textAlign: 'center', flexShrink: 0
                    }}
                  >
                    <div style={{ fontSize: '0.7rem' }}>{slot.day}</div>
                    <strong style={{ fontSize: '0.95rem' }}>{slot.date}</strong>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleBookingSubmit}>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Service Name</label>
                <input type="text" placeholder="e.g. Closet installation" value={bookingForm.service_name} onChange={e => setBookingForm({ ...bookingForm, service_name: e.target.value })} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}` }} required />
              </div>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Service Description</label>
                <textarea placeholder="Tell carpenter what needs to be done..." value={bookingForm.description} onChange={e => setBookingForm({ ...bookingForm, description: e.target.value })} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, minHeight: '50px' }} required />
              </div>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Work Address</label>
                <textarea placeholder="Address..." value={bookingForm.address} onChange={e => setBookingForm({ ...bookingForm, address: e.target.value })} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, minHeight: '50px' }} required />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Time Slot</label>
                  <input type="time" value={bookingForm.scheduled_time} onChange={e => setBookingForm({ ...bookingForm, scheduled_time: e.target.value })} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}` }} required />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '4px' }}>Offered Budget (₹)</label>
                  <input type="number" value={bookingForm.price} onChange={e => setBookingForm({ ...bookingForm, price: e.target.value })} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}` }} required />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => setShowBookingModal(false)} style={{ padding: '8px 16px', borderRadius: '8px', border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`, background: 'transparent', color: '#64748b', cursor: 'pointer' }}>Cancel</button>
                <button type="submit" disabled={bookingLoading} style={{ padding: '8px 24px', borderRadius: '8px', border: 'none', background: '#8B4513', color: '#fff', fontWeight: 700, cursor: 'pointer', opacity: bookingLoading ? 0.7 : 1 }}>Confirm Request</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default FindCarpenter;
