import React from 'react';
import { AuthProvider } from '@/features/auth/AuthContext';
import { AppRouter } from '@/routes';

export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}
