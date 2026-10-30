import React, { useState, useEffect } from 'react';
import { getArtisanStore, saveArtisanStore } from '../../data/artisanPortalData';
import {
  FiStar, FiMessageSquare, FiImage, FiCheckCircle, FiSend,
  FiTrendingUp, FiThumbsUp, FiHeart
} from 'react-icons/fi';

export default function ReviewsFeedback({ darkMode }) {
  const [store, setStore] = useState(getArtisanStore());
  const [reviews, setReviews] = useState(store.reviews || []);
  const [replyInput, setReplyInput] = useState({});

  useEffect(() => {
    const handleUpdate = () => {
      const s = getArtisanStore();
      setStore(s);
      setReviews(s.reviews || []);
    };
    window.addEventListener('artisan_store_updated', handleUpdate);
    return () => window.removeEventListener('artisan_store_updated', handleUpdate);
  }, []);

  const handleSendReply = (reviewId) => {
    const text = replyInput[reviewId];
    if (!text || !text.trim()) return;

    const updatedReviews = reviews.map(r => {
      if (r.id === reviewId) {
        return {
          ...r,
          carpenterReply: text.trim(),
          replyDate: new Date().toLocaleDateString()
        };
      }
      return r;
    });

    const updatedStore = { ...store, reviews: updatedReviews };
    saveArtisanStore(updatedStore);
    setReviews(updatedReviews);
    setReplyInput({ ...replyInput, [reviewId]: '' });
  };

  const ratingCategories = [
    { label: 'Solid Wood Timber Quality', score: '4.98' },
    { label: 'Mortise & Tenon Joinery', score: '5.00' },
    { label: 'Surface Finishing & Polish', score: '4.92' },
    { label: 'Delivery & White-Glove Care', score: '4.88' },
    { label: 'Client Communication', score: '4.95' },
    { label: 'Doorstep Assembly & Level', score: '4.90' }
  ];

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1440px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          ⭐ Customer Reviews, Ratings & Craftsmanship Sentiment
        </h2>
        <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
          Manage your verified master reputation, reply to client photo reviews, and track categorical ratings
        </p>
      </div>

      {/* Ratings Overview Card */}
      <div style={{
        background: darkMode ? '#1e293b' : '#fff',
        borderRadius: '20px', padding: '28px',
        border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
        marginBottom: '28px', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '28px', alignItems: 'center'
      }}>
        <div style={{ textAlign: 'center', borderRight: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, paddingRight: '20px' }}>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 900, margin: 0, color: '#f59e0b' }}>4.94</h1>
          <div style={{ color: '#f59e0b', fontSize: '1.3rem', margin: '4px 0' }}>★★★★★</div>
          <p style={{ margin: 0, fontSize: '0.82rem', color: '#64748b' }}>
            Based on <strong>{store.profile.totalReviews} verified patron reviews</strong>
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          {ratingCategories.map((cat, idx) => (
            <div key={idx} style={{ background: darkMode ? '#0f172a' : '#f8fafc', padding: '12px 14px', borderRadius: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>
                <span>{cat.label}</span>
                <span style={{ color: '#f59e0b' }}>⭐ {cat.score}</span>
              </div>
              <div style={{ width: '100%', height: '6px', background: darkMode ? '#334155' : '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: `${(parseFloat(cat.score) / 5) * 100}%`, height: '100%', background: '#8B4513', borderRadius: '3px' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews Feed with Reply Option */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {reviews.map(rev => (
          <div
            key={rev.id}
            style={{
              background: darkMode ? '#1e293b' : '#fff',
              borderRadius: '20px', padding: '24px',
              border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              boxShadow: '0 2px 12px rgba(0,0,0,0.03)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
              <div>
                <strong style={{ fontSize: '1rem' }}>{rev.customerName}</strong>
                <span style={{ fontSize: '0.75rem', color: '#64748b', display: 'block' }}>Reviewed on: {rev.date}</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ color: '#f59e0b', fontWeight: 800, fontSize: '0.92rem' }}>⭐ {rev.rating.toFixed(1)} / 5.0</span>
                <p style={{ margin: '2px 0 0 0', fontSize: '0.74rem', color: '#8B4513', fontWeight: 700 }}>
                  Product: {rev.productName}
                </p>
              </div>
            </div>

            <p style={{ fontSize: '0.88rem', lineHeight: '1.5', margin: '0 0 14px 0' }}>
              "{rev.comment}"
            </p>

            {/* Photos */}
            {rev.photos && rev.photos.length > 0 && (
              <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
                {rev.photos.map((p, idx) => (
                  <img
                    key={idx}
                    src={p}
                    alt="Customer Review"
                    style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover', border: '1px solid #cbd5e1' }}
                  />
                ))}
              </div>
            )}

            {/* Artisan Response */}
            {rev.carpenterReply ? (
              <div style={{
                background: darkMode ? '#0f172a' : '#f8fafc',
                padding: '14px 18px', borderRadius: '14px',
                borderLeft: '4px solid #8B4513', fontSize: '0.84rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <strong style={{ color: '#8B4513' }}>Master David Sharma (Artisan Reply)</strong>
                  <span style={{ fontSize: '0.72rem', color: '#64748b' }}>{rev.replyDate}</span>
                </div>
                <p style={{ margin: 0 }}>{rev.carpenterReply}</p>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
                <input
                  type="text"
                  placeholder="Reply publicly as Master Craftsman..."
                  value={replyInput[rev.id] || ''}
                  onChange={e => setReplyInput({ ...replyInput, [rev.id]: e.target.value })}
                  style={{
                    flex: 1, padding: '9px 14px', borderRadius: '10px',
                    border: `1.5px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                    background: darkMode ? '#0f172a' : '#f8fafc', color: 'inherit', fontSize: '0.84rem'
                  }}
                />
                <button
                  onClick={() => handleSendReply(rev.id)}
                  style={{
                    padding: '9px 18px', background: '#8B4513', color: '#fff',
                    border: 'none', borderRadius: '10px', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer'
                  }}
                >
                  Post Reply
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
