# Visual Reference Guide - Component Locations & Interactions

## Page Layout Maps

### Login Page
```
┌─────────────────────────────────────────────────┐
│                                                   │
│  ╔═════════════════════════════════════════╗   │
│  ║        TulizaStay Logo & Title          ║   │
│  ║                                          ║   │
│  ║  Email: [________________]              ║   │
│  ║  Password: [________________]           ║   │
│  ║                                          ║   │
│  ║  [Sign In Button]                       ║   │
│  ╠═════════════════════════════════════════╣   │
│  ║  Demo: Quick login as any role          ║   │
│  ║  [Admin]  [Owner]  [Staff]              ║   │
│  ║                                          ║   │
│  ║  Or use email/password above            ║   │
│  ╚═════════════════════════════════════════╝   │
│                                                   │
└─────────────────────────────────────────────────┘
```

### Dashboard Layout
```
┌──────────────────────────────────────────────────────────────┐
│  [TS] TulizaStay     │  Welcome back, {name}!               │
│  Property Mgmt       │  Here's your property dashboard     │
├──────────────────────┼──────────────────────────────────────┤
│ Dashboard    ──────  │                                       │
│ Properties   ──────  │  ┌─ Metrics Cards (4 columns) ─────┐ │
│ Calendar     ──────  │  │ [12 Props] [28 Reserv] [Revenue]│ │
│ Reservations ──────  │  │ [45 Guests]                       │ │
│ Guests       ──────  │  └──────────────────────────────────┘ │
│ Payments     ──────  │                                       │
│ Tasks        ──────  │  ┌─ Revenue & Occupancy Trend ────┐ │
│ Reports      ──────  │  │ [Line Chart - 6 months]         │ │
│ Settings     ──────  │  └──────────────────────────────────┘ │
│                      │                                       │
│ John Doe             │  ┌─ Revenue by Property ┐ ┌─ Tasks┐ │
│ john@email.com       │  │ [Donut Chart]       │ │ [List] │ │
│ OWNER                │  └─────────────────────┘ └────────┘ │
│                      │                                       │
│ Dev: Switch Role     │  ┌─ Quick Actions ────────────────┐ │
│ [Admin][Owner][Staff]│  │ [New Reservation Button]        │ │
│                      │  │ [Add Property Button] *         │ │
│ [Logout]             │  │ [Register Guest Button]         │ │
│                      │  │ [Report Issue Button]           │ │
│                      │  └─────────────────────────────────┘ │
└──────────────────────┴──────────────────────────────────────┘
* Only visible to Admin/Owner roles
```

### Properties Page
```
┌──────────────────────────────────────────────────────────────┐
│  [TS] TulizaStay     │  Properties                           │
│  Property Mgmt       │  Manage your rental properties        │
├──────────────────────┼─ [Add Property] ──────────────────────┤
│ Properties   ──────  │                                       │
│ [+ Add Prop] Dev     │  [Search box: Search properties...]  │
│                      │                                       │
│ [TS]    [TS]    [TS] │  ┌─ Property Card ─┬─ Card ─┬─ Card─┐ │
│ Ocean...  Mountain.. │  │ [Image Area]     │ Image  │ Image │ │
│ Status:Active        │  │ Oceanview Villa  │ Card   │ Card  │ │
│ 4🛏️ 3🚿 Rating       │  │ Malibu, CA       │        │       │ │
│ $350/night           │  │ ⭐⭐⭐⭐⭐ 4.8     │        │       │ │
│ [Edit] [Delete]      │  │ (42 reviews)     │        │       │ │
│                      │  │ 4🛏️ 3🚿 $350   │        │       │ │
│                      │  │ [Edit] [Delete]  │        │       │ │
│                      │  └──────────────────┴────────┴───────┘ │
│                      │                                       │
│ [Logout]             │                                       │
└──────────────────────┴──────────────────────────────────────┘
```

## Modal Dialog Windows

### New Reservation Modal
```
┌─────────────────────────────────────┐
│ ✕ Create New Reservation            │
│ Add a new reservation for a guest   │
├─────────────────────────────────────┤
│                                     │
│ Guest Name                          │
│ [________________]                  │
│                                     │
│ Property                            │
│ [▼ Select a property]               │
│   - Beachfront Villa                │
│   - Mountain Retreat                │
│   - City Apartment                  │
│                                     │
│ Check-In Date    │ Check-Out Date   │
│ [__________]     │ [__________]     │
│                                     │
│ Number of Guests                    │
│ [1_______] ⚬⬆️⬇️                     │
│                                     │
├─────────────────────────────────────┤
│ [Cancel]  [Create Reservation]      │
└─────────────────────────────────────┘
```

