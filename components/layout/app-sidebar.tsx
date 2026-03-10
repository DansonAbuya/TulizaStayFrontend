'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Building2,
  Calendar,
  Users,
  DollarSign,
  ListChecks,
  BarChart3,
  Settings,
  History,
  FileText,
  Wrench,
  TrendingUp,
  UserCog,
  UserPlus,
  ShieldCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth, UserRole } from '@/app/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { hasPermission } from '@/app/lib/rbac';

interface MenuItemConfig {
  label: string;
  href: string;
  icon: any;
  permission: string;
  allowedRoles: UserRole[];
}

interface MenuSection {
  label: string;
  items: MenuItemConfig[];
}

const menuSections: MenuSection[] = [
  {
    label: 'Core',
    items: [
      {
        label: 'Dashboard',
        href: '/dashboard',
        icon: LayoutDashboard,
        permission: 'dashboard',
        allowedRoles: ['admin', 'owner', 'receptionist', 'housekeeping', 'maintenance', 'finance', 'security'],
      },
      {
        label: 'Properties',
        href: '/dashboard/properties',
        icon: Building2,
        permission: 'manage_properties',
        allowedRoles: ['admin', 'owner', 'receptionist'],
      },
    ],
  },
  {
    label: 'Bookings & Guests',
    items: [
      {
        label: 'Calendar',
        href: '/dashboard/calendar',
        icon: Calendar,
        permission: 'calendar',
        allowedRoles: ['admin', 'owner', 'receptionist'],
      },
      {
        label: 'Reservations',
        href: '/dashboard/reservations',
        icon: Calendar,
        permission: 'reservations',
        allowedRoles: ['admin', 'owner', 'receptionist', 'security'],
      },
      {
        label: 'Guests',
        href: '/dashboard/guests',
        icon: Users,
        permission: 'manage_guests',
        allowedRoles: ['admin', 'owner', 'receptionist', 'security', 'housekeeping'],
      },
      {
        label: 'Guest Journey',
        href: '/dashboard/guest-journey',
        icon: History,
        permission: 'manage_guests',
        allowedRoles: ['admin', 'owner', 'receptionist', 'housekeeping', 'security'],
      },
    ],
  },
  {
    label: 'Financials',
    items: [
      {
        label: 'Pricing',
        href: '/dashboard/pricing',
        icon: TrendingUp,
        permission: 'manage_pricing',
        allowedRoles: ['admin', 'owner'],
      },
      {
        label: 'Payments',
        href: '/dashboard/payments',
        icon: DollarSign,
        permission: 'manage_payments',
        allowedRoles: ['admin', 'owner', 'finance'],
      },
      {
        label: 'Invoices',
        href: '/dashboard/invoices',
        icon: FileText,
        permission: 'manage_payments',
        allowedRoles: ['admin', 'owner', 'finance'],
      },
    ],
  },
  {
    label: 'Operations',
    items: [
      {
        label: 'Maintenance',
        href: '/dashboard/maintenance',
        icon: Wrench,
        permission: 'manage_maintenance',
        allowedRoles: ['admin', 'owner', 'maintenance'],
      },
      {
        label: 'Tasks',
        href: '/dashboard/tasks',
        icon: ListChecks,
        permission: 'tasks',
        allowedRoles: ['admin', 'owner', 'receptionist', 'housekeeping', 'maintenance', 'security'],
      },
    ],
  },
  {
    label: 'Analytics',
    items: [
      {
        label: 'Reports',
        href: '/dashboard/reports',
        icon: BarChart3,
        permission: 'view_analytics',
        allowedRoles: ['admin', 'owner'],
      },
    ],
  },
  {
    label: 'Configuration',
    items: [
      {
        label: 'Roles',
        href: '/dashboard/roles',
        icon: ShieldCheck,
        permission: 'manage_roles',
        allowedRoles: ['admin'],
      },
      {
        label: 'Team',
        href: '/dashboard/team',
        icon: UserPlus,
        permission: 'manage_staff',
        allowedRoles: ['admin', 'owner'],
      },
      {
        label: 'Staff Management',
        href: '/dashboard/staff-management',
        icon: UserCog,
        permission: 'manage_staff',
        allowedRoles: ['admin', 'owner'],
      },
      {
        label: 'Settings',
        href: '/dashboard/settings',
        icon: Settings,
        permission: 'settings',
        allowedRoles: ['admin', 'owner', 'receptionist', 'housekeeping', 'maintenance', 'finance', 'security'],
      },
    ],
  },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { user } = useAuth();

  // Filter menu sections and items based on user role
  const visibleSections = menuSections
    .map((section) => ({
      ...section,
      items: section.items.filter(
        (item) => user && item.allowedRoles.includes(user.role)
      ),
    }))
    .filter((section) => section.items.length > 0);

  return (
    <div className="flex flex-col h-full bg-sidebar border-r border-sidebar-border">
      {/* Logo */}
      <div className="p-4 md:p-6 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-2 md:gap-3 hover:opacity-80 transition-opacity">
          <div className="relative w-9 md:w-10 h-9 md:h-10 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden bg-sidebar-primary">
            <Image src="/logo.png" alt="TulizaStay" fill className="object-contain p-0.5" sizes="40px" />
          </div>
          <div className="hidden md:block min-w-0">
            <div className="text-sidebar-foreground font-bold text-base">TulizaStay</div>
            <div className="text-sidebar-accent-foreground text-xs">Property Mgmt</div>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 md:py-4 px-2 md:px-3">
        {visibleSections.map((section) => (
          <div key={section.label} className="mb-4 md:mb-6">
            {/* Section Label */}
            <div className="hidden md:block px-3 py-2 mb-2">
              <p className="text-xs font-semibold text-sidebar-accent-foreground uppercase tracking-wider">
                {section.label}
              </p>
            </div>

            {/* Section Items */}
            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href} className="block">
                    <Button
                      variant="ghost"
                      size="sm"
                      className={cn(
                        'w-full justify-start gap-2 md:gap-3 h-9 md:h-10 transition-colors',
                        isActive
                          ? 'bg-sidebar-primary/20 text-sidebar-primary font-medium'
                          : 'text-sidebar-foreground hover:bg-sidebar-accent/10'
                      )}
                    >
                      <Icon className="w-4 md:w-5 h-4 md:h-5 flex-shrink-0" />
                      <span className="hidden md:inline truncate text-sm">{item.label}</span>
                    </Button>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>


    </div>
  );
}
