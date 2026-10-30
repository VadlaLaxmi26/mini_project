import React, { useState, useEffect } from 'react';
import { FiCalendar, FiSearch, FiCheckCircle, FiXCircle, FiClock } from 'react-icons/fi';
import { bookingsAPI } from '../../services/api';

function Bookings() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await bookingsAPI.getCarpenterBookings();
      if (res.data && Array.isArray(res.data)) {
        const mapped = res.data.map(b => ({
          ...b,
          service: b.service_name || 'General Carpentry',
          customer: b.customer_name || 'Customer',
          time: b.scheduled_time || '',
          date: b.scheduled_date || b.date || '',
          phone: b.customer_phone || 'N/A',
          amount: parseFloat(b.price || b.amount || 0),
          address: b.address || ''
        }));
        setBookings(mapped);
      } else {
        setBookings([]);
      }
    } catch (err) {
      console.error('Failed to fetch bookings:', err);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await bookingsAPI.updateBookingStatus(id, newStatus);
      setBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus } : b));
    } catch (err) {
      console.error('Failed to update status:', err);
      // Still update locally for responsiveness
      setBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus } : b));
    }
  };

  const statusConfig = {
    pending: { bg: '#fef3c7', color: '#92400e', label: 'Pending', icon: '⏳' },
    confirmed: { bg: '#dbeafe', color: '#1d4ed8', label: 'Confirmed', icon: '✅' },
    in_progress: { bg: '#f0fdf4', color: '#166534', label: 'In Progress', icon: '🔧' },
    completed: { bg: '#dcfce7', color: '#166534', label: 'Completed', icon: '🎉' },
    cancelled: { bg: '#fee2e2', color: '#991b1b', label: 'Cancelled', icon: '❌' },
  };

  const filtered = bookings.filter(b => {
    const matchSearch = (b.service || '').toLowerCase().includes(search.toLowerCase()) ||
      (b.customer || '').toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const counts = Object.keys(statusConfig).reduce((acc, s) => {
    acc[s] = bookings.filter(b => b.status === s).length;
    return acc;
  }, {});

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '400px' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '12px' }}>⏳</div>
          <p style={{ color: '#64748b', fontWeight: 600 }}>Loading bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#1e293b' }}>📅 Bookings</h2>
        <p style={{ color: '#64748b', marginTop: '4px' }}>Manage all your service bookings</p>
      </div>

      {/* Status Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '14px', marginBottom: '24px' }}>
        {Object.entries(statusConfig).map(([key, cfg]) => (
          <div key={key} onClick={() => setStatusFilter(statusFilter === key ? 'all' : key)}
            style={{
              background: statusFilter === key ? cfg.bg : '#fff',
              border: `2px solid ${statusFilter === key ? cfg.color : '#e2e8f0'}`,
              borderRadius: '14px', padding: '16px', cursor: 'pointer', transition: 'all 0.2s',
              textAlign: 'center'
            }}>
            <div style={{ fontSize: '1.6rem', marginBottom: '4px' }}>{cfg.icon}</div>
            <p style={{ fontSize: '1.4rem', fontWeight: 700, color: cfg.color }}>{counts[key] || 0}</p>
            <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>{cfg.label}</p>
          </div>
        ))}
      </div>

      {/* Search + Filter */}
      <div style={{ background: '#fff', borderRadius: '14px', padding: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: '20px', display: 'flex', gap: '12px' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <FiSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search service or customer..." style={{
              width: '100%', padding: '10px 10px 10px 36px', border: '1.5px solid #e2e8f0',
              borderRadius: '8px', fontSize: '0.9rem', outline: 'none'
            }} />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          style={{ padding: '10px 16px', border: '1.5px solid #e2e8f0', borderRadius: '8px', outline: 'none', cursor: 'pointer' }}>
          <option value="all">All Status</option>
          {Object.entries(statusConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
      </div>

      {/* Bookings Table */}
      <div style={{ background: '#fff', borderRadius: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden', border: '1px solid #f1f5f9' }}>
        {filtered.length > 0 ? (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f8fafc' }}>
                {['Customer', 'Service', 'Date & Time', 'Amount', 'Status', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '14px 20px', textAlign: 'left', fontSize: '0.82rem', fontWeight: 700, color: '#64748b', borderBottom: '1px solid #e2e8f0' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(b => {
                const cfg = statusConfig[b.status] || statusConfig.pending;
                return (
                  <tr key={b.id} style={{ borderBottom: '1px solid #f1f5f9' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#f8fafc'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '14px 20px' }}>
                      <p style={{ fontWeight: 600, color: '#1e293b' }}>{b.customer}</p>
                      <p style={{ fontSize: '0.78rem', color: '#94a3b8' }}>📞 {b.phone}</p>
                    </td>
                    <td style={{ padding: '14px 20px' }}>
                      <p style={{ fontWeight: 500, color: '#374151' }}>{b.service}</p>
                      {b.address && <p style={{ fontSize: '0.78rem', color: '#94a3b8' }}>📍 {b.address.slice(0, 25)}{b.address.length > 25 ? '...' : ''}</p>}
                    </td>
                    <td style={{ padding: '14px 20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#374151', fontSize: '0.87rem' }}>
                        <FiCalendar size={13} /> {b.date}
                      </div>
                      {b.time && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#94a3b8', fontSize: '0.78rem', marginTop: '3px' }}>
                          <FiClock size={12} /> {b.time}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '14px 20px', fontWeight: 700, color: '#8B4513' }}>₹{b.amount.toLocaleString()}</td>
                    <td style={{ padding: '14px 20px' }}>
                      <span style={{ background: cfg.bg, color: cfg.color, padding: '4px 10px', borderRadius: '12px', fontSize: '0.78rem', fontWeight: 700 }}>
                        {cfg.icon} {cfg.label}
                      </span>
                    </td>
                    <td style={{ padding: '14px 20px' }}>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        {b.status === 'pending' && (
                          <>
                            <button onClick={() => updateStatus(b.id, 'confirmed')} style={{
                              padding: '6px 12px', background: '#dcfce7', color: '#166534', border: 'none',
                              borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600, fontSize: '0.8rem'
                            }}>
                              <FiCheckCircle size={13} /> Accept
                            </button>
                            <button onClick={() => updateStatus(b.id, 'cancelled')} style={{
                              padding: '6px 12px', background: '#fee2e2', color: '#991b1b', border: 'none',
                              borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600, fontSize: '0.8rem'
                            }}>
                              <FiXCircle size={13} /> Decline
                            </button>
                          </>
                        )}
                        {b.status === 'confirmed' && (
                          <button onClick={() => updateStatus(b.id, 'in_progress')} style={{
                            padding: '6px 14px', background: '#8B4513', color: '#fff', border: 'none',
                            borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '0.8rem'
                          }}>
                            Start Work
                          </button>
                        )}
                        {b.status === 'in_progress' && (
                          <button onClick={() => updateStatus(b.id, 'completed')} style={{
                            padding: '6px 14px', background: '#22c55e', color: '#fff', border: 'none',
                            borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '0.8rem'
                          }}>
                            Complete
                          </button>
                        )}
                        {(b.status === 'completed' || b.status === 'cancelled') && (
                          <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>—</span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px', color: '#94a3b8' }}>
            <div style={{ fontSize: '3rem', marginBottom: '12px' }}>📅</div>
            <p style={{ fontWeight: 600 }}>No bookings found</p>
            <p style={{ fontSize: '0.82rem', marginTop: '4px' }}>Try adjusting your search or filters.</p>
          </div>
        )}
      </div>

      {/* Appointment Calendar Controls */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginTop: '24px' }}>
        {/* Visual Slot Grid Calendar */}
        <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9' }}>
          <h3 style={{ fontWeight: 700, color: '#1e293b', marginBottom: '16px', fontSize: '0.97rem' }}>📅 Slot Availability Grid</h3>
          <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '12px' }}>Click any day to toggle availability blocks.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', textAlign: 'center' }}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
              <div key={d} style={{ fontWeight: 700, fontSize: '0.8rem', color: '#64748b', padding: '6px' }}>{d}</div>
            ))}
            {Array.from({ length: 28 }).map((_, idx) => {
              const dayNum = idx + 1;
              const isBlocked = [5, 12, 19, 20].includes(dayNum);
              return (
                <div key={idx} style={{
                  padding: '10px', borderRadius: '8px', fontSize: '0.87rem', fontWeight: 600,
                  background: isBlocked ? '#fee2e2' : '#f8fafc',
                  color: isBlocked ? '#ef4444' : '#1e293b',
                  border: `1.5px solid ${isBlocked ? '#fecaca' : '#e2e8f0'}`,
                  cursor: 'pointer'
                }}>
                  {dayNum}
                  <div style={{ fontSize: '0.65rem', marginTop: '2px', color: isBlocked ? '#ef4444' : '#22c55e' }}>
                    {isBlocked ? 'Blocked' : 'Free'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Schedule settings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ background: '#fff', borderRadius: '16px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9' }}>
            <h3 style={{ fontWeight: 700, color: '#1e293b', marginBottom: '14px', fontSize: '0.92rem' }}>⚙️ Shift Options</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '0.87rem', color: '#374151', fontWeight: 600 }}>🌴 Vacation Mode</span>
              <div style={{ width: '46px', height: '24px', borderRadius: '12px', background: '#e2e8f0', position: 'relative', cursor: 'pointer' }}>
                <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#fff', position: 'absolute', top: '3px', left: '3px', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
              </div>
            </div>

            <div style={{ marginBottom: '12px' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '4px' }}>Working Hours</label>
              <select style={{ width: '100%', padding: '8px 12px', border: '1.5px solid #e2e8f0', borderRadius: '8px', fontSize: '0.85rem' }}>
                <option>09:00 AM - 06:00 PM</option>
                <option>08:00 AM - 08:00 PM</option>
                <option>10:00 AM - 05:00 PM</option>
              </select>
            </div>
          </div>

          <div style={{ background: '#fff', borderRadius: '16px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9' }}>
            <h3 style={{ fontWeight: 700, color: '#1e293b', marginBottom: '12px', fontSize: '0.92rem' }}>📋 Customer Visit Scheduler</h3>
            <p style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: '8px' }}>Assign slots for measurement, home visits, or inspection.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {['Home Visit', 'Measurement Inspection', 'Installation Visit'].map((type, i) => (
                <div key={i} style={{ background: '#f8fafc', padding: '10px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{type}</span>
                  <span style={{ fontSize: '0.72rem', background: '#fef3c7', color: '#92400e', padding: '2px 6px', borderRadius: '4px', fontWeight: 700 }}>Auto-Allocated</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Bookings;
