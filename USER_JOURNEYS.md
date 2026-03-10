# User Journey Guide - TulizaStay Frontend

This guide walks through common user journeys and how to test them in the application.

## Journey 1: New User Login & Exploration (5 minutes)

### As an Admin User

**Step 1: Access Login Page**
- Navigate to app home
- Redirected to `/login`

**Step 2: Quick Login**
- Click the "Admin" button
- Logged in as `admin@tuliza.com`
- Redirected to dashboard

**Step 3: View Dashboard**
- See all 4 metrics (Properties, Reservations, Revenue, Guests)
- View revenue trends chart
- View property distribution pie chart
- See recent tasks list
- Access quick actions area

**Step 4: Explore Menu**
- Notice full sidebar with 9 items
- See admin role badge in sidebar
- All menu items available

**Step 5: Create New Reservation**
- Click "New Reservation" button
- Modal opens
- Fill form:
  - Guest Name: "John Smith"
  - Property: "Beachfront Villa"
  - Check-In: "2026-03-15"
  - Check-Out: "2026-03-20"
  - Guests: "4"
- Click "Create Reservation"
- Modal closes
- Check console for: `[v0] New reservation: {...}`

**Step 6: Add New Property**
- Click "Add Property" button
- Modal opens
- Fill form with property details
- Click "Add Property"
- Modal closes, form data logged

**Step 7: Navigate to Properties Page**
- Click "Properties" in sidebar
- View property grid
- Click "Add Property" header button
- Modal opens (same as dashboard)

**Step 8: Logout**
- Sidebar → "Logout" button
- Redirected to login page
- Session cleared

---

## Journey 2: Owner Role Testing (5 minutes)

### As a Property Owner

**Step 1: Quick Login as Owner**
- On login page, click "Owner" button
- Logged in as `owner@tuliza.com`
- Redirected to dashboard

**Step 2: View Owner Permissions**
- Sidebar shows 8 menu items (Reports visible but not Staff Management)
- Role badge shows "OWNER"

**Step 3: Check Sidebar Differences**
- Has: Dashboard, Properties, Calendar, Reservations, Guests, Payments, Tasks, Reports
- Missing: Staff Management (admin only)

**Step 4: Try to Add Property**
- Dashboard → "Add Property" button
- Modal opens ✅ (Owner can add properties)
- Fill and submit

**Step 5: Access Payment Management**
- Click "Payments" in sidebar
- Owner has access ✅

**Step 6: Switch Roles (Dev Feature)**
- Look for "Dev: Switch Role" in sidebar
- Click "Admin" button
- Sidebar updates immediately
- Now shows all 9 menu items
- "Admin" button appears highlighted

---

## Journey 3: Staff Role Restrictions (5 minutes)

### As a Staff Member

**Step 1: Quick Login as Staff**
- On login page, click "Staff" button
- Logged in as `staff@tuliza.com`
- Redirected to dashboard

**Step 2: View Staff Limitations**
- Sidebar shows only 6 menu items
- Role badge shows "STAFF"
- Missing items: Properties, Payments, Reports

**Step 3: Try Adding Property**
- Dashboard → "Add Property" button
- NOT VISIBLE ❌ (Permission denied)

**Step 4: Available Actions for Staff**
- Can create reservations ✅
- Can register guests ✅
- Can report issues ✅
- Can access calendar ✅
- Can manage tasks ✅

**Step 5: Navigate to Calendar**
- Click "Calendar" in sidebar
- Full access ✅

**Step 6: Role Switcher Test**
- Use "Dev: Switch Role" in sidebar
- Switch to "Owner"
- "Add Property" button appears
- Properties menu item appears
- Switch back to "Staff"
- Features disappear

---

## Journey 4: Modal Form Testing (3 minutes each)

### Testing New Reservation Modal

1. Dashboard → "New Reservation"
2. See form fields:
   - Guest Name input
   - Property dropdown (3 properties)
   - Check-In date picker
   - Check-Out date picker
   - Number of Guests spinner
3. Fill all fields
4. Click "Create Reservation"
5. Check browser console for log
6. Modal closes, form resets on reopen

### Testing Add Property Modal

1. Dashboard → "Add Property"
   OR Properties page → "Add Property"
   OR Properties empty state → "Create First Property"
2. See form fields:
   - Property Name
   - Property Type (4 options)
   - Location
   - Bedrooms (min 1)
   - Bathrooms (min 1)
   - Max Guests (min 1)
   - Nightly Rate ($)
   - Description (multiline)
3. Fill all fields
4. Click "Add Property"
5. Modal closes, form reset
6. Permission: Admin/Owner only

### Testing Register Guest Modal

1. Dashboard → "Register Guest"
2. See form fields:
   - First Name
   - Last Name
   - Email
   - Phone
   - Country
   - ID Number
3. Fill all fields
4. Click "Register Guest"
5. Modal closes
6. Permission: All roles (manage_guests)

### Testing Report Issue Modal

1. Dashboard → "Report Issue"
2. See form fields:
   - Issue Type (7 options: Maintenance, Plumbing, Electrical, HVAC, Cleaning, Guest Complaint, Other)
   - Property dropdown (3 properties)
   - Issue Title
   - Detailed Description
   - Severity Level (Low/Medium/High with descriptions)
3. Fill all fields
4. Click "Report Issue"
5. Modal closes
6. Permission: All roles

---

## Journey 5: Navigation & Sidebar Testing (4 minutes)

### Testing Sidebar Menu

**As Admin:**
- All 9 items clickable
- Current page highlighted
- Smooth transitions

**As Owner:**
- 8 items visible
- Reports accessible
- No staff management

**As Staff:**
- 6 items visible
- Dashboard, Calendar, Reservations, Guests, Tasks, Settings
- No Properties, Payments, Reports

