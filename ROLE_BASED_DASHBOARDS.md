# Role-Based Dashboard System

## Overview

TulizaStay now features a dedicated dashboard for each user role. Users are automatically directed to their role-specific dashboard upon login, with role-based access control (RBAC) and redirection logic to prevent unauthorized access.

## Dashboard Routes

| Role | Dashboard Route | File Location |
|------|---|---|
| **Admin** | `/dashboard/admin` | `app/dashboard/admin/page.tsx` |
| **Owner** | `/dashboard/owner` | `app/dashboard/owner/page.tsx` |
| **Staff** | `/dashboard/staff` | `app/dashboard/staff/page.tsx` |

## Authentication Flow

### 1. Root Page (`/`)
- Checks if user is authenticated
- If authenticated: Redirects to role-specific dashboard
- If not authenticated: Redirects to `/login`

```
/ → Check Auth → Authenticated?
    ├─ Yes → getDashboardRoute(user.role)
    │        ├─ admin → /dashboard/admin
    │        ├─ owner → /dashboard/owner
    │        └─ staff → /dashboard/staff
    └─ No → /login
```

### 2. Login Page (`/login`)
- User selects role or logs in with credentials
- Upon successful authentication: Redirects to role-specific dashboard
- Quick role selection buttons for testing

```
Login → Authenticate → Role?
        ├─ admin → /dashboard/admin
        ├─ owner → /dashboard/owner
        └─ staff → /dashboard/staff
```

### 3. Default Dashboard (`/dashboard`)
- Acts as a redirect hub for backward compatibility
- Automatically redirects authenticated users to role-specific dashboard
- Prevents direct access

```
/dashboard → Check user.role → Redirect to role dashboard
```

### 4. Role-Specific Dashboards
- Each dashboard validates the user's role
- If role doesn't match: Redirects to correct dashboard
- Displays role-specific content and features

## Admin Dashboard (`/dashboard/admin`)

**Purpose**: System administration and platform-wide management

**Features**:
- Platform metrics and KPIs
- User management controls
- System status monitoring
- Revenue and growth analytics
- Admin control panel
- System settings access

**Permissions**:
- View all users
- View all properties
- View system analytics
- Access admin controls
- System configuration

**Unique Sidebar Items**:
- Dashboard
- Calendar
- Reservations
- Guests
- Reports
- Settings

### Admin Metrics
- Total Users: 2,847
- Active Properties: 456
- System Alerts: 12
- Platform Revenue: $156,240

### System Status Monitoring
- Database Status
- API Response Time
- Email Service
- Payment Gateway

---

## Owner Dashboard (`/dashboard/owner`)

**Purpose**: Personal property management and revenue tracking

**Features**:
- Property portfolio overview
- Reservation management
- Revenue and occupancy charts
- Guest information
- Property-specific analytics
- Quick action buttons (New Reservation, Add Property)

**Permissions**:
- Manage own properties
- Create and manage reservations
- View property-specific analytics
- Access payments
- View reports

**Unique Sidebar Items**:
- Dashboard
- Properties
- Calendar
- Reservations
- Guests
- Payments
- Tasks
- Reports
- Settings

### Owner Metrics
- Total Properties: 12
- Active Reservations: 28
- Monthly Revenue: $24,500
- Occupancy Rate: 78%

### Key Features
- Revenue & Occupancy Chart (Bar chart)
- Property Revenue Distribution (Pie chart)
- Upcoming Reservations Table
- Quick actions for property management

---

## Staff Dashboard (`/dashboard/staff`)

**Purpose**: Daily operations and task management

**Features**:
- Today's check-in schedule
- Assigned tasks and work queue
- Guest information
- Issue reporting
- Management messages and updates
- Priority-based task sorting

**Permissions**:
- View assigned tasks
- Check in guests
- Report issues
- View daily schedule
- View management updates

**Unique Sidebar Items**:
- Dashboard
- Calendar
- Reservations
- Guests
- Tasks
- Settings

### Staff Metrics
- Today Check-ins: 5
- Active Guests: 23
- Pending Tasks: 8
- Urgent Issues: 2

### Key Features
- Today's Check-ins List (5 arriving guests)
- Assigned Tasks Queue (8 pending tasks)
- Task Priority Indicators (High, Medium, Low)
- Management Updates Section
- Issue Reporting Button

---

## URL Structure & Redirects

### Valid URL Paths
```
Authenticated User
├─ / → Role-specific dashboard
├─ /login → Redirects to dashboard if already authenticated
├─ /dashboard → Redirects to role-specific dashboard
├─ /dashboard/admin → Only for admin users
├─ /dashboard/owner → Only for owner users
└─ /dashboard/staff → Only for staff users

Unauthenticated User
├─ / → /login
├─ /login → Login form
├─ /dashboard → /login
└─ /dashboard/* → /login
```

### Redirect Matrix

