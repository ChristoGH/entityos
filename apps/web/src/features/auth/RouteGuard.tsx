/**
 * Route guard — protects routes by auth state and role.
 */

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import type { Role } from '@/types';

interface RouteGuardProps {
  children: React.ReactNode;
  requiredRoles?: Role[];
  fallback?: string;
}

export function RouteGuard({
  children,
  requiredRoles,
  fallback = '/auth/login',
}: RouteGuardProps) {
  const { user, loading, hasAnyRole } = useAuth();

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to={fallback} replace />;
  }

  if (requiredRoles && !hasAnyRole(requiredRoles)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
