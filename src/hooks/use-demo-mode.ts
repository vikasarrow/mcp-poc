"use client";

import { useMemo, useEffect, useState } from 'react';

/**
 * Hook to determine if the application is running in demo mode
 * @returns boolean indicating if demo mode is enabled
 */
export function useDemoMode(): boolean {
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  return useMemo(() => {
    // Check environment variable (available on both server and client)
    const envDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';
    
    // Only check URL parameter on client side after hydration
    if (isClient && typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const urlDemoMode = urlParams.get('demo') === 'true';
      return envDemoMode || urlDemoMode;
    }
    
    // Return only environment variable for server-side rendering
    return envDemoMode;
  }, [isClient]);
}

/**
 * Hook to get demo mode configuration
 * @returns object with demo mode settings
 */
export function useDemoConfig() {
  const isDemoMode = useDemoMode();
  
  return useMemo(() => ({
    isDemoMode,
    showClientContext: !isDemoMode,
    showLogo: !isDemoMode,
    showTools: !isDemoMode,
    showSettings: !isDemoMode,
    showTryAsking: !isDemoMode,
    enableNewChatToggle: isDemoMode,
    useWhiteBackground: isDemoMode,
    useDemoLogo: isDemoMode,
    useDemoFonts: isDemoMode,
  }), [isDemoMode]);
} 