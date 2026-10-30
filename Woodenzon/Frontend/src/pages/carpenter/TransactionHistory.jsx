import React, { useState, useEffect } from 'react';
import { FiDollarSign, FiDownload, FiFilter } from 'react-icons/fi';
import { paymentsAPI } from '../../services/api';

function TransactionHistory() {
  const [filter, setFilter] = useState('all');
  const [dateRange, setDateRange] = useState('month');
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const res = await paymentsAPI.getPaymentHistory();
      if (res.data && Array.isArray(res.data)) {
        const mapped = res.data.map(p => ({
          id: `TXN-${String(p.id).padStart(3, '0')}`,
          description: `Payment for Booking #${p.booking}`,
          customer: p.customer_name || 'Customer',
          type: p.status === 'refunded' ? 'debit' : 'credit',
          amount: parseFloat(p.amount || 0),
          commission: parseFloat(p.platform_commission || 0),
          net: parseFloat(p.net_amount || 0),
          date: p.created_at ? new Date(p.created_at).toLocaleDateString('en-CA') : '',
          status: p.status === 'completed' ? 'success' : p.status === 'refunded' ? 'refunded' : p.status === 'failed' ? 'failed' : 'pending',
        }));
        setTransactions(mapped);
      } else {
        setTransactions([]);
      }
    } catch (err) {
      console.error('Failed to fetch transactions:', err);
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  const totalCredits = transactions.filter(t => t.type === 'credit' && t.status === 'success').reduce((a, b) => a + b.net, 0);
  const totalDebits = transactions.filter(t => t.type === 'debit').reduce((a, b) => a + b.amount, 0);
  const totalCommission = transactions.filter(t => t.status === 'success').reduce((a, b) => a + b.commission, 0);

  const filtered = transactions.filter(t => {
    if (filter === 'all') return true;
    return t.type === filter || t.status === filter;
  });

  const statusCfg = {
    success: { bg: '#dcfce7', color: '#166534', label: 'Success' },
    pending: { bg: '#fef3c7', color: '#92400e', label: 'Pending' },
    refunded: { bg: '#fee2e2', color: '#991b1b', label: 'Refunded' },
    failed: { bg: '#f1f5f9', color: '#64748b', label: 'Failed' },
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '400px' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '12px' }}>⏳</div>
          <p style={{ color: '#64748b', fontWeight: 600 }}>Loading transactions...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#1e293b' }}>💸 Transaction History</h2>
          <p style={{ color: '#64748b', marginTop: '4px' }}>All financial transactions</p>
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 18px', border: '1.5px solid #e2e8f0', borderRadius: '10px', background: '#fff', cursor: 'pointer', fontWeight: 600, color: '#374151' }}>
          <FiDownload /> Export CSV
        </button>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {[
          { label: 'Net Earnings', value: `₹${totalCredits.toLocaleString()}`, icon: '💰', color: '#22c55e', bg: '#dcfce7' },
          { label: 'Total Debits', value: `₹${totalDebits.toLocaleString()}`, icon: '📤', color: '#ef4444', bg: '#fee2e2' },
          { label: 'Platform Commission', value: `₹${totalCommission.toLocaleString()}`, icon: '🏢', color: '#f59e0b', bg: '#fef3c7' },
          { label: 'Transactions', value: transactions.length, icon: '📊', color: '#3b82f6', bg: '#dbeafe' },
        ].map((s, i) => (
          <div key={i} style={{ background: '#fff', borderRadius: '16px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '-10px', right: '-10px', width: '60px', height: '60px', borderRadius: '50%', background: s.bg, opacity: 0.6 }} />
            <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>{s.icon}</div>
            <p style={{ fontSize: '1.4rem', fontWeight: 700, color: s.color }}>{s.value}</p>
            <p style={{ fontSize: '0.8rem', color: '#64748b' }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ background: '#fff', borderRadius: '14px', padding: '14px 20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: '20px', display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
        <FiFilter style={{ color: '#94a3b8' }} />
        <span style={{ fontWeight: 600, color: '#374151', fontSize: '0.87rem' }}>Filter:</span>
        {[
          { value: 'all', label: 'All' },
          { value: 'credit', label: '💚 Credits' },
          { value: 'debit', label: '🔴 Debits' },
          { value: 'pending', label: '⏳ Pending' },
          { value: 'refunded', label: '↩️ Refunded' },
        ].map(f => (
          <button key={f.value} onClick={() => setFilter(f.value)} style={{
            padding: '6px 14px', borderRadius: '8px', border: 'none',
            background: filter === f.value ? '#8B4513' : '#f1f5f9',
            color: filter === f.value ? '#fff' : '#64748b',
            cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem', transition: 'all 0.2s'
          }}>{f.label}</button>
        ))}
      </div>

      {/* Transactions Table */}
      <div style={{ background: '#fff', borderRadius: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden', border: '1px solid #f1f5f9' }}>
        {filtered.length > 0 ? (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f8fafc' }}>
                {['Transaction ID', 'Description', 'Customer', 'Amount', 'Commission', 'Net', 'Date', 'Status'].map(h => (
                  <th key={h} style={{ padding: '14px 16px', textAlign: 'left', fontSize: '0.82rem', fontWeight: 700, color: '#64748b', borderBottom: '1px solid #e2e8f0' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(txn => {
                const sCfg = statusCfg[txn.status] || statusCfg.pending;
                return (
                  <tr key={txn.id} style={{ borderBottom: '1px solid #f1f5f9' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#f8fafc'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ fontFamily: 'monospace', fontWeight: 700, color: '#8B4513', fontSize: '0.82rem' }}>{txn.id}</span>
                    </td>
                    <td style={{ padding: '14px 16px', color: '#374151', fontSize: '0.87rem', maxWidth: '160px' }}>{txn.description}</td>
                    <td style={{ padding: '14px 16px', color: '#374151', fontSize: '0.87rem' }}>{txn.customer}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ fontWeight: 700, color: txn.type === 'credit' ? '#22c55e' : '#ef4444', fontSize: '0.9rem' }}>
                        {txn.type === 'credit' ? '+' : '-'}₹{txn.amount.toLocaleString()}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px', color: '#f59e0b', fontWeight: 600, fontSize: '0.87rem' }}>
                      {txn.commission > 0 ? `-₹${txn.commission.toLocaleString()}` : '—'}
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ fontWeight: 700, color: txn.net >= 0 ? '#22c55e' : '#ef4444', fontSize: '0.9rem' }}>
                        {txn.net >= 0 ? '+' : ''}₹{Math.abs(txn.net).toLocaleString()}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px', color: '#64748b', fontSize: '0.82rem' }}>{txn.date}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ background: sCfg.bg, color: sCfg.color, padding: '4px 10px', borderRadius: '12px', fontSize: '0.78rem', fontWeight: 700 }}>
                        {sCfg.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px', color: '#94a3b8' }}>
            <div style={{ fontSize: '3rem', marginBottom: '12px' }}>💸</div>
            <p style={{ fontWeight: 600 }}>No transactions yet</p>
            <p style={{ fontSize: '0.82rem', marginTop: '4px' }}>Transaction history will appear here after payments are processed.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default TransactionHistory;
