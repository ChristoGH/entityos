/**
 * Login page — Firebase authentication.
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import brandingConfig from '@config/branding.json';

export function LoginPage() {
  const { signIn, user } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (user) navigate('/');
  }, [user, navigate]);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: `linear-gradient(135deg, ${brandingConfig.primaryColor} 0%, #2d3748 100%)`,
    }}>
      <div style={{
        background: '#fff',
        borderRadius: '16px',
        padding: '3rem',
        maxWidth: '400px',
        width: '100%',
        textAlign: 'center',
        boxShadow: '0 25px 50px rgba(0,0,0,0.15)',
      }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🏢</div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0 0 0.5rem', color: '#1a202c' }}>
          {brandingConfig.productName}
        </h1>
        <p style={{ color: '#718096', margin: '0 0 2rem', fontSize: '0.9375rem' }}>
          {brandingConfig.primaryTagline}
        </p>

        <button
          onClick={signIn}
          style={{
            width: '100%',
            padding: '0.75rem',
            background: brandingConfig.primaryColor,
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: 600,
            cursor: 'pointer',
            marginBottom: '0.75rem',
          }}
        >
          Sign in with Google
        </button>

        <button
          onClick={signIn}
          style={{
            width: '100%',
            padding: '0.75rem',
            background: '#fff',
            color: '#4a5568',
            border: '1px solid #e2e8f0',
            borderRadius: '8px',
            fontSize: '1rem',
            cursor: 'pointer',
          }}
        >
          Sign in with Email
        </button>

        <p style={{ color: '#a0aec0', fontSize: '0.75rem', marginTop: '1.5rem' }}>
          By signing in you agree to the{' '}
          <a href={brandingConfig.termsUrl} style={{ color: brandingConfig.accentColor }}>Terms</a>
          {' '}and{' '}
          <a href={brandingConfig.privacyPolicyUrl} style={{ color: brandingConfig.accentColor }}>Privacy Policy</a>
        </p>
      </div>
    </div>
  );
}