### Add Property Modal
```
┌──────────────────────────────────────┐
│ ✕ Add New Property                   │
│ Add a new property to your portfolio │
├──────────────────────────────────────┤
│                                      │
│ Property Name                        │
│ [________________]                   │
│                                      │
│ Property Type                        │
│ [▼ Select type]                      │
│   - Villa                            │
│   - Apartment                        │
│   - House                            │
│   - Cottage                          │
│                                      │
│ Location                             │
│ [________________]                   │
│                                      │
│ Bedrooms  │ Bathrooms  │ Max Guests  │
│ [_____]   │ [_____]    │ [_____]     │
│                                      │
│ Nightly Rate ($)                     │
│ [________________]                   │
│                                      │
│ Description                          │
│ [_________________________]          │
│ [_________________________]          │
│ [_________________________]          │
│                                      │
├──────────────────────────────────────┤
│ [Cancel]  [Add Property]             │
└──────────────────────────────────────┘
```

### Register Guest Modal
```
┌──────────────────────────────────────┐
│ ✕ Register New Guest                 │
│ Add a new guest to your system       │
├──────────────────────────────────────┤
│                                      │
│ First Name     │ Last Name           │
│ [_______]      │ [_______]           │
│                                      │
│ Email Address                        │
│ [____________________]               │
│                                      │
│ Phone Number                         │
│ [____________________]               │
│                                      │
│ Country                              │
│ [____________________]               │
│                                      │
│ ID Number                            │
│ [____________________]               │
│                                      │
├──────────────────────────────────────┤
│ [Cancel]  [Register Guest]           │
└──────────────────────────────────────┘
```

### Report Issue Modal
```
┌──────────────────────────────────────┐
│ ✕ Report an Issue                    │
│ Report a problem at your property    │
├──────────────────────────────────────┤
│                                      │
│ Issue Type                           │
│ [▼ Select type]                      │
│   - Maintenance                      │
│   - Plumbing                         │
│   - Electrical                       │
│   - HVAC                             │
│   - Cleaning                         │
│   - Guest Complaint                  │
│   - Other                            │
│                                      │
│ Property                             │
│ [▼ Select property]                  │
│                                      │
│ Issue Title                          │
│ [____________________]               │
│                                      │
│ Detailed Description                 │
│ [_________________]                  │
│ [_________________]                  │
│ [_________________]                  │
│ [_________________]                  │
│                                      │
│ Severity Level                       │
│ [▼ Select level]                     │
│   - Low - Can wait                   │
│   - Medium - Needs attention soon    │
│   - High - Urgent                    │
│                                      │
├──────────────────────────────────────┤
│ [Cancel]  [Report Issue]             │
└──────────────────────────────────────┘
```

## Sidebar Navigation Structure

### Admin View (9 items)
```
┌──────────────────────┐
│ [TS] TulizaStay      │
│ Property Mgmt        │
├──────────────────────┤
│ 📊 Dashboard         │
│ 🏢 Properties        │
│ 📅 Calendar          │
│ 📋 Reservations      │
│ 👥 Guests            │
│ 💰 Payments          │
│ ✓ Tasks              │
│ 📈 Reports           │
│ ⚙️  Settings         │
├──────────────────────┤
│ John Doe             │
│ john@email.com       │
│ ADMIN                │
│                      │
│ Dev: Switch Role     │
│ [Admin][Owner][Staff]│
│ [Logout]             │
└──────────────────────┘
```

### Owner View (8 items)
```
┌──────────────────────┐
│ [TS] TulizaStay      │
│ Property Mgmt        │
├──────────────────────┤
│ 📊 Dashboard         │
│ 🏢 Properties        │
│ 📅 Calendar          │
│ 📋 Reservations      │
│ 👥 Guests            │
│ 💰 Payments          │
│ ✓ Tasks              │
│ 📈 Reports           │
│ ⚙️  Settings         │
├──────────────────────┤
│ Jane Owner           │
│ owner@email.com      │
│ OWNER                │
│                      │
│ Dev: Switch Role     │
│ [Admin][Owner][Staff]│
│ [Logout]             │
└──────────────────────┘
```

### Staff View (6 items)
```
┌──────────────────────┐
│ [TS] TulizaStay      │
│ Property Mgmt        │
├──────────────────────┤
│ 📊 Dashboard         │
│ 📅 Calendar          │
│ 📋 Reservations      │
│ 👥 Guests            │
│ ✓ Tasks              │
│ ⚙️  Settings         │
├──────────────────────┤
│ Bob Staff            │
│ staff@email.com      │
│ STAFF                │
│                      │
│ Dev: Switch Role     │
│ [Admin][Owner][Staff]│
│ [Logout]             │
└──────────────────────┘
```

