"use client";

import { ReactNode } from 'react';
import { useDemoConfig } from '@/hooks/use-demo-mode';

interface DemoWrapperProps {
  children: ReactNode;
  hideInDemo?: boolean;
  showOnlyInDemo?: boolean;
  className?: string;
}

/**
 * Wrapper component that conditionally renders content based on demo mode
 */
export function DemoWrapper({ 
  children, 
  hideInDemo = false, 
  showOnlyInDemo = false,
  className 
}: DemoWrapperProps) {
  const { isDemoMode } = useDemoConfig();

  // If hideInDemo is true and we're in demo mode, don't render
  if (hideInDemo && isDemoMode) {
    return null;
  }

  // If showOnlyInDemo is true and we're NOT in demo mode, don't render
  if (showOnlyInDemo && !isDemoMode) {
    return null;
  }

  return (
    <div className={className}>
      {children}
    </div>
  );
}

/**
 * Component that only renders in demo mode
 */
export function DemoOnly({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <DemoWrapper showOnlyInDemo className={className}>
      {children}
    </DemoWrapper>
  );
}

/**
 * Component that hides content in demo mode
 */
export function HideInDemo({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <DemoWrapper hideInDemo className={className}>
      {children}
    </DemoWrapper>
  );
} 