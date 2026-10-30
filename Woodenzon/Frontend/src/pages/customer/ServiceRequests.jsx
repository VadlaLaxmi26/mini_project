import { useState, useEffect } from 'react';
import { serviceRequestsAPI, servicesAPI } from '../../services/api';
import { FiPlusCircle, FiList, FiClock, FiDollarSign, FiMapPin, FiCalendar, FiFileText } from 'react-icons/fi';

function ServiceRequests({ darkMode }) {
  const [requests, setRequests] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    title: '',
    service: '',
    description: '',
    address: '',
    preferred_date: '',
    budget_min: '',
    budget_max: ''
  });

  const fetchData = async () => {
    try {
      const [requestsRes, servicesRes] = await Promise.all([
        serviceRequestsAPI.getMyRequests(),
        servicesAPI.getServices()
      ]);
      setRequests(requestsRes.data || []);
      setServices(servicesRes.data || []);
    } catch (error) {
      console.error('Error fetching service requests:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      const payload = {
        title: form.title,
        service: form.service || null,
        description: form.description,
        address: form.address,
        preferred_date: form.preferred_date || null,
        budget_min: form.budget_min ? parseFloat(form.budget_min) : null,
        budget_max: form.budget_max ? parseFloat(form.budget_max) : null
      };

      await serviceRequestsAPI.createRequest(payload);
      alert('Custom service request posted successfully!');
      setForm({
        title: '',
        service: '',
        description: '',
        address: '',
        preferred_date: '',
        budget_min: '',
        budget_max: ''
      });
      setShowForm(false);
      fetchData();
    } catch (error) {
      console.error('Error creating request:', error);
      alert(error.response?.data?.error || 'Failed to post request. Please check input values.');
    } finally {
      setFormLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#f39c12';
      case 'quoted': return '#9b59b6';
      case 'accepted': return '#27ae60';
      case 'in_progress': return '#2980b9';
      case 'completed': return '#2ecc71';
      case 'cancelled': return '#e74c3c';
      default: return '#7f8c8d';
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '300px' }}>
        <div style={{
          width: '40px', height: '40px', border: '3px solid #f1f5f9',
          borderTop: '3px solid #8B4513', borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px' }}>
      {/* Header Actions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.25rem', fontWeight: 700 }}>
          My Custom Service Requests
        </h2>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            backgroundColor: '#8B4513', color: '#fff', border: 'none',
            borderRadius: '10px', padding: '10px 16px', fontWeight: 700,
            fontSize: '0.85rem', cursor: 'pointer', display: 'flex',
            alignItems: 'center', gap: '6px', transition: 'background 0.2s'
          }}
        >
          <FiPlusCircle /> {showForm ? 'Cancel Request' : 'Post New Request'}
        </button>
      </div>

      {/* Request Post Form */}
      {showForm && (
        <div style={{
          background: darkMode ? '#1e293b' : '#fff',
          border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          borderRadius: '16px', padding: '24px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>
            Post a Custom Job Requirement
          </h3>
          <form onSubmit={handleFormSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '14px' }}>
              {/* Title */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '6px' }}>
                  Project Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Custom Dining Table Restoration"
                  value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                  style={{
                    width: '100%', padding: '10px 14px', borderRadius: '10px',
                    border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                    background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b',
                    outline: 'none'
                  }}
                  required
                />
              </div>

              {/* Service Mapping */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '6px' }}>
                  Target Service Type
                </label>
                <select
                  value={form.service}
                  onChange={e => setForm({ ...form, service: e.target.value })}
                  style={{
                    width: '100%', padding: '10px 14px', borderRadius: '10px',
                    border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                    background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b',
                    outline: 'none'
                  }}
                >
                  <option value="">General Woodworking / Other</option>
                  {services.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.category_name})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Description */}
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '6px' }}>
                Job Description & Specifications
              </label>
              <textarea
                placeholder="List detailed dimensions, wood type, materials required, or specific repair descriptions..."
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                  background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b',
                  outline: 'none', resize: 'vertical', minHeight: '80px'
                }}
                required
              />
            </div>

            {/* Address */}
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '6px' }}>
                Worksite Address
              </label>
              <textarea
                placeholder="Where should the carpenter visit or deliver?"
                value={form.address}
                onChange={e => setForm({ ...form, address: e.target.value })}
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                  background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b',
                  outline: 'none', resize: 'vertical', minHeight: '60px'
                }}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '20px' }}>
              {/* Preferred Date */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '6px' }}>
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={form.preferred_date}
                  onChange={e => setForm({ ...form, preferred_date: e.target.value })}
                  style={{
                    width: '100%', padding: '10px 14px', borderRadius: '10px',
                    border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                    background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b',
                    outline: 'none'
                  }}
                />
              </div>

              {/* Budget Min */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '6px' }}>
                  Min Budget (₹)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 3000"
                  value={form.budget_min}
                  onChange={e => setForm({ ...form, budget_min: e.target.value })}
                  style={{
                    width: '100%', padding: '10px 14px', borderRadius: '10px',
                    border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                    background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b',
                    outline: 'none'
                  }}
                />
              </div>

              {/* Budget Max */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: darkMode ? '#f1f5f9' : '#1e293b', marginBottom: '6px' }}>
                  Max Budget (₹)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 8000"
                  value={form.budget_max}
                  onChange={e => setForm({ ...form, budget_max: e.target.value })}
                  style={{
                    width: '100%', padding: '10px 14px', borderRadius: '10px',
                    border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                    background: darkMode ? '#0f172a' : '#fff', color: darkMode ? '#f1f5f9' : '#1e293b',
                    outline: 'none'
                  }}
                />
              </div>
            </div>

            {/* Form Buttons */}
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                style={{
                  padding: '10px 18px', borderRadius: '10px',
                  border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                  backgroundColor: 'transparent', color: darkMode ? '#94a3b8' : '#64748b',
                  fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={formLoading}
                style={{
                  padding: '10px 18px', borderRadius: '10px', border: 'none',
                  backgroundColor: '#8B4513', color: '#fff',
                  fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer',
                  opacity: formLoading ? 0.7 : 1
                }}
              >
                {formLoading ? 'Submitting...' : 'Post Job Requirement'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Requests List */}
      {requests.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '48px', background: darkMode ? '#1e293b' : '#fff',
          borderRadius: '16px', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, color: '#64748b'
        }}>
          <FiFileText size={32} style={{ marginBottom: '12px', color: '#8B4513' }} />
          <p>You haven't posted any custom service requests yet.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {requests.map(req => (
            <div key={req.id} style={{
              background: darkMode ? '#1e293b' : '#fff',
              border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              borderRadius: '16px', padding: '20px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
              flexWrap: 'wrap', gap: '20px'
            }}>
              <div style={{ flex: 1, minWidth: '280px' }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{
                    backgroundColor: getStatusColor(req.status) + '15',
                    color: getStatusColor(req.status),
                    fontSize: '0.75rem', fontWeight: 700,
                    padding: '3px 10px', borderRadius: '12px',
                    textTransform: 'uppercase'
                  }}>
                    {req.status}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                    ID: #{req.id} | Posted on: {new Date(req.created_at).toLocaleDateString()}
                  </span>
                </div>
                <h3 style={{ color: darkMode ? '#f1f5f9' : '#1e293b', fontSize: '1.05rem', fontWeight: 700, marginBottom: '6px' }}>
                  {req.title}
                </h3>
                <p style={{ fontSize: '0.85rem', background: darkMode ? '#0f172a' : '#f8fafc', padding: '12px', borderRadius: '8px', border: `1px solid ${darkMode ? '#1e293b' : '#e2e8f0'}`, color: darkMode ? '#cbd5e1' : '#475569', marginBottom: '14px' }}>
                  {req.description}
                </p>
                <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', fontSize: '0.8rem', color: darkMode ? '#cbd5e1' : '#475569' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <FiMapPin style={{ color: '#8B4513' }} /> <span>{req.address}</span>
                  </div>
                  {req.preferred_date && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <FiCalendar style={{ color: '#8B4513' }} /> <span>Pref. Date: {req.preferred_date}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Budget Box */}
              <div style={{
                backgroundColor: darkMode ? '#0f172a' : '#f8fafc',
                border: `1.5px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                borderRadius: '12px', padding: '14px 20px',
                textAlign: 'center', minWidth: '150px'
              }}>
                <span style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase' }}>Offered Budget</span>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: darkMode ? '#f1f5f9' : '#1e293b', marginTop: '4px' }}>
                  ₹{parseFloat(req.budget_min || 0).toLocaleString('en-IN')} - ₹{parseFloat(req.budget_max || 0).toLocaleString('en-IN')}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ServiceRequests;
