/**
 * AppShell — main layout with sidebar, header, and content area.
 * Sidebar is role-aware and feature-aware.
 */

import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { useFeature } from '@/components/tease/FeatureGate';
import { navigationItems } from '@/lib/navigation';
import type { NavItem } from '@/types';

import brandingConfig from '@config/branding.json';
import featuresConfig from '@config/features.json';
import type { FeatureConfig } from '@/types';

export function AppShell() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const visibleItems = navigationItems.filter((item) => {
    // Role check
    if (item.requiredRoles && user) {
      if (!item.requiredRoles.some((r) => user.roles.includes(r))) {
        return false;
      }
    }
    return true;
  });

  const getFeatureStatus = (feature?: string) => {
    if (!feature) return 'active';
    const config = (featuresConfig as Record<string, FeatureConfig>)[feature];
    return config?.status ?? 'active';
  };

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#f8f9fa' }}>
      {/* Sidebar */}
      <aside
        style={{
          width: sidebarCollapsed ? '72px' : '260px',
          background: brandingConfig.primaryColor,
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          transition: 'width 0.2s ease',
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        {/* Logo / brand */}
        <div
          style={{
            padding: '1.25rem',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            cursor: 'pointer',
          }}
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        >
          <div style={{ fontWeight: 700, fontSize: '1.125rem', whiteSpace: 'nowrap' }}>
            {sidebarCollapsed ? brandingConfig.shortName.charAt(0) : brandingConfig.shortName}
          </div>
          {!sidebarCollapsed && (
            <div style={{ fontSize: '0.75rem', opacity: 0.7, marginTop: '0.25rem' }}>
              {brandingConfig.primaryTagline}
            </div>
          )}
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1, padding: '0.75rem 0', overflowY: 'auto' }}>
          {visibleItems.map((item) => {
            const status = getFeatureStatus(item.feature);
            const isTeased = status === 'teased';

            return (
              <NavLink
                key={item.path}
                to={item.path}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.625rem 1.25rem',
                  color: isActive ? '#fff' : 'rgba(255,255,255,0.75)',
                  background: isActive ? 'rgba(255,255,255,0.12)' : 'transparent',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  fontWeight: isActive ? 600 : 400,
                  borderLeft: isActive ? '3px solid ' + brandingConfig.secondaryColor : '3px solid transparent',
                  transition: 'all 0.15s ease',
                  opacity: isTeased ? 0.6 : 1,
                  whiteSpace: 'nowrap',
                })}
              >
                <span style={{ width: '20px', textAlign: 'center', fontSize: '1rem' }}>
                  {getIcon(item.icon)}
                </span>
                {!sidebarCollapsed && (
                  <>
                    <span style={{ flex: 1 }}>{item.label}</span>
                    {isTeased && (
                      <span
                        style={{
                          fontSize: '0.625rem',
                          background: 'rgba(255,255,255,0.15)',
                          padding: '0.125rem 0.5rem',
                          borderRadius: '999px',
                        }}
                      >
                        Soon
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* User */}
        {user && !sidebarCollapsed && (
          <div
            style={{
              padding: '1rem 1.25rem',
              borderTop: '1px solid rgba(255,255,255,0.1)',
              fontSize: '0.8125rem',
            }}
          >
            <div style={{ fontWeight: 600 }}>{user.displayName}</div>
            <div style={{ opacity: 0.6, fontSize: '0.75rem' }}>
              {user.roles.join(', ')}
            </div>
            <button
              onClick={signOut}
              style={{
                marginTop: '0.5rem',
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                color: '#fff',
                padding: '0.375rem 0.75rem',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.75rem',
                width: '100%',
              }}
            >
              Sign Out
            </button>
          </div>
        )}
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, overflow: 'auto' }}>
        {/* Header */}
        <header
          style={{
            padding: '1rem 1.5rem',
            background: '#fff',
            borderBottom: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h1 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0, color: '#1a202c' }}>
            {brandingConfig.productName}
          </h1>
        </header>

        {/* Page content */}
        <div style={{ padding: '1.5rem' }}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}

// Simple icon mapping — replace with lucide-react icons in production
function getIcon(name: string): string {
  const icons: Record<string, string> = {
    LayoutDashboard: '📊',
    FileText: '📄',
    Upload: '⬆️',
    Users: '👥',
    Search: '🔍',
    MessageCircle: '💬',
    Send: '📤',
    Mail: '✉️',
    Settings: '⚙️',
  };
  return icons[name] || '📌';
}
