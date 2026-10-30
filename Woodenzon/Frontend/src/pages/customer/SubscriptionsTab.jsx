import React, { useState, useEffect } from 'react';
import { authAPI } from '../../services/api';
import {
  FiAward, FiCheck, FiStar, FiCalendar, FiCreditCard,
  FiFileText, FiShield, FiX, FiCheckCircle, FiZap, FiAlertCircle
} from 'react-icons/fi';

const PLANS = [
  {
    id: 'silver',
    name: 'Woodenzon Silver Club',
    price: 999,
    cycle: 'year',
    popular: false,
    perks: [
      '5% Flat Discount on all Solid Wood products',
      'Free Standard Freight Delivery',
      'Dedicated Customer Support',
      'Quarterly Woodworking Digest'
    ]
  },
  {
    id: 'gold',
    name: 'Woodenzon Artisan VIP Gold',
    price: 2999,
    cycle: 'year',
    popular: true,
    current: true,
    perks: [
      '15% Flat VIP Discount on Burma Teak & Sheesham lines',
      'Free White-Glove Assembled Doorstep Delivery',
      'Complimentary Annual Natural Beeswax Conditioning Kit',
      'Priority 24/7 Master Carpenter Blueprint Consultation',
      'Zero-Deductible 10-Year Termite & Craft Warranty'
    ]
  },
  {
    id: 'elite',
    name: 'Master Woodworker Elite VIP',
    price: 5999,
    cycle: 'year',
    popular: false,
    perks: [
      '20% Unlimited Discount on All Custom Carpentry',
      'Express 48-Hour Priority Freight Dispatch',
      'Quarterly In-Home Carpenter Maintenance Inspection Visit',
      'Direct WhatsApp Hotline to Guild Grandmasters',
      'Lifetime Heirlooms Warranty & Free Refinishing'
    ]
  }
];

