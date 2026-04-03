/**
 * Application routes.
 * All routes are role-guarded and feature-gated.
 */

import React from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';

import { AppShell } from '@/components/layout/AppShell';
import { RouteGuard } from '@/features/auth/RouteGuard';
import { FeatureGate } from '@/components/tease/FeatureGate';

// Pages
import { LoginPage } from '@/features/auth/LoginPage';
import { DashboardPage } from '@/features/dashboard/DashboardPage';
import { DocumentLibraryPage } from '@/features/documents/DocumentLibraryPage';
import { DocumentUploadPage } from '@/features/documents/DocumentUploadPage';

// Placeholder pages for teased/future features
function TeasedPage({ feature }: { feature: string }) {
  return <FeatureGate feature={feature}><div /></FeatureGate>;
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div style={{ padding: '2rem', textAlign: 'center', color: '#718096' }}>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1a202c' }}>{title}</h2>
      <p>This section is under development.</p>
    </div>
  );
}

const router = createBrowserRouter([
  // Public routes
  { path: '/auth/login', element: <LoginPage /> },

  // Protected routes inside the shell
  {
    element: (
      <RouteGuard>
        <AppShell />
      </RouteGuard>
    ),
    children: [
      { index: true, element: <DashboardPage /> },

      // Documents — Phase 1 Active
      { path: 'documents', element: <DocumentLibraryPage /> },
      {
        path: 'documents/upload',
        element: (
          <RouteGuard requiredRoles={['manager', 'maintainer', 'superUser']}>
            <DocumentUploadPage />
          </RouteGuard>
        ),
      },
      { path: 'documents/:documentId', element: <PlaceholderPage title="Document Detail" /> },

      // Teams — Phase 1 Active
      { path: 'teams', element: <PlaceholderPage title="Teams" /> },
      { path: 'teams/:teamId', element: <PlaceholderPage title="Team Detail" /> },

      // Search — Phase 2 Teased
      { path: 'search', element: <TeasedPage feature="semanticSearch" /> },

      // Chat — Phase 2 Teased
      { path: 'chat', element: <TeasedPage feature="chatAssistant" /> },

      // Distribution — Phase 3 Teased
      { path: 'distribute', element: <TeasedPage feature="distribution" /> },

      // Messaging — Phase 3 Teased
      { path: 'messages', element: <TeasedPage feature="messaging" /> },

      // Admin — Phase 1 Active for superUsers
      {
        path: 'admin',
        element: (
          <RouteGuard requiredRoles={['superUser']}>
            <PlaceholderPage title="Admin Console" />
          </RouteGuard>
        ),
      },
      {
        path: 'admin/users',
        element: (
          <RouteGuard requiredRoles={['superUser']}>
            <PlaceholderPage title="User Management" />
          </RouteGuard>
        ),
      },
      {
        path: 'admin/audit',
        element: (
          <RouteGuard requiredRoles={['superUser']}>
            <PlaceholderPage title="Audit Log" />
          </RouteGuard>
        ),
      },

      // Catch-all
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
