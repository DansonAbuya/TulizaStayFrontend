import { UserRole } from '@/app/contexts/auth-context';

/** Human-readable definition for each right/permission (for admin UI) */
export interface PermissionDefinition {
  id: string;
  label: string;
  description?: string;
}

/** All assignable rights with labels and descriptions */
export const PERMISSION_DEFINITIONS: PermissionDefinition[] = [
  { id: 'dashboard', label: 'View dashboard', description: 'Access main dashboard and overview' },
  { id: 'properties', label: 'Properties', description: 'View and manage properties' },
  { id: 'manage_properties', label: 'Manage properties', description: 'Create, edit, delete properties' },
  { id: 'calendar', label: 'Calendar', description: 'View and use booking calendar' },
  { id: 'reservations', label: 'Reservations', description: 'View and manage reservations' },
  { id: 'guests', label: 'Guests', description: 'View guest list and details' },
  { id: 'manage_guests', label: 'Manage guests', description: 'Add, edit guests and guest data' },
  { id: 'guest_journey', label: 'Guest journey', description: 'View and update guest journey' },
  { id: 'check_in_out', label: 'Check-in / Check-out', description: 'Perform check-in and check-out' },
  { id: 'payments', label: 'Payments', description: 'View payments' },
  { id: 'manage_payments', label: 'Manage payments', description: 'Record and manage payments' },
  { id: 'invoices', label: 'Invoices', description: 'View and manage invoices' },
  { id: 'manage_pricing', label: 'Manage pricing', description: 'Set rates and pricing' },
  { id: 'tasks', label: 'Tasks', description: 'View and work on tasks' },
  { id: 'assign_tasks', label: 'Assign tasks', description: 'Create and assign tasks to staff' },
  { id: 'update_tasks', label: 'Update tasks', description: 'Update task status and details' },
  { id: 'maintenance', label: 'Maintenance', description: 'View maintenance requests and work' },
  { id: 'manage_maintenance', label: 'Manage maintenance', description: 'Manage maintenance operations' },
  { id: 'reports', label: 'Reports', description: 'View reports' },
  { id: 'view_analytics', label: 'View analytics', description: 'Access analytics and insights' },
  { id: 'settings', label: 'Settings', description: 'Access settings' },
  { id: 'manage_staff', label: 'Manage staff', description: 'Invite users and manage team' },
  { id: 'manage_roles', label: 'Manage roles', description: 'Create roles and assign rights' },
];

// Define which roles can access which features
export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  admin: [
    'dashboard',
    'properties',
    'calendar',
    'reservations',
    'guests',
    'payments',
    'tasks',
    'maintenance',
    'reports',
    'settings',
    'manage_staff',
    'manage_roles',
    'view_analytics',
    'manage_properties',
    'manage_payments',
    'manage_guests',
    'manage_maintenance',
    'manage_pricing',
    'assign_tasks',
  ],
  owner: [
    'dashboard',
    'properties',
    'calendar',
    'reservations',
    'guests',
    'payments',
    'invoices',
    'tasks',
    'maintenance',
    'reports',
    'settings',
    'view_analytics',
    'manage_properties',
    'manage_payments',
    'manage_guests',
    'manage_maintenance',
    'assign_tasks',
    'manage_pricing',
  ],
  receptionist: [
    'dashboard',
    'calendar',
    'reservations',
    'guests',
    'tasks',
    'guest_journey',
    'manage_guests',
    'check_in_out',
  ],
  housekeeping: [
    'dashboard',
    'tasks',
    'guest_journey',
    'update_tasks',
  ],
  maintenance: [
    'dashboard',
    'tasks',
    'maintenance',
    'update_tasks',
    'manage_maintenance',
  ],
  finance: [
    'dashboard',
    'payments',
    'invoices',
    'reports',
    'view_analytics',
  ],
  security: [
    'dashboard',
    'reservations',
    'guests',
    'tasks',
    'guest_journey',
  ],
};

/** Display labels for roles (for admin UI) */
export const ROLE_LABELS: Record<UserRole, string> = {
  admin: 'Admin',
  owner: 'Owner',
  receptionist: 'Receptionist',
  housekeeping: 'Housekeeping',
  maintenance: 'Maintenance',
  finance: 'Finance',
  security: 'Security',
};

/**
 * Check if a user role has access to a permission
 */
export function hasPermission(role: UserRole, permission: string): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

/** Get which roles have a given permission (for displaying rights per role) */
export function getRolesWithPermission(permission: string): UserRole[] {
  return (Object.keys(ROLE_PERMISSIONS) as UserRole[]).filter((role) =>
    ROLE_PERMISSIONS[role]?.includes(permission)
  );
}

/**
 * Check if a user role is in the allowed list
 */
export function hasRole(userRole: UserRole, allowedRoles: UserRole[]): boolean {
  return allowedRoles.includes(userRole);
}

/**
 * Sidebar menu items configuration
 */
export interface MenuItemConfig {
  label: string;
  href: string;
  icon: any;
  permission: string;
  allowedRoles: UserRole[];
}