### Testing Responsive Sidebar
- Desktop view (md+): Full sidebar with text labels and icons
- Mobile view: Icons only (text hidden)
- Logo visible on all sizes
- User profile section responsive
- Logout button always accessible

---

## Journey 6: Role Switching (For Testing)

### Switching Roles Mid-Session

**Step 1: Login as Admin**
- Quick login as Admin
- See all 9 menu items

**Step 2: Find Role Switcher**
- Sidebar footer → "Dev: Switch Role"
- Shows 3 buttons: Admin, Owner, Staff
- Admin button highlighted

**Step 3: Switch to Owner**
- Click "Owner" button
- Sidebar updates (9 items → 8 items)
- "Reports" menu may move
- Owner button highlighted
- No page redirect needed

**Step 4: Switch to Staff**
- Click "Staff" button
- Menu items reduce to 6
- Properties disappears
- Payments disappears
- Reports disappears
- Staff button highlighted

**Step 5: Switch Back**
- Click "Admin" button
- All 9 items return
- Admin button highlighted

**Behavior Note:**
- Changes apply immediately
- No network calls
- Sidebar re-renders with new menu
- Current page access re-evaluated
- No redirect if still has access

---

## Journey 7: Dashboard Feature Exploration (5 minutes)

### Metric Cards (Top Row)
- 4 clickable metrics
- Total Properties: 12
- Active Reservations: 28
- Monthly Revenue: $24,500
- Active Guests: 45

Each shows:
- Large number
- Label
- Trend information (green)

### Charts Section
- **Revenue & Occupancy Trend** (2/3 width)
  - 6-month line chart
  - Two metrics: Revenue and Occupancy
  - Responsive to screen size

- **Revenue by Property** (1/3 width)
  - Donut chart
  - 3 properties shown
  - TulizaStay brand colors

### Recent Tasks Card
- Shows 4 sample tasks
- Status indicators (colored dots)
- Priority and status labels
- "View All" button (navigates to Tasks page)

---

## Journey 8: Permissions Verification

### Test Matrix

| Feature | Admin | Owner | Staff |
|---------|-------|-------|-------|
| Dashboard | ✅ | ✅ | ✅ |
| Properties | ✅ | ✅ | ❌ |
| Calendar | ✅ | ✅ | ✅ |
| Reservations | ✅ | ✅ | ✅ |
| Guests | ✅ | ✅ | ✅ |
| Payments | ✅ | ✅ | ❌ |
| Tasks | ✅ | ✅ | ✅ |
| Reports | ✅ | ✅ | ❌ |
| Settings | ✅ | ✅ | ✅ |

### Test Quick Actions

| Action | Admin | Owner | Staff |
|--------|-------|-------|-------|
| New Reservation | ✅ | ✅ | ✅ |
| Add Property | ✅ | ✅ | ❌ |
| Register Guest | ✅ | ✅ | ✅ |
| Report Issue | ✅ | ✅ | ✅ |

---

## Journey 9: Error & Edge Cases

### Form Validation
- Required fields: Forms submit with empty fields (will need validation on submit)
- Field constraints: Numbers respect min/max
- Date fields: Work with browser date picker

### Modal Behavior
- Clicking Cancel: Closes without saving ✅
- Clicking outside modal: Doesn't close (good for data safety)
- Reopening modal: Form resets to empty
- Multiple opens: No state conflicts

### Navigation
- Using browser back button: Works correctly
- Direct URL navigation: Respects permissions
- Logging out: Clears all user data

---

## Testing Checklist

- [ ] Login as Admin, Owner, Staff
- [ ] Verify each role sees correct menu items
- [ ] Test all 4 dashboard quick action modals
- [ ] Fill each modal form completely
- [ ] Submit and verify console logs
- [ ] Navigate Properties page
- [ ] Test Add Property from 3 locations
- [ ] Switch roles using sidebar switcher
- [ ] Verify permission-based UI changes
- [ ] Check responsive design on mobile
- [ ] Verify logout works
- [ ] Test role permissions matrix

---

## Console Output Reference

### Login
```
[v0] User logged in: {id, email, name, role}
```

### Role Switch
```
[v0] Switched role to: owner
```

### Modal Submit
```
[v0] New reservation: {guestName, property, checkIn, checkOut, guests}
[v0] New property: {name, type, location, bedrooms, bathrooms, maxGuests, description, nightly_rate}
[v0] New guest registered: {firstName, lastName, email, phone, country, idNumber}
[v0] Issue reported: {type, property, title, description, severity}
```

---

## Mobile Testing

### Viewport Breakpoints
- Small (< 640px): Mobile stack
- Medium (640-768px): Tablet start
- Large (768px+): Desktop

### Mobile-Specific Features
- Sidebar icons only (text hidden)
- Modal full screen
- Single column layouts
- Touch-friendly buttons (48px+ height)
- Scrollable content areas

---

## Performance Notes

- All modals lazy-render (only load when opened)
- No API calls (development mode)
- Instant role switching
- Smooth animations
- Responsive sidebar without layout shift

---

## Known Development Features

- ✅ Role switcher in sidebar (for testing)
- ✅ Quick login buttons (for testing)
- ✅ Console logging with `[v0]` prefix
- ✅ Mock user data
- ✅ No actual API calls yet

## Production Checklist

Before deploying:
- [ ] Remove `[v0]` console logs
- [ ] Hide role switcher (production environment check)
- [ ] Hide quick role login buttons
- [ ] Add form validation
- [ ] Add error handling
- [ ] Add success notifications
- [ ] Integrate real API endpoints
- [ ] Set up proper authentication
- [ ] Add loading states
- [ ] Add error messages for users
