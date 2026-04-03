/**
 * Placeholder pages for teased features and admin.
 * Teased pages show the FeatureGate tease preview.
 * Admin shows actual Phase 1 management views.
 */

import React from 'react';
import { FeatureGate } from '@/components/tease/FeatureGate';
import { useAuth } from '@/features/auth/AuthContext';

// --- Teased Pages (wrap in FeatureGate) ---

export function SearchPage() {
  return (
    <FeatureGate feature="semanticSearch">
      <div>Semantic search active</div>
    </FeatureGate>
  );
}

export function ChatPage() {
  return (
    <FeatureGate feature="chatAssistant">
      <div>Chat assistant active</div>
    </FeatureGate>
  );
}

export function DistributionPage() {
  return (
    <FeatureGate feature="distribution">
      <div>Distribution active</div>
    </FeatureGate>
  );
}

export function MessagesPage() {
  return (
    <FeatureGate feature="messaging">
      <div>Messaging active</div>
    </FeatureGate>
  );
}

// --- Teams (Phase 1 Active) ---

export function TeamsPage() {
  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0 0 1rem', color: '#1a202c' }}>
        Teams & Groups
      </h2>
      <div style={{
        background: '#fff',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        padding: '3rem',
        textAlign: 'center',
      }}>
        <p style={{ color: '#718096', margin: 0, fontSize: '0.9375rem' }}>
          Teams will appear here once configured by an administrator.
        </p>
      </div>
    </div>
  );
}

// --- Admin (Phase 1 Active) ---

export function AdminPage() {
  const { user } = useAuth();

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0 0 0.5rem', color: '#1a202c' }}>
        Administration
      </h2>
      <p style={{ color: '#718096', margin: '0 0 1.5rem', fontSize: '0.9375rem' }}>
        Manage users, roles, teams, and system settings.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
        <AdminCard title="Users" description="Manage member accounts and profiles" path="/admin/users" icon="👥" />
        <AdminCard title="Roles" description="Assign and manage role permissions" path="/admin/roles" icon="🔐" />
        <AdminCard title="Teams" description="Create and configure teams" path="/admin/teams" icon="🏷️" />
        <AdminCard title="Documents" description="Manage document policies and classification" path="/admin/documents" icon="📄" />
        <AdminCard title="Audit Log" description="View all system activity" path="/admin/audit" icon="📋" />
        <AdminCard title="Settings" description="System configuration and branding" path="/admin/settings" icon="⚙️" />
      </div>
    </div>
  );
}

function AdminCard({ title, description, path, icon }: { title: string; description: string; path: string; icon: string }) {
  return (
    <a
      href={path}
      style={{
        background: '#fff',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        padding: '1.25rem',
        textDecoration: 'none',
        display: 'block',
        transition: 'border-color 0.15s ease',
      }}
    >
      <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{icon}</div>
      <h3 style={{ margin: '0 0 0.25rem', fontSize: '0.9375rem', fontWeight: 600, color: '#1a202c' }}>{title}</h3>
      <p style={{ margin: 0, fontSize: '0.8125rem', color: '#718096' }}>{description}</p>
    </a>
  );
}
