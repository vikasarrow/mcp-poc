"use client";

import { useEffect } from 'react';
import { useDemoMode } from '@/hooks/use-demo-mode';

interface DemoModeProviderProps {
  children: React.ReactNode;
}

export function DemoModeProvider({ children }: DemoModeProviderProps) {
  const isDemoMode = useDemoMode();

  useEffect(() => {
    if (typeof document !== 'undefined') {
      if (isDemoMode) {
        document.body.setAttribute('data-demo-mode', 'true');
        
        // Force hide Next.js dev tools
        const hideNextJsDevTools = () => {
          const selectors = [
            '[data-nextjs-toast="true"]',
            '[data-nextjs-dev-tools-button="true"]',
            '.nextjs-toast',
            '[data-next-badge-root="true"]',
            '[data-nextjs-toast-wrapper="true"]'
          ];
          
          selectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => {
              if (el instanceof HTMLElement) {
                el.style.display = 'none';
                el.style.visibility = 'hidden';
                el.style.opacity = '0';
                el.style.pointerEvents = 'none';
              }
            });
          });
        };

        // Hide immediately
        hideNextJsDevTools();
        
        // Set up observer to hide any dynamically added dev tools
        const observer = new MutationObserver(() => {
          hideNextJsDevTools();
        });
        
        observer.observe(document.body, {
          childList: true,
          subtree: true
        });

        // Cleanup observer
        return () => {
          observer.disconnect();
        };
      } else {
        document.body.removeAttribute('data-demo-mode');
      }
    }

    // Cleanup on unmount
    return () => {
      if (typeof document !== 'undefined') {
        document.body.removeAttribute('data-demo-mode');
      }
    };
  }, [isDemoMode]);

  return <>{children}</>;
} 