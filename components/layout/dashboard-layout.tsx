'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppSidebar } from './app-sidebar';
import { UserProfileDropdown } from './user-profile-dropdown';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AuthGuard } from '@/components/auth-guard';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <AuthGuard>
      <div className="flex h-screen overflow-hidden bg-background">
        {/* Sidebar - Desktop */}
        <div className="hidden md:flex md:w-64 md:flex-col">
          <AppSidebar />
        </div>

        {/* Sidebar - Mobile */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-40 md:hidden">
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setSidebarOpen(false)}
            />
            <div className="absolute inset-y-0 left-0 w-64 bg-sidebar">
              <AppSidebar />
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4"
                onClick={() => setSidebarOpen(false)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top Navigation - fixed at top while page content scrolls */}
          <header className="sticky top-0 z-40 bg-card border-b border-border h-14 md:h-16 flex items-center justify-between px-3 md:px-6 gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
            <div className="text-xs md:text-sm text-muted-foreground hidden sm:block">
              Welcome to TulizaStay
            </div>
            <div className="flex-1" />
            <UserProfileDropdown />
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-auto">
            <div className="h-full">
              {children}
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
