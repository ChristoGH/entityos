/**
 * Platform detection hook.
 * Detects whether the app is running in web, Tauri (desktop), or Capacitor (mobile).
 * Use this to conditionally render native features or adjust layout.
 */

import { useState, useEffect } from 'react';

interface PlatformInfo {
  isWeb: boolean;
  isDesktop: boolean;     // Tauri
  isMobile: boolean;      // Capacitor
  isNative: boolean;      // Tauri or Capacitor
  isMobileViewport: boolean; // Small screen regardless of platform
  platform: 'web' | 'desktop' | 'mobile';
}

export function usePlatform(): PlatformInfo {
  const [isMobileViewport, setIsMobileViewport] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobileViewport(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isCapacitor = !!(window as any).Capacitor;
  const isTauri = !!(window as any).__TAURI__;
  const isDesktop = isTauri;
  const isMobile = isCapacitor;
  const isNative = isDesktop || isMobile;
  const isWeb = !isNative;

  const platform: 'web' | 'desktop' | 'mobile' = isDesktop
    ? 'desktop'
    : isMobile
      ? 'mobile'
      : 'web';

  return {
    isWeb,
    isDesktop,
    isMobile,
    isNative,
    isMobileViewport,
    platform,
  };
}