## Button Interaction Map

### Quick Actions Available to All Roles
```
Dashboard Quick Actions
├── [New Reservation] → Opens Modal ✅
├── [Register Guest] → Opens Modal ✅
└── [Report Issue] → Opens Modal ✅

Admin & Owner Only
└── [Add Property] → Opens Modal ⭐ (Admin & Owner only)
```

### Navigation Buttons
```
Dashboard
├── [Dashboard] → Current Page
├── [Properties] → Properties Grid
├── [Calendar] → Calendar View
├── [Reservations] → Reservations List
├── [Guests] → Guest Profiles
├── [Payments] → Payment Dashboard
├── [Tasks] → Task Management
├── [Reports] → Reports & Analytics
└── [Settings] → User Settings
```

### Header Buttons
```
Properties Page
├── [Add Property] Button (Top Right)
│   └── Opens Add Property Modal
└── [Create First Property] Button (Empty State)
    └── Opens Add Property Modal

Dashboard
└── Quick Actions Section
    ├── [New Reservation]
    ├── [Add Property] *
    ├── [Register Guest]
    └── [Report Issue]
```

## Permission Visual Indicators

### Role Badge
```
In Sidebar User Profile:
┌─────────────────────┐
│ John Doe            │
│ john@email.com      │
│ ADMIN               │ ← Shows current role
└─────────────────────┘
```

### Feature Availability
```
✅ = Visible & Clickable
❌ = Not Visible
⚠️  = Visible but Disabled
```

## Form Field Types

### Text Input
```
Label
[________________________]
```

### Email Input
```
Email Address
[____________________@______.___]
```

### Number Input
```
Bedrooms
[_____] ⬆️⬇️
```

### Select Dropdown
```
Property Type
[▼ Select a property ▼]
├── Beachfront Villa
├── Mountain Retreat
└── City Apartment
```

### Date Picker
```
Check-In Date
[____-__-__] 📅
```

### Textarea
```
Description
[_______________________________]
[_______________________________]
[_______________________________]
```

## Color & Status Indicators

### Property Status Badge
```
[Active] - Green background
[Inactive] - Gray background
```

### Task Status Indicators
```
● Pending - Orange
● In Progress - Blue
● Completed - Green
```

### Chart Colors
```
Teal (#35803c)      - Primary: Properties, Primary metrics
Orange-Gold (#f59e0b) - Accent: Secondary metrics, Trends
Tan (#9d7e4d)       - Secondary: Additional data
```

## Responsive Breakpoints

### Mobile (< 640px)
- Sidebar: Icons only (no text)
- Modals: Full screen
- Forms: Single column
- Metrics: Stack vertically

### Tablet (640px - 1024px)
- Sidebar: Text visible
- Grid: 2 columns
- Forms: 2 columns where applicable
- Charts: Responsive sizing

### Desktop (> 1024px)
- Sidebar: Full width with text
- Grid: 3 columns
- Forms: Multi-column layouts
- Charts: Optimal sizing

## State Transitions

### Modal Lifecycle
```
Button Click
    ↓
Modal Opens (Visible)
    ↓
User Fills Form
    ↓
Submit/Cancel Click
    ↓
Modal Closes
    ↓
Form Reset (Next Open)
```

### Role Switch Lifecycle
```
Sidebar Role Button Click
    ↓
Role Updates in Context
    ↓
Sidebar Re-renders
    ↓
Menu Items Update
    ↓
User Profile Badge Updates
    ↓
Permissions Re-evaluated
```

## Quick Reference - Features by Role

```
Feature              Admin   Owner   Staff
─────────────────────────────────────────
Dashboard           ✅      ✅      ✅
Properties          ✅      ✅      ❌
Calendar            ✅      ✅      ✅
Reservations        ✅      ✅      ✅
Guests              ✅      ✅      ✅
Payments            ✅      ✅      ❌
Tasks               ✅      ✅      ✅
Reports             ✅      ✅      ❌
Settings            ✅      ✅      ✅
─────────────────────────────────────────
New Reservation     ✅      ✅      ✅
Add Property        ✅      ✅      ❌
Register Guest      ✅      ✅      ✅
Report Issue        ✅      ✅      ✅
```

## Form Validation States

```
Valid Input          Showing:  [Valid Value] ✓
Invalid Input        Showing:  [Invalid Value] ✗
Required Missing     Showing:  [Empty] (Required)
Out of Range         Showing:  [Value] (Min/Max exceeded)
```

## Loading & Transition States

```
Modal Opening:       Fade In (smooth)
Button Click:        Ripple Effect
Form Submit:         Button disabled, Spinner (when integrated)
Navigation:          Smooth transition
Role Switch:         Immediate update
```
