/**
 * FeatureGate — conditionally renders active features or shows a tease preview.
 * Reads from features.json config to determine feature state.
 */

import React from 'react';
import type { FeatureConfig, FeatureStatus } from '@/types';

// Import features config — in production this comes from an API or build-time injection
import featuresConfig from '@config/features.json';

interface FeatureGateProps {
  feature: string;
  children: React.ReactNode;
}

export function FeatureGate({ feature, children }: FeatureGateProps) {
  const config = (featuresConfig as Record<string, FeatureConfig>)[feature];

  if (!config) return null;

  if (config.status === 'active') {
    return <>{children}</>;
  }

  if (config.status === 'teased') {
    return <TeasePreview config={config} />;
  }

  // coming_soon — don't render in main content area
  return null;
}

interface TeasePreviewProps {
  config: FeatureConfig;
}

export function TeasePreview({ config }: TeasePreviewProps) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      padding: '3rem',
      textAlign: 'center',
    }}>
      <div style={{
        background: 'linear-gradient(135deg, #f0f4f8 0%, #e2e8f0 100%)',
        borderRadius: '16px',
        padding: '3rem',
        maxWidth: '480px',
        width: '100%',
      }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '16px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem',
          fontSize: '1.5rem',
        }}>
          ✨
        </div>

        <h2 style={{
          fontSize: '1.5rem',
          fontWeight: 700,
          margin: '0 0 0.75rem',
          color: '#1a202c',
        }}>
          {config.label}
        </h2>

        <p style={{
          fontSize: '1rem',
          color: '#4a5568',
          lineHeight: 1.6,
          margin: '0 0 1.5rem',
        }}>
          {config.description}
        </p>

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.5rem 1rem',
          borderRadius: '999px',
          background: '#edf2f7',
          color: '#718096',
          fontSize: '0.875rem',
          fontWeight: 500,
        }}>
          🚀 Coming in Phase {config.expectedPhase || 'Next'}
        </div>
      </div>
    </div>
  );
}

/**
 * Hook to check feature status.
 */
export function useFeature(feature: string): FeatureStatus | null {
  const config = (featuresConfig as Record<string, FeatureConfig>)[feature];
  return config?.status ?? null;
}

/**
 * Get all features grouped by status (for roadmap display).
 */
export function getFeaturesByStatus(): Record<FeatureStatus, Array<FeatureConfig & { key: string }>> {
  const features = featuresConfig as Record<string, FeatureConfig>;
  const grouped: Record<FeatureStatus, Array<FeatureConfig & { key: string }>> = {
    active: [],
    teased: [],
    coming_soon: [],
  };

  Object.entries(features).forEach(([key, config]) => {
    grouped[config.status].push({ ...config, key });
  });

  return grouped;
}