export default function SubscriptionsTab({ darkMode }) {
  const [currentPlan, setCurrentPlan] = useState('Woodenzon Artisan VIP Gold');
  const [status, setStatus] = useState('Active');
  const [renewalDate, setRenewalDate] = useState('15 Apr 2027');
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const [billingHistory] = useState([
    { id: 'INV-SUB-8812', date: '15 Apr 2026', plan: 'Woodenzon Artisan VIP Gold (Annual)', amount: 2999, status: 'Paid', paymentMethod: 'HDFC Visa Card •••• 4242' },
    { id: 'INV-SUB-7104', date: '15 Apr 2025', plan: 'Woodenzon Silver Club (Annual)', amount: 999, status: 'Paid', paymentMethod: 'ICICI Debit Card •••• 8890' }
  ]);

  const handleUpgrade = (planName) => {
    setCurrentPlan(planName);
    setStatus('Active');
    setIsUpgradeModalOpen(false);
    setSuccessMsg(`Successfully upgraded to ${planName}!`);
    try {
      authAPI.updateMembership({ action: 'upgrade', plan: planName }).catch(() => {});
    } catch (e) {}
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleCancelAutoRenew = () => {
    setStatus('Cancelled (Active until 15 Apr 2027)');
    setIsCancelModalOpen(false);
    setSuccessMsg('Membership auto-renewal has been cancelled. You retain full VIP access until the end of your billing cycle.');
    try {
      authAPI.updateMembership({ action: 'cancel' }).catch(() => {});
    } catch (e) {}
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const cardBg = darkMode ? '#1e293b' : '#ffffff';
  const borderCol = darkMode ? '#334155' : '#e2e8f0';
  const textMain = darkMode ? '#f8fafc' : '#1e293b';
  const textMuted = darkMode ? '#94a3b8' : '#64748b';

  return (
    <div style={{ padding: '24px', maxWidth: '1100px', margin: '0 auto' }}>
      {/* Header bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ margin: '0 0 4px 0', color: textMain, fontSize: '1.4rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FiAward color="#d97706" /> Subscriptions & Artisan Memberships
          </h2>
          <p style={{ margin: 0, color: textMuted, fontSize: '0.85rem' }}>
            Manage your Woodenzon Club tier, white-glove delivery perks, and annual billing information.
          </p>
        </div>

        <button
          onClick={() => setIsUpgradeModalOpen(true)}
          style={{
            background: 'linear-gradient(135deg, #d97706, #b45309)',
            border: 'none', padding: '10px 20px', borderRadius: '12px',
            color: '#fff', fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '8px',
            boxShadow: '0 4px 12px rgba(217,119,6,0.3)'
          }}
        >
          <FiZap size={16} /> Upgrade / Change Plan
        </button>
      </div>

      {successMsg && (
        <div style={{
          background: '#dcfce7', border: '1px solid #86efac', color: '#166534',
          padding: '12px 18px', borderRadius: '12px', marginBottom: '20px',
          fontWeight: 600, fontSize: '0.88rem'
        }}>
          <FiCheckCircle size={16} /> {successMsg}
        </div>
      )}

      {/* Current Active Plan Card */}
      <div style={{
        background: 'linear-gradient(135deg, #78350f 0%, #451a03 50%, #1e0d02 100%)',
        borderRadius: '20px', padding: '32px', color: '#ffffff',
        marginBottom: '32px', position: 'relative', overflow: 'hidden',
        boxShadow: '0 12px 30px rgba(120,53,15,0.25)'
      }}>
        <div style={{
          position: 'absolute', right: '-20px', bottom: '-30px',
          fontSize: '160px', opacity: 0.08, pointerEvents: 'none', userSelect: 'none'
        }}>👑</div>

        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px', position: 'relative', zIndex: 1 }}>
          <div>
            <span style={{
              background: '#f59e0b', color: '#78350f', padding: '4px 12px',
              borderRadius: '20px', fontSize: '0.75rem', fontWeight: 800,
              display: 'inline-flex', alignItems: 'center', gap: '4px', textTransform: 'uppercase'
            }}>
              <FiStar size={12} /> Current Active Tier
            </span>

            <h1 style={{ margin: '12px 0 6px 0', fontSize: '1.8rem', fontWeight: 800 }}>
              {currentPlan}
            </h1>

            <p style={{ margin: 0, opacity: 0.9, fontSize: '0.9rem' }}>
              Status: <strong style={{ color: status.includes('Cancelled') ? '#fca5a5' : '#86efac' }}>{status}</strong> • Renews on <strong>{renewalDate}</strong>
            </p>
          </div>

          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>Billed Annually</span>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f59e0b' }}>
              ₹2,999 <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>/ year</span>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.15)' }}>
          <h4 style={{ margin: '0 0 12px 0', fontSize: '0.95rem', fontWeight: 700, color: '#fde68a' }}>
            Your Included VIP Member Benefits:
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
            {[
              'Free White-Glove Assembled Delivery on all hardwood orders',
              '15% Flat VIP Discount on Burma Teak & Sheesham collections',
              'Complimentary Annual Solid Wood Conditioning & Beeswax Polish Kit',
              'Priority 24/7 Master Carpenter Consultation & Blueprinting',
              'Zero-deductible 10-Year Termite & Structural Craftsmanship Warranty'
            ].map((perk, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', opacity: 0.95 }}>
                <FiCheckCircle size={14} color="#f59e0b" style={{ flexShrink: 0 }} /> {perk}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', marginTop: '24px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
          <button
            onClick={() => setIsUpgradeModalOpen(true)}
            style={{
              background: '#f59e0b', color: '#78350f', border: 'none',
              padding: '9px 20px', borderRadius: '10px', fontSize: '0.85rem',
              fontWeight: 800, cursor: 'pointer'
            }}
          >
            Upgrade Membership
          </button>
          {!status.includes('Cancelled') && (
            <button
              onClick={() => setIsCancelModalOpen(true)}
              style={{
                background: 'rgba(255,255,255,0.15)', color: '#ffffff',
                border: '1px solid rgba(255,255,255,0.3)',
                padding: '9px 18px', borderRadius: '10px', fontSize: '0.85rem',
                fontWeight: 600, cursor: 'pointer'
              }}
            >
              Cancel Auto-Renewal
            </button>
          )}
        </div>
      </div>

      {/* Billing Invoice History */}
      <div style={{
        background: cardBg, border: `1px solid ${borderCol}`,
        borderRadius: '20px', padding: '28px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
      }}>
        <h3 style={{ margin: '0 0 16px 0', color: textMain, fontSize: '1.15rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FiFileText color="#8B4513" /> Membership Billing Invoices
        </h3>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
            <thead>
              <tr style={{ borderBottom: `1.5px solid ${borderCol}`, color: textMuted, textAlign: 'left' }}>
                <th style={{ padding: '10px 0' }}>Invoice No.</th>
                <th style={{ padding: '10px 0' }}>Billing Date</th>
                <th style={{ padding: '10px 0' }}>Plan Name</th>
                <th style={{ padding: '10px 0' }}>Payment Method</th>
                <th style={{ padding: '10px 0', textAlign: 'right' }}>Amount</th>
                <th style={{ padding: '10px 0', textAlign: 'center' }}>Receipt</th>
              </tr>
            </thead>
            <tbody>
              {billingHistory.map((bill, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${borderCol}`, color: textMain }}>
                  <td style={{ padding: '14px 0', fontWeight: 700 }}>{bill.id}</td>
                  <td style={{ padding: '14px 0', color: textMuted }}>{bill.date}</td>
                  <td style={{ padding: '14px 0' }}>
                    <strong>{bill.plan}</strong>
                  </td>
                  <td style={{ padding: '14px 0', color: textMuted }}>{bill.paymentMethod}</td>
                  <td style={{ padding: '14px 0', textAlign: 'right', fontWeight: 800, color: '#8B4513' }}>
                    ₹{bill.amount.toLocaleString('en-IN')}
                  </td>
                  <td style={{ padding: '14px 0', textAlign: 'center' }}>
                    <button
                      onClick={() => alert(`Downloading Invoice ${bill.id}...`)}
                      style={{
                        background: 'transparent', border: `1px solid ${borderCol}`,
                        color: textMain, padding: '4px 10px', borderRadius: '6px',
                        fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer'
                      }}
                    >
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upgrade / Change Plan Modal */}
      {isUpgradeModalOpen && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
          zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '20px', backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            background: cardBg, border: `1px solid ${borderCol}`,
            borderRadius: '20px', width: '100%', maxWidth: '820px',
            maxHeight: '90vh', overflowY: 'auto', padding: '28px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)', position: 'relative'
          }}>
            <button
              onClick={() => setIsUpgradeModalOpen(false)}
              style={{
                position: 'absolute', top: '20px', right: '20px',
                background: 'transparent', border: 'none', color: textMuted,
                cursor: 'pointer', padding: '4px'
              }}
            >
              <FiX size={20} />
            </button>

            <h3 style={{ margin: '0 0 6px 0', color: textMain, fontSize: '1.3rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FiAward color="#d97706" /> Choose Your Woodenzon Artisan Tier
            </h3>
            <p style={{ margin: '0 0 24px 0', color: textMuted, fontSize: '0.85rem' }}>
              Save thousands on custom timber orders and enjoy premium white-glove furniture delivery.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '16px' }}>
              {PLANS.map((plan) => {
                const isCurrent = currentPlan.toLowerCase().includes(plan.id);
                return (
                  <div
                    key={plan.id}
                    style={{
                      background: darkMode ? '#0f172a' : '#f8fafc',
                      border: `2px solid ${isCurrent ? '#d97706' : borderCol}`,
                      borderRadius: '16px', padding: '20px',
                      display: 'flex', flexDirection: 'column',
                      justifyContent: 'space-between', position: 'relative'
                    }}
                  >
                    {plan.popular && (
                      <span style={{
                        position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)',
                        background: '#d97706', color: '#fff', padding: '2px 10px',
                        borderRadius: '12px', fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase'
                      }}>
                        Most Popular
                      </span>
                    )}

                    <div>
                      <h4 style={{ margin: '0 0 8px 0', color: textMain, fontSize: '1.05rem', fontWeight: 800 }}>
                        {plan.name}
                      </h4>
                      <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#8B4513', marginBottom: '16px' }}>
                        ₹{plan.price.toLocaleString('en-IN')} <span style={{ fontSize: '0.75rem', color: textMuted }}>/ year</span>
                      </div>

                      <ul style={{ margin: 0, paddingLeft: '18px', color: textMuted, fontSize: '0.78rem', lineHeight: '1.6' }}>
                        {plan.perks.map((p, idx) => (
                          <li key={idx} style={{ marginBottom: '4px' }}>{p}</li>
                        ))}
                      </ul>
                    </div>

                    <button
                      onClick={() => handleUpgrade(plan.name)}
                      disabled={isCurrent}
                      style={{
                        marginTop: '20px',
                        background: isCurrent ? 'rgba(100,116,139,0.2)' : 'linear-gradient(135deg, #d97706, #b45309)',
                        color: isCurrent ? textMuted : '#fff',
                        border: 'none', padding: '10px', borderRadius: '10px',
                        fontWeight: 700, fontSize: '0.82rem',
                        cursor: isCurrent ? 'default' : 'pointer'
                      }}
                    >
                      {isCurrent ? 'Current Plan' : 'Select Plan'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Cancel Renewal Confirmation Modal */}
      {isCancelModalOpen && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
          zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '20px', backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            background: cardBg, border: `1px solid ${borderCol}`,
            borderRadius: '20px', width: '100%', maxWidth: '460px',
            padding: '28px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
          }}>
            <h3 style={{ margin: '0 0 10px 0', color: textMain, fontSize: '1.2rem', fontWeight: 800 }}>
              Cancel Membership Auto-Renewal?
            </h3>
            <p style={{ margin: '0 0 20px 0', color: textMuted, fontSize: '0.85rem', lineHeight: '1.5' }}>
              Your Woodenzon Artisan VIP Gold perks will remain active until <strong>15 Apr 2027</strong>. After this date, you will lose your 15% VIP discount, free white-glove assembly, and annual beeswax care kit.
            </p>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setIsCancelModalOpen(false)}
                style={{
                  background: 'transparent', border: `1px solid ${borderCol}`,
                  padding: '8px 18px', borderRadius: '10px', color: textMain, fontWeight: 600, cursor: 'pointer'
                }}
              >
                Keep My Membership
              </button>
              <button
                onClick={handleCancelAutoRenew}
                style={{
                  background: '#ef4444', color: '#fff', border: 'none',
                  padding: '8px 20px', borderRadius: '10px', fontWeight: 700, cursor: 'pointer'
                }}
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
