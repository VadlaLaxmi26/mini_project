import React, { useState, useEffect } from 'react';
import { getArtisanStore, saveArtisanStore } from '../../data/artisanPortalData';
import {
  FiCalendar, FiClock, FiMapPin, FiPhone, FiCheckCircle, FiTool,
  FiAlertTriangle, FiPlus, FiChevronRight, FiCheck, FiX, FiNavigation
} from 'react-icons/fi';

const PIPELINE_STAGES = [
  'New Request',
  'Contacted',
  'Measurement Scheduled',
  'Customer Approved',
  'Work Scheduled',
  'In Progress',
  'Quality Check',
  'Completed'
];

export default function ServicePipeline({ onNavigate, darkMode }) {
  const [store, setStore] = useState(getArtisanStore());
  const [pipeline, setPipeline] = useState(store.servicePipeline || []);
  const [selectedJob, setSelectedJob] = useState(null);
  const [viewMode, setViewMode] = useState('board'); // 'board' | 'list'

  useEffect(() => {
    const handleUpdate = () => {
      const s = getArtisanStore();
      setStore(s);
      setPipeline(s.servicePipeline || []);
    };
    window.addEventListener('artisan_store_updated', handleUpdate);
    return () => window.removeEventListener('artisan_store_updated', handleUpdate);
  }, []);

  const handleAdvanceStage = (jobId, currentStage) => {
    const currentIndex = PIPELINE_STAGES.indexOf(currentStage);
    if (currentIndex >= 0 && currentIndex < PIPELINE_STAGES.length - 1) {
      const nextStage = PIPELINE_STAGES[currentIndex + 1];
      const updated = pipeline.map(j => {
        if (j.id === jobId) {
          return { ...j, status: nextStage };
        }
        return j;
      });
      const updatedStore = { ...store, servicePipeline: updated };
      saveArtisanStore(updatedStore);
      setPipeline(updated);
    }
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1440px', margin: '0 auto', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            📋 Service Requests & On-Site Job Pipeline
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Manage doorstep appointments, scheduled measurements, emergency structural repairs, and on-site completion
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setViewMode('board')}
            style={{
              padding: '8px 16px', borderRadius: '10px', border: 'none',
              background: viewMode === 'board' ? '#8B4513' : (darkMode ? '#1e293b' : '#e2e8f0'),
              color: viewMode === 'board' ? '#fff' : 'inherit', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer'
            }}
          >
            Kanban Stages
          </button>
          <button
            onClick={() => setViewMode('list')}
            style={{
              padding: '8px 16px', borderRadius: '10px', border: 'none',
              background: viewMode === 'list' ? '#8B4513' : (darkMode ? '#1e293b' : '#e2e8f0'),
              color: viewMode === 'list' ? '#fff' : 'inherit', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer'
            }}
          >
            Schedule List
          </button>
        </div>
      </div>

      {/* Kanban Board View */}
      {viewMode === 'board' ? (
        <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '20px' }}>
          {PIPELINE_STAGES.map(stage => {
            const jobsInStage = pipeline.filter(j => j.status === stage || (stage === 'Completed' && j.status === 'Completed'));

            return (
              <div
                key={stage}
                style={{
                  minWidth: '280px', width: '280px', flexShrink: 0,
                  background: darkMode ? '#1e293b' : '#f8fafc',
                  borderRadius: '16px', padding: '16px',
                  border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                  display: 'flex', flexDirection: 'column'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', borderBottom: `2px solid ${darkMode ? '#334155' : '#e2e8f0'}`, paddingBottom: '8px' }}>
                  <h4 style={{ margin: 0, fontSize: '0.85rem', fontWeight: 800 }}>{stage}</h4>
                  <span style={{ background: '#8B4513', color: '#fff', fontSize: '0.72rem', fontWeight: 700, padding: '2px 8px', borderRadius: '10px' }}>
                    {jobsInStage.length}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
                  {jobsInStage.map(job => {
                    const isUrgent = job.urgency.includes('Emergency');

                    return (
                      <div
                        key={job.id}
                        style={{
                          background: darkMode ? '#0f172a' : '#fff',
                          borderRadius: '14px', padding: '16px',
                          border: `1.5px solid ${isUrgent ? '#ef4444' : (darkMode ? '#334155' : '#e2e8f0')}`,
                          boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
                        }}
                      >
                        {isUrgent && (
                          <span style={{ display: 'inline-block', background: '#fee2e2', color: '#dc2626', fontSize: '0.68rem', fontWeight: 800, padding: '2px 6px', borderRadius: '6px', marginBottom: '6px' }}>
                            🚨 2h Emergency
                          </span>
                        )}

                        <h5 style={{ margin: '0 0 4px 0', fontSize: '0.9rem', fontWeight: 700 }}>{job.serviceTitle}</h5>
                        <p style={{ margin: '0 0 8px 0', fontSize: '0.76rem', color: '#64748b' }}>
                          Client: <strong>{job.customerName}</strong> ({job.phone})
                        </p>

                        <div style={{ background: darkMode ? '#1e293b' : '#f8fafc', padding: '8px 10px', borderRadius: '8px', fontSize: '0.73rem', marginBottom: '10px' }}>
                          <p style={{ margin: '0 0 2px 0' }}>📍 {job.address}</p>
                          <p style={{ margin: 0, color: '#8B4513', fontWeight: 700 }}>⏰ {job.scheduledDate}</p>
                        </div>

                        <p style={{ margin: '0 0 10px 0', fontSize: '0.72rem', color: '#475569', fontStyle: 'italic' }}>
                          "{job.notes}"
                        </p>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, paddingTop: '10px' }}>
                          <span style={{ fontWeight: 800, color: '#16a34a', fontSize: '0.8rem' }}>{job.estimatedFee}</span>
                          <button
                            onClick={() => handleAdvanceStage(job.id, job.status)}
                            style={{
                              padding: '5px 10px', background: '#8B4513', color: '#fff',
                              border: 'none', borderRadius: '8px', fontSize: '0.72rem', fontWeight: 700,
                              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px'
                            }}
                          >
                            Next Step →
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Schedule List View */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {pipeline.map(job => (
            <div
              key={job.id}
              style={{
                background: darkMode ? '#1e293b' : '#fff',
                borderRadius: '16px', padding: '20px',
                border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                  <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>{job.serviceTitle}</h4>
                  <span style={{ fontSize: '0.72rem', background: '#fef3c7', color: '#92400e', padding: '2px 8px', borderRadius: '8px', fontWeight: 700 }}>
                    {job.status}
                  </span>
                </div>
                <p style={{ margin: '0 0 4px 0', fontSize: '0.8rem', color: '#64748b' }}>
                  👤 {job.customerName} ({job.phone}) • 📍 {job.address}
                </p>
                <p style={{ margin: 0, fontSize: '0.76rem', color: '#475569' }}>
                  ⏰ Appointment: <strong>{job.scheduledDate}</strong> • Notes: {job.notes}
                </p>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#16a34a' }}>{job.estimatedFee}</span>
                <div style={{ marginTop: '8px', display: 'flex', gap: '6px' }}>
                  <button
                    onClick={() => handleAdvanceStage(job.id, job.status)}
                    style={{
                      padding: '7px 14px', background: '#8B4513', color: '#fff',
                      border: 'none', borderRadius: '8px', fontSize: '0.76rem', fontWeight: 700, cursor: 'pointer'
                    }}
                  >
                    Advance Status →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
