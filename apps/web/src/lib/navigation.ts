/**
 * Navigation configuration.
 * Sidebar items are filtered by role and feature status.
 * Teased features show in sidebar with a subtle indicator.
 */

import type { NavItem } from '@/types';

export const navigationItems: NavItem[] = [
  // Always visible
  {
    label: 'Dashboard',
    path: '/',
    icon: 'LayoutDashboard',
    feature: 'dashboard',
  },

  // Phase 1 — Active
  {
    label: 'Document Library',
    path: '/documents',
    icon: 'FileText',
    feature: 'documents',
  },
  {
    label: 'Upload',
    path: '/documents/upload',
    icon: 'Upload',
    feature: 'documents',
    requiredRoles: ['manager', 'maintainer', 'superUser'],
  },
  {
    label: 'Teams',
    path: '/teams',
    icon: 'Users',
    feature: 'teams',
  },

  // Phase 2 — Teased
  {
    label: 'Ask Your Documents',
    path: '/search',
    icon: 'Search',
    feature: 'semanticSearch',
  },
  {
    label: 'AI Assistant',
    path: '/chat',
    icon: 'MessageCircle',
    feature: 'chatAssistant',
  },

  // Phase 3 — Teased
  {
    label: 'Publish & Track',
    path: '/distribute',
    icon: 'Send',
    feature: 'distribution',
    requiredRoles: ['manager', 'maintainer', 'superUser'],
  },
  {
    label: 'Messages',
    path: '/messages',
    icon: 'Mail',
    feature: 'messaging',
  },

  // Admin — Active from Phase 1
  {
    label: 'Admin',
    path: '/admin',
    icon: 'Settings',
    requiredRoles: ['superUser'],
  },
];
