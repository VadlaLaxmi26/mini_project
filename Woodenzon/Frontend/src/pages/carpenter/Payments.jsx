import React, { useState, useEffect } from 'react';
import { getArtisanStore, saveArtisanStore } from '../../data/artisanPortalData';
import {
  FiCreditCard, FiCheckCircle, FiClock, FiDownload, FiDollarSign,
  FiShield, FiEdit3, FiSave, FiAlertCircle
} from 'react-icons/fi';

export default function Payments({ darkMode }) {
  const [store, setStore] = useState(getArtisanStore());
  const [payoutDetails, setPayoutDetails] = useState(store.profile.payoutDetails || {});
  const [isEditingBank, setIsEditingBank] = useState(false);
  const [requestPayoutSuccess, setRequestPayoutSuccess] = useState(false);

  useEffect(() => {
    const handleUpdate = () => {
      const s = getArtisanStore();
      setStore(s);
      setPayoutDetails(s.profile.payoutDetails || {});
    };
    window.addEventListener('artisan_store_updated', handleUpdate);
    return () => window.removeEventListener('artisan_store_updated', handleUpdate);
  }, []);

  const handleSaveBank = (e) => {
    e.preventDefault();
    const updatedStore = {
      ...store,
      profile: {
        ...store.profile,
        payoutDetails: payoutDetails
      }
    };
    saveArtisanStore(updatedStore);
    setStore(updatedStore);
    setIsEditingBank(false);
  };

  const handleRequestInstantPayout = () => {
    setRequestPayoutSuccess(true);
    setTimeout(() => setRequestPayoutSuccess(false), 4000);
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1440px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            🏦 Bank Accounts, UPI & Payout Settlements
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Manage secure merchant settlement accounts, automatic weekly disbursements, and on-demand milestone transfers
          </p>
        </div>

        <button
          onClick={handleRequestInstantPayout}
          style={{
            padding: '10px 20px', borderRadius: '12px', border: 'none',
            background: 'linear-gradient(135deg, #16a34a, #15803d)', color: '#fff',
            fontWeight: 700, fontSize: '0.84rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px',
            boxShadow: '0 4px 14px rgba(22, 163, 74, 0.3)'
          }}
        >
          <FiDollarSign size={16} /> Request Instant Payout (₹65,075)
        </button>
      </div>

      {requestPayoutSuccess && (
        <div style={{
          background: '#dcfce7', border: '1px solid #86efac', color: '#166534',
          padding: '14px 20px', borderRadius: '12px', marginBottom: '24px',
          fontWeight: 700, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px'
        }}>
          <FiCheckCircle size={20} /> Payout request of ₹65,075 approved! Transfer initiated to {payoutDetails.bankName} (UTR: HD7829410).
        </div>
      )}

      {/* Grid: Bank Config & Payout Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px', marginBottom: '28px' }}>
        {/* Bank & UPI Details Card */}
        <div style={{
          background: darkMode ? '#1e293b' : '#fff',
          borderRadius: '20px', padding: '28px',
          border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
              💳 Verified Merchant Settlement Bank
            </h3>
            <button
              onClick={() => setIsEditingBank(!isEditingBank)}
              style={{
                padding: '6px 12px', borderRadius: '8px', border: 'none',
                background: darkMode ? '#334155' : '#f1f5f9', color: 'inherit',
                fontSize: '0.76rem', fontWeight: 700, cursor: 'pointer'
              }}
            >
              {isEditingBank ? 'Cancel' : 'Edit Bank'}
            </button>
          </div>

          {isEditingBank ? (
            <form onSubmit={handleSaveBank} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '4px' }}>Account Holder Name</label>
                <input
                  type="text"
                  value={payoutDetails.accountHolder}
                  onChange={e => setPayoutDetails({ ...payoutDetails, accountHolder: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '4px' }}>Bank Name</label>
                <input
                  type="text"
                  value={payoutDetails.bankName}
                  onChange={e => setPayoutDetails({ ...payoutDetails, bankName: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '4px' }}>Account Number</label>
                <input
                  type="text"
                  value={payoutDetails.accountNumber}
                  onChange={e => setPayoutDetails({ ...payoutDetails, accountNumber: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '4px' }}>IFSC Code</label>
                <input
                  type="text"
                  value={payoutDetails.ifscCode}
                  onChange={e => setPayoutDetails({ ...payoutDetails, ifscCode: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '4px' }}>UPI VPA ID</label>
                <input
                  type="text"
                  value={payoutDetails.upiId}
                  onChange={e => setPayoutDetails({ ...payoutDetails, upiId: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1.5px solid #cbd5e1', background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit' }}
                />
              </div>
              <button
                type="submit"
                style={{ padding: '10px', background: '#8B4513', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}
              >
                Save Payout Config
              </button>
            </form>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748b' }}>Account Holder:</span>
                <strong>{payoutDetails.accountHolder}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748b' }}>Bank & IFSC:</span>
                <strong>{payoutDetails.bankName} ({payoutDetails.ifscCode})</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748b' }}>Account Number:</span>
                <strong>{payoutDetails.accountNumber}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748b' }}>UPI Address:</span>
                <strong style={{ color: '#8B4513' }}>{payoutDetails.upiId}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, paddingTop: '10px' }}>
                <span style={{ color: '#64748b' }}>Auto Schedule:</span>
                <strong style={{ color: '#16a34a' }}>{payoutDetails.autoPayoutSchedule}</strong>
              </div>
            </div>
          )}
        </div>

        {/* Payout Settlement History */}
        <div style={{
          background: darkMode ? '#1e293b' : '#fff',
          borderRadius: '20px', padding: '28px',
          border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
        }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, margin: '0 0 16px 0' }}>
            📜 Recent Bank Settlement Batches
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { batch: 'SETTL-2025-08', date: '19 Feb 2025', amount: 95575, utr: 'HDFC98210384', status: 'Settled to Bank' },
              { batch: 'SETTL-2025-07', date: '12 Feb 2025', amount: 142274, utr: 'HDFC89123049', status: 'Settled to Bank' },
              { batch: 'SETTL-2025-06', date: '05 Feb 2025', amount: 88500, utr: 'HDFC77102934', status: 'Settled to Bank' }
            ].map((s, idx) => (
              <div
                key={idx}
                style={{
                  padding: '14px', borderRadius: '14px',
                  background: darkMode ? '#0f172a' : '#f8fafc',
                  border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                }}
              >
                <div>
                  <strong style={{ fontSize: '0.88rem' }}>₹{s.amount.toLocaleString()}</strong>
                  <p style={{ margin: '2px 0 0 0', fontSize: '0.72rem', color: '#64748b' }}>
                    {s.batch} • {s.date} • UTR: {s.utr}
                  </p>
                </div>
                <span style={{ background: '#dcfce7', color: '#166534', padding: '3px 10px', borderRadius: '10px', fontSize: '0.72rem', fontWeight: 700 }}>
                  {s.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
