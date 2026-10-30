import React, { useState, useEffect } from 'react';
import { getArtisanStore, saveArtisanStore } from '../../data/artisanPortalData';
import {
  FiDollarSign, FiTrendingUp, FiDownload, FiCreditCard,
  FiCheckCircle, FiClock, FiAlertCircle, FiArrowUpRight, FiCalendar
} from 'react-icons/fi';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, Title, Tooltip, Legend, Filler, ArcElement
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

export default function RevenueAnalytics({ darkMode }) {
  const [store, setStore] = useState(getArtisanStore());
  const [transactions, setTransactions] = useState(store.earningsTransactions || []);
  const [selectedTimeframe, setSelectedTimeframe] = useState('Monthly'); // 'Daily' | 'Weekly' | 'Monthly' | 'Yearly'

  useEffect(() => {
    const handleUpdate = () => {
      const s = getArtisanStore();
      setStore(s);
      setTransactions(s.earningsTransactions || []);
    };
    window.addEventListener('artisan_store_updated', handleUpdate);
    return () => window.removeEventListener('artisan_store_updated', handleUpdate);
  }, []);

  const ordersGross = (store.orders || []).reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
  const customGross = (store.customCommissions || []).reduce((sum, c) => sum + (Number(c.paidAmount || c.totalEstimatedPrice) || 0), 0);
  const servicesGross = (store.servicePipeline || []).reduce((sum, s) => sum + (Number(s.totalCost) || 0), 0);
  const totalGross = ordersGross + customGross + servicesGross;
  const platformFee = Math.round(totalGross * 0.05); // 5% platform fee
  const gstTaxDeducted = Math.round(totalGross * 0.09); // 9% GST
  const netEarnings = totalGross - platformFee;
  const pendingPayout = (store.earningsTransactions || [])
    .filter(t => t.status === 'Processing' || t.status === 'Pending')
    .reduce((sum, t) => sum + (Number(t.amount) || 0), 0) || Math.round(netEarnings * 0.15);

  const earningsChartData = {
    labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb (Current)'],
    datasets: [
      {
        label: 'Gross Revenue (₹)',
        data: [173000, 217000, 252000, 324000, 308000, 406499],
        borderColor: '#8B4513',
        backgroundColor: 'rgba(139, 69, 19, 0.15)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Net Artisan Payouts (₹)',
        data: [164350, 206150, 239400, 307800, 292600, 386174],
        borderColor: '#16a34a',
        backgroundColor: 'transparent',
        tension: 0.4
      }
    ]
  };

  const revenueStreamData = {
    labels: ['Ready-Made Catalog (48%)', 'Bespoke Custom Orders (38%)', 'Woodworking Services (14%)'],
    datasets: [
      {
        data: [48, 38, 14],
        backgroundColor: ['#8B4513', '#d97706', '#2563eb'],
        borderWidth: 0
      }
    ]
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1440px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            💰 Sales, Earnings & Financial Operating Ledger
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Audited financial breakdown across catalog sales, custom commission milestones, service bookings, and direct bank payouts
          </p>
        </div>

        <button
          onClick={() => alert('Tax Statement PDF for FY2024-25 downloaded successfully.')}
          style={{
            padding: '10px 18px', borderRadius: '12px', border: 'none',
            background: '#8B4513', color: '#fff', fontWeight: 700, fontSize: '0.84rem',
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px',
            boxShadow: '0 4px 14px rgba(139, 69, 19, 0.3)'
          }}
        >
          <FiDownload size={15} /> Download Annual Tax Statement
        </button>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '28px' }}>
        {[
          { label: 'Total Gross Sales', value: `₹${totalGross.toLocaleString()}`, sub: 'Lifetime Volume', color: '#16a34a', bg: '#dcfce7' },
          { label: 'Net Artisan Earnings', value: `₹${netEarnings.toLocaleString()}`, sub: 'After 5% Woodenzon Fee', color: '#8B4513', bg: '#fef3c7' },
          { label: 'Pending Payout', value: `₹${pendingPayout.toLocaleString()}`, sub: 'Next batch settlement (Mon)', color: '#2563eb', bg: '#dbeafe' },
          { label: 'Platform & GST Taxes', value: `₹${(platformFee + gstTaxDeducted).toLocaleString()}`, sub: '100% Tax Compliant', color: '#78350f', bg: '#ffedd5' }
        ].map((kpi, idx) => (
          <div
            key={idx}
            style={{
              background: darkMode ? '#1e293b' : '#fff',
              borderRadius: '16px', padding: '20px',
              border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
            }}
          >
            <span style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>{kpi.label}</span>
            <h3 style={{ fontSize: '1.45rem', fontWeight: 800, margin: '4px 0', color: darkMode ? '#f8fafc' : '#0f172a' }}>{kpi.value}</h3>
            <p style={{ margin: 0, fontSize: '0.74rem', color: kpi.color, fontWeight: 700 }}>{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Analytics Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr', gap: '24px', marginBottom: '28px' }}>
        <div style={{
          background: darkMode ? '#1e293b' : '#fff',
          borderRadius: '20px', padding: '24px',
          border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`
        }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 800, margin: '0 0 16px 0' }}>📈 Revenue & Settlement Trajectory</h3>
          <div style={{ height: '240px' }}>
            <Line data={earningsChartData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        <div style={{
          background: darkMode ? '#1e293b' : '#fff',
          borderRadius: '20px', padding: '24px',
          border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`
        }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 800, margin: '0 0 16px 0' }}>🍰 Revenue Stream Mix</h3>
          <div style={{ height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Doughnut data={revenueStreamData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>
      </div>

      {/* Earnings Ledger Table */}
      <div style={{
        background: darkMode ? '#1e293b' : '#fff',
        borderRadius: '20px', overflow: 'hidden',
        border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`
      }}>
        <div style={{ padding: '18px 24px', borderBottom: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}` }}>
          <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>📋 Detailed Transaction & Settlement Ledger</h3>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.84rem' }}>
          <thead>
            <tr style={{ background: darkMode ? '#0f172a' : '#f8fafc', color: '#64748b' }}>
              <th style={{ padding: '14px 20px' }}>Transaction ID</th>
              <th style={{ padding: '14px 14px' }}>Date</th>
              <th style={{ padding: '14px 14px' }}>Category & Item</th>
              <th style={{ padding: '14px 14px' }}>Gross Volume</th>
              <th style={{ padding: '14px 14px' }}>Platform Fee (5%)</th>
              <th style={{ padding: '14px 14px' }}>Net Settlement</th>
              <th style={{ padding: '14px 20px', textAlign: 'right' }}>Payout Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(txn => (
              <tr key={txn.id} style={{ borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}` }}>
                <td style={{ padding: '14px 20px', fontWeight: 800, color: '#8B4513' }}>{txn.id}</td>
                <td style={{ padding: '14px 14px' }}>{txn.date}</td>
                <td style={{ padding: '14px 14px' }}>
                  <strong>{txn.item}</strong>
                  <span style={{ display: 'block', fontSize: '0.72rem', color: '#64748b' }}>{txn.type}</span>
                </td>
                <td style={{ padding: '14px 14px' }}>₹{txn.gross.toLocaleString()}</td>
                <td style={{ padding: '14px 14px', color: '#dc2626' }}>-₹{txn.fee.toLocaleString()}</td>
                <td style={{ padding: '14px 14px', fontWeight: 800, color: '#16a34a' }}>₹{txn.net.toLocaleString()}</td>
                <td style={{ padding: '14px 20px', textAlign: 'right' }}>
                  <span style={{
                    padding: '3px 10px', borderRadius: '12px', fontSize: '0.74rem', fontWeight: 700,
                    background: txn.status.includes('Paid') ? '#dcfce7' : '#fef3c7',
                    color: txn.status.includes('Paid') ? '#166534' : '#92400e'
                  }}>
                    {txn.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
