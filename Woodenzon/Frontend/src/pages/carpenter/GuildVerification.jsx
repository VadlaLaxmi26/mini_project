import React, { useState } from 'react';
import { getArtisanStore } from '../../data/artisanPortalData';
import {
  FiAward, FiShield, FiCheckCircle, FiStar, FiMapPin,
  FiUploadCloud, FiLock, FiLayers
} from 'react-icons/fi';

export default function GuildVerification({ darkMode }) {
  const [store] = useState(getArtisanStore());
  const profile = store.profile;

  const guildTiers = [
    {
      level: 'Silver Guild',
      tier: 1,
      badge: '🥈',
      desc: 'Verified Independent Woodworker',
      criteria: [
        { label: 'Government Aadhaar / PAN Verification', met: true },
        { label: 'Physical Workshop Address & Geo-Pin', met: true },
        { label: 'Minimum 2 Years Professional Craft Experience', met: true },
        { label: 'Maintain > 4.0 Customer Satisfaction', met: true }
      ],
      benefits: [
        'List up to 10 products on Woodenzon',
        'Receive local neighborhood service leads',
        'Standard 7-day payout cycle'
      ]
    },
    {
      level: 'Artisan Gold',
      tier: 2,
      badge: '🥇',
      desc: 'Certified Hardwood Furniture Specialist',
      criteria: [
        { label: '50+ Successfully Fulfilled Orders', met: true },
        { label: 'Kiln Seasoning & Moisture Testing Certified', met: true },
        { label: 'Maintain > 4.6 Customer Rating', met: true },
        { label: '< 2% Order Return Rate', met: true }
      ],
      benefits: [
        'Unlimited catalog listings',
        'Direct Custom Commission bidding',
        'Priority search placement in Woodenzon Catalog',
        'Twice-weekly bank payouts'
      ]
    },
    {
      level: 'Master Woodworker Elite',
      tier: 3,
      badge: '👑',
      desc: 'Master Craftsman & Heritage Guild Leader',
      criteria: [
        { label: '500+ Lifetime Bespoke Furniture Masterpieces', met: true },
        { label: '15+ Years Mastery in Solid Burma Teak / Sheesham', met: true },
        { label: 'Master Guild National Certification', met: true },
        { label: 'Maintain > 4.9 Rating across 400+ Reviews', met: true }
      ],
      benefits: [
        'Exclusive "Master Craftsman" Gold Badge on all listings',
        'Instant On-Demand Bank & UPI Payouts',
        'Featured Hero placement on Woodenzon Homepage',
        'Dedicated 24/7 Priority Partner Account Executive',
        'VIP Access to National Luxury Penthouse Custom Commissions'
      ]
    }
  ];

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1440px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          👑 Master Artisan Guild & KYC Verification
        </h2>
        <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
          Track your guild rank progression, verified credentials, craftsmanship audits, and exclusive platform privileges
        </p>
      </div>

      {/* Current Standing Card */}
      <div style={{
        background: 'linear-gradient(135deg, #2b1704 0%, #4a2306 50%, #78350f 100%)',
        borderRadius: '20px', padding: '28px 32px', color: '#fff',
        marginBottom: '28px', border: '2px solid #fbbf24',
        boxShadow: '0 10px 30px rgba(74, 35, 6, 0.3)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#fed7aa', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
              CURRENT GUILD STANDING
            </span>
            <h1 style={{ fontSize: '2rem', fontWeight: 900, margin: '4px 0 8px 0', color: '#fde68a' }}>
              👑 {profile.guildLevel} (Tier {profile.guildLevelTier})
            </h1>
            <p style={{ margin: 0, fontSize: '0.9rem', color: '#fef3c7' }}>
              Master Craftsman: <strong>{profile.ownerName}</strong> • {profile.businessName}
            </p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', padding: '14px 24px', borderRadius: '16px', textAlign: 'center' }}>
            <span style={{ fontSize: '0.76rem', color: '#fed7aa' }}>GUILD INTEGRITY SCORE</span>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 900, margin: '2px 0 0 0', color: '#86efac' }}>99.4 / 100</h2>
          </div>
        </div>
      </div>

      {/* Guild Tiers Breakdown */}
      <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '0 0 16px 0' }}>Guild Rank Progression System</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '22px', marginBottom: '28px' }}>
        {guildTiers.map(tier => {
          const isCurrent = tier.tier === profile.guildLevelTier;

          return (
            <div
              key={tier.tier}
              style={{
                background: darkMode ? '#1e293b' : '#fff',
                borderRadius: '20px', padding: '24px',
                border: isCurrent ? '2.5px solid #d97706' : `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                boxShadow: isCurrent ? '0 8px 25px rgba(217, 119, 6, 0.15)' : 'none',
                position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
              }}
            >
              {isCurrent && (
                <span style={{
                  position: 'absolute', top: '-12px', right: '20px',
                  background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: '#fff',
                  padding: '3px 12px', borderRadius: '12px', fontSize: '0.72rem', fontWeight: 800
                }}>
                  CURRENT RANK
                </span>
              )}

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '1.6rem' }}>{tier.badge}</span>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>{tier.level}</h4>
                    <span style={{ fontSize: '0.76rem', color: '#64748b' }}>{tier.desc}</span>
                  </div>
                </div>

                <h5 style={{ fontSize: '0.82rem', fontWeight: 700, margin: '14px 0 8px 0', color: '#8B4513' }}>Verification Criteria:</h5>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px', fontSize: '0.78rem' }}>
                  {tier.criteria.map((c, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ color: c.met ? '#16a34a' : '#94a3b8', fontWeight: 800 }}>{c.met ? '✓' : '○'}</span>
                      <span style={{ color: c.met ? 'inherit' : '#94a3b8' }}>{c.label}</span>
                    </div>
                  ))}
                </div>

                <h5 style={{ fontSize: '0.82rem', fontWeight: 700, margin: '0 0 8px 0', color: '#16a34a' }}>Privileges Unlocked:</h5>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.76rem', color: '#64748b' }}>
                  {tier.benefits.map((b, idx) => (
                    <p key={idx} style={{ margin: 0 }}>• {b}</p>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
