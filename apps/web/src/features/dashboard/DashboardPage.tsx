/**
 * Dashboard — the first thing users see after login.
 * Shows: what's new, what needs attention, team summaries.
 * This is where the platform feels alive and role-aware.
 */

import React from 'react';
import { useAuth } from '@/features/auth/AuthContext';
import { getFeaturesByStatus } from '@/components/tease/FeatureGate';
import brandingConfig from '@config/branding.json';

export function DashboardPage() {
  const { user } = useAuth();
  const featureGroups = getFeaturesByStatus();

  return (
    <div>
      {/* Welcome */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0 0 0.25rem', color: '#1a202c' }}>
          Welcome back{user ? `, ${user.displayName}` : ''}
        </h2>
        <p style={{ color: '#718096', margin: 0, fontSize: '0.9375rem' }}>
          Here's what's happening in your organisation
        </p>
      </div>

      {/* Quick stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <StatCard label="What's New" value="—" subtitle="Since your last visit" color={brandingConfig.accentColor} />
        <StatCard label="Needs Attention" value="—" subtitle="Awaiting your action" color={brandingConfig.secondaryColor} />
        <StatCard label="Documents" value="—" subtitle="In your library" color={brandingConfig.primaryColor} />
        <StatCard label="Teams" value="—" subtitle="You belong to" color="#48bb78" />
      </div>

      {/* What's New section */}
      <SectionCard title="What's New" emptyMessage="No new documents since your last visit. You're all caught up.">
        {/* TODO: Map over whatsNew documents */}
      </SectionCard>

      {/* Needs Attention */}
      <SectionCard title="Needs Your Attention" emptyMessage="Nothing requires your action right now.">
        {/* TODO: Map over needsAttention items (unacknowledged policies, pending reviews) */}
      </SectionCard>

      {/* Coming Soon — roadmap preview */}
      {featureGroups.teased.length > 0 && (
        <div style={{ marginTop: '2rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#4a5568', marginBottom: '1rem' }}>
            Coming to {brandingConfig.shortName}
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
            {featureGroups.teased.map((feature) => (
              <div
                key={feature.key}
                style={{
                  background: '#fff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '1.25rem',
                }}
              >
                <div style={{ fontSize: '0.75rem', color: brandingConfig.accentColor, fontWeight: 600, marginBottom: '0.375rem' }}>
                  Phase {feature.expectedPhase}
                </div>
                <h4 style={{ margin: '0 0 0.375rem', fontSize: '0.9375rem', fontWeight: 600, color: '#1a202c' }}>
                  {feature.label}
                </h4>
                <p style={{ margin: 0, fontSize: '0.8125rem', color: '#718096', lineHeight: 1.5 }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, subtitle, color }: { label: string; value: string; subtitle: string; color: string }) {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #e2e8f0',
      borderRadius: '12px',
      padding: '1.25rem',
      borderLeft: `4px solid ${color}`,
    }}>
      <div style={{ fontSize: '0.8125rem', color: '#718096', marginBottom: '0.25rem' }}>{label}</div>
      <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1a202c' }}>{value}</div>
      <div style={{ fontSize: '0.75rem', color: '#a0aec0', marginTop: '0.25rem' }}>{subtitle}</div>
    </div>
  );
}

function SectionCard({ title, emptyMessage, children }: { title: string; emptyMessage: string; children?: React.ReactNode }) {
  const hasContent = React.Children.count(children) > 0;

  return (
    <div style={{
      background: '#fff',
      border: '1px solid #e2e8f0',
      borderRadius: '12px',
      padding: '1.5rem',
      marginBottom: '1rem',
    }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '0 0 1rem', color: '#1a202c' }}>
        {title}
      </h3>
      {hasContent ? children : (
        <p style={{ color: '#a0aec0', margin: 0, fontSize: '0.875rem' }}>{emptyMessage}</p>
      )}
    </div>
  );
}
