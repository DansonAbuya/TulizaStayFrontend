'use client';

import { useEffect } from 'react';
import { usePWA } from '@/hooks/use-pwa';

export function PWAProvider({ children }: { children: React.ReactNode }) {
  const { isOnline, requestNotificationPermission } = usePWA();

  useEffect(() => {
    // Request notification permission on first load
    if (typeof window !== 'undefined') {
      requestNotificationPermission();
    }
  }, [requestNotificationPermission]);

  return (
    <>
      {children}
      {!isOnline && (
        <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-sm bg-destructive text-destructive-foreground px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50">
          <div className="w-2 h-2 rounded-full bg-destructive-foreground animate-pulse" />
          <span className="text-sm font-medium">You are offline</span>
        </div>
      )}
    </>
  );
}