| Current Page | User Role | Redirects To |
|---|---|---|
| `/` | Admin | `/dashboard/admin` |
| `/` | Owner | `/dashboard/owner` |
| `/` | Staff | `/dashboard/staff` |
| `/` | None | `/login` |
| `/login` | Any | Role-specific dashboard |
| `/dashboard` | Admin | `/dashboard/admin` |
| `/dashboard` | Owner | `/dashboard/owner` |
| `/dashboard` | Staff | `/dashboard/staff` |
| `/dashboard/admin` | Admin | Stays on page |
| `/dashboard/admin` | Owner/Staff | `/dashboard/{role}` |
| `/dashboard/owner` | Owner | Stays on page |
| `/dashboard/owner` | Admin/Staff | `/dashboard/{role}` |
| `/dashboard/staff` | Staff | Stays on page |
| `/dashboard/staff` | Admin/Owner | `/dashboard/{role}` |

---

## Implementation Details

### Auth Context Helper
```typescript
const getDashboardRoute = (role: UserRole): string => {
  switch (role) {
    case 'admin':
      return '/dashboard/admin';
    case 'owner':
      return '/dashboard/owner';
    case 'staff':
      return '/dashboard/staff';
    default:
      return '/login';
  }
};
```

### Role Validation in Dashboards
Each dashboard includes a `useEffect` hook that validates the user's role:

```typescript
useEffect(() => {
  if (user && user.role !== expectedRole) {
    router.push(`/dashboard/${user.role}`);
  }
}, [user, router]);
```

### Sidebar Role Filtering
The sidebar automatically filters menu items based on the user's role:

```typescript
const visibleMenuItems = menuItems.filter(
  (item) => user && item.allowedRoles.includes(user.role)
);
```

---

## Testing the System

### Test Scenario 1: Admin User
1. Go to `/login`
2. Click "Admin" button
3. Verify redirect to `/dashboard/admin`
4. Verify admin-specific content displays
5. Try accessing `/dashboard/owner` → Should redirect to `/dashboard/admin`

### Test Scenario 2: Owner User
1. Go to `/login`
2. Click "Owner" button
3. Verify redirect to `/dashboard/owner`
4. Verify owner-specific content displays
5. Try accessing `/dashboard/staff` → Should redirect to `/dashboard/owner`

### Test Scenario 3: Staff User
1. Go to `/login`
2. Click "Staff" button
3. Verify redirect to `/dashboard/staff`
4. Verify staff-specific content displays
5. Try accessing `/dashboard/admin` → Should redirect to `/dashboard/staff`

### Test Scenario 4: Unauthenticated User
1. Go to `/`
2. Verify redirect to `/login`
3. Go to `/dashboard`
4. Verify redirect to `/login`

### Test Scenario 5: Role Switching (Development)
1. Login as Admin
2. Use sidebar "Dev: Switch Role" button
3. Switch to Owner
4. Verify automatic redirect to `/dashboard/owner`
5. Sidebar should update to show Owner menu items

---

## Development Mode Features

### Role Switcher in Sidebar
When logged in, the sidebar includes a "Dev: Switch Role" section (visible in development) that allows quick role switching without logout:

- **Admin Button** - Switch to admin role
- **Owner Button** - Switch to owner role
- **Staff Button** - Switch to staff role

This helps developers test role-based features quickly.

---

## File Structure

```
app/
├── page.tsx                      # Root page (redirects)
├── login/
│   └── page.tsx                  # Login page (role selection)
└── dashboard/
    ├── page.tsx                  # Dashboard redirect hub
    ├── admin/
    │   └── page.tsx              # Admin dashboard
    ├── owner/
    │   └── page.tsx              # Owner dashboard
    └── staff/
        └── page.tsx              # Staff dashboard
```

---

## Security Considerations

1. **Role Validation**: Each dashboard validates the user's role before rendering
2. **Automatic Redirection**: Invalid role access attempts are automatically redirected
3. **Session Management**: Authentication state is maintained in Auth Context
4. **Sidebar Filtering**: Menu items are filtered based on user permissions
5. **Modal Access Control**: Action buttons are conditionally rendered based on permissions

---

## Future Enhancements

1. **Persistent Role Selection**: Save user's role preference
2. **Multi-Property Access**: Allow owners to manage multiple properties
3. **Team Management**: Enable owners to manage staff members
4. **Advanced Analytics**: Add more detailed charts and reports per role
5. **Mobile Optimization**: Further optimize dashboards for mobile devices
6. **Dark Mode**: Add dark mode support for all dashboards

---

## Troubleshooting

### Issue: User redirected to wrong dashboard
**Solution**: Clear browser cache and cookies, then log in again

### Issue: Sidebar items missing
**Solution**: Check user role in Auth Context and verify RBAC configuration

### Issue: Modal not opening
**Solution**: Verify user has appropriate permissions for the action

### Issue: Infinite redirect loop
**Solution**: Clear auth session and verify role configuration matches dashboard expectations

---

## Summary

The role-based dashboard system provides:
✅ Dedicated dashboards for each user role
✅ Automatic role-based redirects
✅ Role validation and access control
✅ Sidebar filtering based on permissions
✅ Development mode role switching
✅ Seamless user experience
✅ Security and role protection
