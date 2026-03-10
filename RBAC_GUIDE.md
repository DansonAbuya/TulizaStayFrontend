# Role-Based Access Control (RBAC) Guide

## Overview

TulizaStay uses a comprehensive role-based access control system to restrict access to features and actions based on user roles. The system supports three primary roles:

- **Admin** - Full system access including staff management
- **Owner** - Property management and operations access
- **Staff** - Limited access for day-to-day operations

## Roles & Permissions

### Admin Role
Full system administrator with access to all features:
- Dashboard
- Properties Management
- Calendar & Reservations
- Guest Management
- Payment Processing
- Tasks & Operations
- Reports & Analytics
- Settings & Staff Management

### Owner Role
Property owner with operational control:
- Dashboard
- Properties Management
- Calendar & Reservations
- Guest Management
- Payment Processing
- Tasks & Operations
- Reports & Analytics
- Settings

### Staff Role
Limited access for daily operations:
- Dashboard
- Calendar & Reservations
- Guest Management
- Tasks & Operations
- Settings (profile only)

## Implementation Details

### Auth Context (`app/contexts/auth-context.tsx`)
The AuthContext provides:
- `user: User | null` - Currently logged-in user
- `login()` - Login with email/password
- `loginAsRole()` - Quick demo login for testing
- `switchRole()` - Switch roles during testing
- `logout()` - Logout user

### RBAC Utility (`app/lib/rbac.ts`)
Helper functions for permission checking:
- `hasPermission(role, permission)` - Check if role has permission
- `hasRole(userRole, allowedRoles)` - Check if user role is in allowed list
- `ROLE_PERMISSIONS` - Permission matrix by role

### Sidebar Navigation
The sidebar automatically filters menu items based on user role:

```tsx
const menuItems: MenuItemConfig[] = [
  {
    label: 'Properties',
    href: '/dashboard/properties',
    icon: Building2,
    permission: 'manage_properties',
    allowedRoles: ['admin', 'owner'],
  },
  // ... more items
];

// In component:
const visibleMenuItems = menuItems.filter(
  (item) => user && item.allowedRoles.includes(user.role)
);
```

## Testing Different Roles

### Quick Login Method (Recommended for Testing)
1. Go to login page
2. Click on "Admin", "Owner", or "Staff" buttons under "Quick login as any role"
3. You'll be logged in as that role immediately

### Manual Login
1. Enter any email and password
2. You'll be logged in as the "owner" role by default

### Switch Roles During Session
In the sidebar under "Dev: Switch Role" section, click any role to switch immediately:
- This is visible in the sidebar footer
- Useful for testing different user perspectives
- Changes take effect immediately

## Protected UI Components

### Conditional Rendering
```tsx
import { hasPermission } from '@/app/lib/rbac';

// In component:
{user && hasPermission(user.role, 'manage_properties') && (
  <Button onClick={() => setShowPropertyModal(true)}>
    Add Property
  </Button>
)}
```

### Role-Based Sidebar Items
Menu items automatically disappear based on user role. Staff users won't see:
- Properties Management
- Payments
- Reports

### Modal Permissions
Quick action buttons respect role permissions:
- "Add Property" only visible to Admin/Owner
- "Register Guest" only visible to Admin/Owner/Staff
- All other actions available to all roles

## Adding New Permissions

### Step 1: Update Permission Matrix
Edit `app/lib/rbac.ts`:

```tsx
export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  admin: ['...', 'new_permission'],
  owner: ['...', 'new_permission'],
  staff: [], // or include if needed
};
```

### Step 2: Use in Components
```tsx
import { hasPermission } from '@/app/lib/rbac';

if (user && hasPermission(user.role, 'new_permission')) {
  // Show/enable feature
}
```

### Step 3: Add to Sidebar Menu
```tsx
const menuItems: MenuItemConfig[] = [
  {
    label: 'New Feature',
    href: '/dashboard/new-feature',
    icon: SomeIcon,
    permission: 'new_permission',
    allowedRoles: ['admin', 'owner'],
  },
];
```

## User Profile Display

In the sidebar, users see:
- Profile name
- Email address
- Current role (in uppercase)

Example:
```
John Doe
john@tuliza.com
OWNER
```

## Mock User Data

Pre-configured demo accounts:

### Admin Account
- Email: `admin@tuliza.com`
- Password: any
- Full system access

### Owner Account
- Email: `owner@tuliza.com`
- Password: any
- Property management access

### Staff Account
- Email: `staff@tuliza.com`
- Password: any
- Limited operational access

## API Integration Notes

When connecting to the Spring Boot backend:

1. **Login Endpoint**: Should return user object with role
2. **Token Storage**: Store JWT in HttpOnly cookie (not localStorage)
3. **Role Validation**: Backend should validate user role on protected endpoints
4. **Permission Checks**: Frontend checks are for UX; always validate on backend

Example API response:
```json
{
  "user": {
    "id": "user-123",
    "email": "owner@example.com",
    "name": "John Doe",
    "role": "owner",
    "avatar": "https://..."
  },
  "token": "jwt-token-here"
}
```

## Best Practices

1. **Always validate on backend** - Frontend RBAC is for UX only
2. **Use consistent permission naming** - Use snake_case for permissions
3. **Test all roles** - Use role switcher to test different perspectives
4. **Update docs** - Keep this guide updated when adding new roles/permissions
5. **Principle of least privilege** - Grant minimum required permissions

## Common Tasks

### Hide Feature from Staff
```tsx
{user?.role !== 'staff' && (
  <Button>Admin/Owner only feature</Button>
)}
```

### Show Different UI Based on Role
```tsx
{user?.role === 'admin' && <AdminOnlyPanel />}
{user?.role === 'owner' && <OwnerPanel />}
{user?.role === 'staff' && <StaffPanel />}
```

### Disable Action for Certain Roles
```tsx
<Button disabled={user?.role === 'staff'}>
  This action requires Admin/Owner role
</Button>
```

## Troubleshooting

### User not seeing menu items
- Check `menuItems` configuration in `app-sidebar.tsx`
- Verify role is correctly assigned in auth context
- Check `allowedRoles` array for the menu item

### Permission not working
- Verify permission name matches exactly in `ROLE_PERMISSIONS`
- Check role includes that permission
- Ensure component uses `hasPermission()` helper

### Role switcher not visible
- Only visible in development (check sidebar code)
- Available in sidebar footer under "Dev: Switch Role"
- Requires re-reading sidebar after logout/login
