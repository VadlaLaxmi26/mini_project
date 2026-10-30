import React, { useState } from 'react';
import { FiClock, FiFilter, FiDownload } from 'react-icons/fi';

const demoHistory = [
  { id: 1, name: 'Handcrafted Dining Table', action: 'created', date: '2024-01-10', price: 25000, status: 'active' },
  { id: 2, name: 'Wooden Cabinet', action: 'updated', date: '2024-01-12', price: 18000, status: 'active' },
  { id: 3, name: 'Bedside Table', action: 'sold', date: '2024-01-14', price: 5500, status: 'completed' },
  { id: 4, name: 'Custom Bookshelf', action: 'created', date: '2024-01-18', price: 12000, status: 'active' },
  { id: 5, name: 'Decorative Shelf', action: 'out_of_stock', date: '2024-01-20', price: 3500, status: 'out_of_stock' },
  { id: 6, name: 'Wooden Sofa Frame', action: 'updated', date: '2024-01-22', price: 35000, status: 'active' },
  { id: 7, name: 'Coffee Table', action: 'sold', date: '2024-01-23', price: 8500, status: 'completed' },
  { id: 8, name: 'TV Console', action: 'created', date: '2024-01-25', price: 14000, status: 'active' },
];

function ProductHistory() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const getActionStyle = (action) => {
    const map = {
      created: { bg: '#dbeafe', color: '#1d4ed8', label: '+ Created' },
      updated: { bg: '#fef3c7', color: '#92400e', label: '✏️ Updated' },
      sold: { bg: '#dcfce7', color: '#166534', label: '✅ Sold' },
      out_of_stock: { bg: '#fee2e2', color: '#991b1b', label: '❌ Out of Stock' },
      deleted: { bg: '#f1f5f9', color: '#475569', label: '🗑️ Deleted' },
    };
    return map[action] || map.created;
  };

  const filtered = demoHistory.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || item.action === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#1e293b' }}>📜 Product History</h2>
          <p style={{ color: '#64748b', marginTop: '4px' }}>All product activity and changes</p>
        </div>
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          padding: '10px 18px', border: '1.5px solid #e2e8f0', borderRadius: '10px',
          background: '#fff', cursor: 'pointer', fontWeight: 600, color: '#374151'
        }}>
          <FiDownload /> Export
        </button>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {[
          { label: 'Total Products', value: '24', icon: '📦', color: '#3b82f6' },
          { label: 'Sold This Month', value: '7', icon: '✅', color: '#22c55e' },
          { label: 'Updated', value: '12', icon: '✏️', color: '#f59e0b' },
          { label: 'Out of Stock', value: '2', icon: '❌', color: '#ef4444' },
        ].map((stat, i) => (
          <div key={i} style={{
            background: '#fff', borderRadius: '14px', padding: '18px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9'
          }}>
            <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>{stat.icon}</div>
            <p style={{ fontSize: '1.6rem', fontWeight: 700, color: stat.color }}>{stat.value}</p>
            <p style={{ fontSize: '0.8rem', color: '#64748b' }}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{
        background: '#fff', borderRadius: '14px', padding: '16px 20px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: '20px',
        display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center'
      }}>
        <FiFilter style={{ color: '#94a3b8' }} />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search by product name..." style={{
            flex: 1, minWidth: '200px', padding: '8px 14px', border: '1.5px solid #e2e8f0',
            borderRadius: '8px', fontSize: '0.9rem', outline: 'none'
          }} />
        <div style={{ display: 'flex', gap: '8px' }}>
          {['all', 'created', 'updated', 'sold', 'out_of_stock'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '8px 14px', borderRadius: '8px', border: 'none',
              background: filter === f ? '#8B4513' : '#f1f5f9',
              color: filter === f ? '#fff' : '#64748b',
              cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem', transition: 'all 0.2s',
              textTransform: 'capitalize'
            }}>
              {f.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div style={{ background: '#fff', borderRadius: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden', border: '1px solid #f1f5f9' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f8fafc' }}>
                {['Product', 'Action', 'Date', 'Price', 'Status'].map(h => (
                  <th key={h} style={{ padding: '14px 20px', textAlign: 'left', fontSize: '0.82rem', fontWeight: 700, color: '#64748b', borderBottom: '1px solid #e2e8f0' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, i) => {
                const actionStyle = getActionStyle(item.action);
                return (
                  <tr key={item.id} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#f8fafc'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '14px 20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>🪑</div>
                        <p style={{ fontWeight: 600, color: '#1e293b', fontSize: '0.9rem' }}>{item.name}</p>
                      </div>
                    </td>
                    <td style={{ padding: '14px 20px' }}>
                      <span style={{ background: actionStyle.bg, color: actionStyle.color, padding: '4px 10px', borderRadius: '12px', fontSize: '0.78rem', fontWeight: 700 }}>
                        {actionStyle.label}
                      </span>
                    </td>
                    <td style={{ padding: '14px 20px', color: '#64748b', fontSize: '0.87rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <FiClock size={13} />
                        {item.date}
                      </div>
                    </td>
                    <td style={{ padding: '14px 20px', fontWeight: 700, color: '#8B4513' }}>
                      ₹{item.price.toLocaleString()}
                    </td>
                    <td style={{ padding: '14px 20px' }}>
                      <span style={{
                        background: item.status === 'active' ? '#dcfce7' : item.status === 'completed' ? '#dbeafe' : '#fee2e2',
                        color: item.status === 'active' ? '#166534' : item.status === 'completed' ? '#1d4ed8' : '#991b1b',
                        padding: '3px 10px', borderRadius: '12px', fontSize: '0.78rem', fontWeight: 600, textTransform: 'capitalize'
                      }}>
                        {item.status.replace('_', ' ')}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px', color: '#94a3b8' }}>
            <FiClock style={{ fontSize: '3rem', marginBottom: '12px' }} />
            <p style={{ fontWeight: 600 }}>No history found</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductHistory;
