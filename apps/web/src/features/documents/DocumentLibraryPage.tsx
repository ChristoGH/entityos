/**
 * Document Library — browse and search organisation documents.
 * Shows classification badges, briefing previews, and acknowledgement status.
 */

import React, { useState } from 'react';
import { useAuth } from '@/features/auth/AuthContext';

export function DocumentLibraryPage() {
  const { user } = useAuth();
  const [filter, setFilter] = useState('all');

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, color: '#1a202c' }}>
          Document Library
        </h2>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {['all', 'policy', 'minutes', 'notice', 'handbook', 'financial_report', 'training_material'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '0.375rem 0.875rem',
              borderRadius: '999px',
              border: filter === f ? '2px solid #1B2A4A' : '1px solid #e2e8f0',
              background: filter === f ? '#1B2A4A' : '#fff',
              color: filter === f ? '#fff' : '#4a5568',
              fontSize: '0.8125rem',
              fontWeight: 500,
              cursor: 'pointer',
              textTransform: 'capitalize',
            }}
          >
            {f === 'all' ? 'All' : f.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      {/* Document list — placeholder */}
      <div style={{
        background: '#fff',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        padding: '3rem',
        textAlign: 'center',
      }}>
        <p style={{ color: '#a0aec0', margin: '0 0 0.5rem', fontSize: '1.25rem' }}>📄</p>
        <p style={{ color: '#718096', margin: '0 0 1rem', fontSize: '0.9375rem' }}>
          No documents yet. Upload your first document to get started.
        </p>
        {user && (user.roles.includes('manager') || user.roles.includes('maintainer') || user.roles.includes('superUser')) && (
          <a
            href="/documents/upload"
            style={{
              display: 'inline-block',
              padding: '0.5rem 1.25rem',
              background: '#1B2A4A',
              color: '#fff',
              borderRadius: '8px',
              textDecoration: 'none',
              fontSize: '0.875rem',
              fontWeight: 500,
            }}
          >
            Upload Document
          </a>
        )}
      </div>
    </div>
  );
}
