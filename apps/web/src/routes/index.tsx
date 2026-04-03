/**
 * Application routes.
 * Role-guarded and feature-aware.
 */

import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { RouteGuard } from '@/features/auth/RouteGuard';
import { LoginPage } from '@/features/auth/LoginPage';
import { DashboardPage } from '@/features/dashboard/DashboardPage';
import { DocumentLibraryPage } from '@/features/documents/DocumentLibraryPage';
import { DocumentUploadPage } from '@/features/documents/DocumentUploadPage';
import {
  SearchPage,
  ChatPage,
  DistributionPage,
  MessagesPage,
  TeamsPage,
  AdminPage,
} from '@/features/PlaceholderPages';

const router = createBrowserRouter([
  // Public
  { path: '/auth/login', element: <LoginPage /> },

  // Protected — inside AppShell
  {
    element: (
      <RouteGuard>
        <AppShell />
      </RouteGuard>
    ),
    children: [
      // Phase 1 — Active
      { path: '/', element: <DashboardPage /> },
      { path: '/documents', element: <DocumentLibraryPage /> },
      {
        path: '/documents/upload',
        element: (
          <RouteGuard requiredRoles={['manager', 'maintainer', 'superUser']}>
            <DocumentUploadPage />
          </RouteGuard>
        ),
      },
      { path: '/teams', element: <TeamsPage /> },

      // Phase 2 — Teased (FeatureGate handles the preview)
      { path: '/search', element: <SearchPage /> },
      { path: '/chat', element: <ChatPage /> },

      // Phase 3 — Teased
      { path: '/distribute', element: <DistributionPage /> },
      { path: '/messages', element: <MessagesPage /> },

      // Admin — Phase 1
      {
        path: '/admin',
        element: (
          <RouteGuard requiredRoles={['superUser']}>
            <AdminPage />
          </RouteGuard>
        ),
      },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
