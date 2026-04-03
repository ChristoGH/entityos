/**
 * Application router.
 * Routes are guarded by auth state and roles.
 * Teased features route to the FeatureGate tease preview automatically.
 */

import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { RouteGuard } from '@/features/auth/RouteGuard';
import { FeatureGate } from '@/components/tease/FeatureGate';
import { LoginPage } from '@/features/auth/LoginPage';
import { DashboardPage } from '@/features/dashboard/DashboardPage';
import { DocumentLibraryPage } from '@/features/documents/DocumentLibraryPage';
import { DocumentUploadPage } from '@/features/documents/DocumentUploadPage';

// Placeholder pages for teased / future features
function TeamsPage() {
  return <FeatureGate feature="teams"><PlaceholderPage title="Teams" /></FeatureGate>;
}
function SearchPage() {
  return <FeatureGate feature="semanticSearch"><div /></FeatureGate>;
}
function ChatPage() {
  return <FeatureGate feature="chatAssistant"><div /></FeatureGate>;
}
function DistributePage() {
  return <FeatureGate feature="distribution"><div /></FeatureGate>;
}
function MessagesPage() {
  return <FeatureGate feature="messaging"><div /></FeatureGate>;
}
function AdminPage() {
  return <PlaceholderPage title="Admin Console" subtitle="User management, roles, teams, and audit logs" />;
}

function PlaceholderPage({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0 0 0.5rem', color: '#1a202c' }}>{title}</h2>
      {subtitle && <p style={{ color: '#718096', margin: 0 }}>{subtitle}</p>}
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: '/auth/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: (
      <RouteGuard>
        <AppShell />
      </RouteGuard>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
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
      { path: 'teams', element: <TeamsPage /> },
      { path: 'search', element: <SearchPage /> },
      { path: 'chat', element: <ChatPage /> },
      { path: 'distribute', element: <DistributePage /> },
      { path: 'messages', element: <MessagesPage /> },
      {
        path: 'admin',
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
