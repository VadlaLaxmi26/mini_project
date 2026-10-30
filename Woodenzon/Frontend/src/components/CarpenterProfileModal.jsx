import { FiX, FiStar, FiAward, FiMapPin, FiCheckCircle, FiTool, FiShoppingBag, FiCalendar, FiPhoneCall } from 'react-icons/fi';
import { CARPENTERS_DATABASE, ALL_SAMPLE_PRODUCTS } from '../data/furnitureDataset';
import { consultationsAPI } from '../services/api';

function CarpenterProfileModal({ carpenterId, isOpen, onClose, onSelectProduct }) {
  if (!isOpen || !carpenterId) return null;

  const carpenter = CARPENTERS_DATABASE[carpenterId] || {
    name: 'Master Craftsman',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300',
    experienceYears: 15,
    rating: 4.9,
    totalReviews: 350,
    workshop: 'Woodenzon Artisan Studio, Hyderabad',
    specialties: ['Solid Wood Joinery', 'Hand Carving', 'Custom Finishes'],
    bio: 'Dedicated master artisan with decades of experience creating handcrafted, generational furniture pieces.',
    completedProjects: 450,
    badge: 'Verified Master Carpenter'
  };

  const carpenterProducts = ALL_SAMPLE_PRODUCTS.filter(p => p.carpenterId === carpenterId);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(6px)',
        zIndex: 999999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          width: '100%',
          maxWidth: '740px',
          maxHeight: '92vh',
          overflowY: 'auto',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          padding: '30px',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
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

        {/* Profile Header */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid #f1f5f9', paddingBottom: '20px' }}>
          <div style={{ position: 'relative' }}>
            {carpenter.avatar ? (
              <img
                src={carpenter.avatar}
                alt={carpenter.name}
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                style={{ width: '90px', height: '90px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #8B4513' }}
              />
            ) : (
              <div style={{ width: '90px', height: '90px', borderRadius: '50%', background: 'linear-gradient(135deg, #8B4513, #D2691E)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '2rem', fontWeight: 800, border: '3px solid #8B4513' }}>
                {(carpenter.name || 'M')[0]}
              </div>
            )}
            <div style={{ position: 'absolute', bottom: 0, right: 0, background: '#16a34a', color: '#fff', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff' }}>
              <FiCheckCircle size={14} />
            </div>
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: '#fdf6f0', color: '#8B4513', padding: '3px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 800, marginBottom: '6px' }}>
              <FiAward size={13} /> {carpenter.badge}
            </div>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0f172a', margin: '0 0 6px' }}>
              {carpenter.name}
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px', fontSize: '0.825rem', color: '#64748b' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#0f172a', fontWeight: 700 }}>
                <FiStar size={14} color="#f59e0b" fill="#f59e0b" /> {carpenter.rating} ({carpenter.totalReviews} Reviews)
              </span>
              <span>•</span>
              <span style={{ fontWeight: 600 }}>{carpenter.experienceYears} Years Woodworking Experience</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#475569', marginTop: '4px' }}>
              <FiMapPin size={13} color="#8B4513" /> {carpenter.workshop}
            </div>
          </div>
        </div>

        {/* Bio & Craftsmanship */}
        <div style={{ marginBottom: '22px' }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 900, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>
            Artisan Biography & Philosophy
          </h3>
          <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.5, margin: 0 }}>
            {carpenter.bio}
          </p>
        </div>

        {/* Specialties Tags */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 900, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>
            Master Specialties
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {carpenter.specialties.map((spec) => (
              <span
                key={spec}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  color: '#0f172a',
                  padding: '6px 14px',
                  borderRadius: '12px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <FiTool size={13} color="#8B4513" /> {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Handcrafted Products by this Carpenter */}
        <div>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 900, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px' }}>
            Furniture Handcrafted by {carpenter.name.split(' ')[1] || carpenter.name} ({carpenterProducts.length})
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '14px' }}>
            {carpenterProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => {
                  if (onSelectProduct) {
                    onSelectProduct(p);
                    onClose();
                  }
                }}
                style={{
                  border: '1.5px solid #e2e8f0',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  background: '#f8fafc',
                  transition: 'transform 0.2s, border-color 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.borderColor = '#8B4513';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                }}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  style={{ width: '100%', height: '120px', objectFit: 'cover' }}
                />
                <div style={{ padding: '10px' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#8B4513', marginBottom: '2px' }}>
                    {p.woodType}
                  </div>
                  <div style={{ fontSize: '0.825rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.3, marginBottom: '6px' }}>
                    {p.title}
                  </div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 900, color: '#0f172a' }}>
                    ₹{p.price.toLocaleString('en-IN')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Consultation Action */}
        <div style={{ marginTop: '24px', borderTop: '1px solid #f1f5f9', paddingTop: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
            Total Creations: <strong>{carpenter.completedProjects}+ Custom Units</strong>
          </div>
          <button
            onClick={async () => {
              const custName = localStorage.getItem('woodenzon_customer_name') || 'Guest Customer';
              const custPhone = localStorage.getItem('woodenzon_customer_phone') || '+91 98765 43210';
              try {
                await consultationsAPI.createConsultation({
                  name: custName,
                  phone: custPhone,
                  email: '',
                  room_type: 'Bespoke Custom Furniture Request',
                  wood_preference: carpenter.specialties ? carpenter.specialties[0] : 'Solid Burma Teak',
                  dimensions_notes: `Direct artisan consultation requested for ${carpenter.name} (${carpenter.workshop})`,
                  carpenter_name: carpenter.name
                });
              } catch (e) {
                console.log('Consultation dispatch:', e);
              }
              alert(`✅ Bespoke Consultation request sent for ${carpenter.name}! Our guild desk (laxmivadla047@gmail.com) has received your request and will connect via WhatsApp.`);
              onClose();
            }}
            style={{
              padding: '10px 20px',
              borderRadius: '12px',
              border: 'none',
              background: '#8B4513',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <FiPhoneCall size={14} /> Request Bespoke Consultation
          </button>
        </div>
      </div>
    </div>
  );
}

export default CarpenterProfileModal;
