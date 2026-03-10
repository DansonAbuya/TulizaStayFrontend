# Modal Dialogs & Button Interactions

This document outlines all interactive modals and dialog forms in the TulizaStay frontend.

## Dashboard Quick Actions

### New Reservation Modal
**Location**: Dashboard page → Quick Actions → "New Reservation"

**Component**: `components/modals/new-reservation-modal.tsx`

**Form Fields**:
- Guest Name (text input)
- Property (dropdown select)
- Check-In Date (date picker)
- Check-Out Date (date picker)
- Number of Guests (number input, 1-10)

**Actions**:
- Cancel: Closes modal without saving
- Create Reservation: Logs form data and closes modal

**Accessibility**:
- Available to all user roles
- Uses semantic HTML and ARIA labels

---

### Add Property Modal
**Location**: 
- Dashboard → Quick Actions → "Add Property"
- Properties page → Header "Add Property" button
- Properties page → Empty state "Create First Property" button

**Component**: `components/modals/add-property-modal.tsx`

**Form Fields**:
- Property Name (text input)
- Property Type (dropdown: Villa, Apartment, House, Cottage)
- Location (text input)
- Bedrooms (number input, min 1)
- Bathrooms (number input, min 1)
- Max Guests (number input, min 1)
- Nightly Rate (currency input)
- Description (textarea, 3 rows)

**Actions**:
- Cancel: Closes modal without saving
- Add Property: Logs form data and closes modal

**Role Restrictions**:
- Admin: Full access
- Owner: Full access
- Staff: Not visible (permission: manage_properties)

**Notes**:
- Scrollable content area (max-height: 384px)
- Form validation occurs in submit handler

---

### Register Guest Modal
**Location**: Dashboard → Quick Actions → "Register Guest"

**Component**: `components/modals/register-guest-modal.tsx`

**Form Fields**:
- First Name (text input)
- Last Name (text input)
- Email Address (email input)
- Phone Number (text input with placeholder format)
- Country (text input)
- ID Number (text input for passport/ID)

**Actions**:
- Cancel: Closes modal without saving
- Register Guest: Logs form data and closes modal

**Role Restrictions**:
- Admin: Full access
- Owner: Full access
- Staff: Full access
- Available to: Roles with 'manage_guests' permission

---

### Report Issue Modal
**Location**: Dashboard → Quick Actions → "Report Issue"

**Component**: `components/modals/report-issue-modal.tsx`

**Form Fields**:
- Issue Type (dropdown):
  - Maintenance
  - Plumbing
  - Electrical
  - HVAC
  - Cleaning
  - Guest Complaint
  - Other
- Property (dropdown: select from available properties)
- Issue Title (text input)
- Detailed Description (textarea, 4 rows)
- Severity Level (dropdown):
  - Low - Can wait
  - Medium - Needs attention soon
  - High - Urgent

**Actions**:
- Cancel: Closes modal without saving
- Report Issue: Logs form data and closes modal

**Accessibility**:
- Available to all user roles
- Clear severity level descriptions

---

## Login Page Actions

### Quick Role Selection
**Location**: Login page → Demo section

**Available Buttons**:
- Admin
- Owner
- Staff

**Behavior**:
- Clicking any button calls `loginAsRole(role)`
- Redirects to `/dashboard` on success
- Uses pre-configured mock user data

**Mock Users**:
```
Admin:  admin@tuliza.com → Full system access
Owner:  owner@tuliza.com → Property management access
Staff:  staff@tuliza.com → Limited operational access
```

---

### Standard Login
**Location**: Login page → Form fields

**Form Fields**:
- Email Address (email input)
- Password (password input)

**Actions**:
- Sign In: Authenticates user and redirects to dashboard

**Notes**:
- Demo mode: Any email/password combination works
- Default role assigned: 'owner'

---

## Sidebar Role Switcher (Development Only)

**Location**: Sidebar → Footer → "Dev: Switch Role" section

**Available Buttons**:
- Admin
- Owner
- Staff

**Behavior**:
- Clicking any button calls `switchRole(role)`
- Updates user context immediately
- Sidebar menu items update in real-time
- No redirect needed

**Current Role Display**:
- Shows above role switcher in uppercase
- Example: "ADMIN", "OWNER", "STAFF"

**Visibility**:
- Only visible to authenticated users
- Only visible in sidebar (mobile-hidden: `hidden md:block`)
- Clearly marked as "Dev" feature

---

## Form Submission Flow

All modals follow this pattern:

```typescript
const handleSubmit = () => {
  console.log('[v0] Action:', formData);
  // TODO: Call API to perform action
  onOpenChange(false); // Close modal
};
```

### Current Behavior (Development)
- Form data is logged to console
- Modal closes on submit
- TODO comments indicate API integration points

### Future Integration
When connecting to Spring Boot backend:

1. **Reservation Creation**
   - Endpoint: `POST /api/reservations`
   - Payload: `{ guestName, property, checkIn, checkOut, guests }`

2. **Property Creation**
   - Endpoint: `POST /api/properties`
   - Payload: `{ name, type, location, bedrooms, bathrooms, maxGuests, description, nightly_rate }`

3. **Guest Registration**
   - Endpoint: `POST /api/guests`
   - Payload: `{ firstName, lastName, email, phone, country, idNumber }`

4. **Issue Reporting**
   - Endpoint: `POST /api/issues`
   - Payload: `{ type, property, title, description, severity }`

---

## Error Handling

### Current State
- No error handling implemented (development phase)
- Form validation is basic

### To Implement
```typescript
const [error, setError] = useState('');

const handleSubmit = async () => {
  try {
    const response = await apiClient.post('/api/endpoint', formData);
    onOpenChange(false);
  } catch (err) {
    setError(err.message);
  }
};
```

---

## Loading States

### Button States
- Disabled during submission
- Shows spinner while loading (when integrated)

### Modal States
- Prevents interaction during submission
- Submit button disabled while loading

---

## Validation

### Current Implementation
- Basic HTML5 validation (required fields, input types)
- No business logic validation

### To Add
```typescript
const validate = () => {
  if (!formData.name) return 'Property name is required';
  if (!formData.property) return 'Please select a property';
  // ... more validations
  return '';
};
```

---

## Testing Modals

### Manual Testing Checklist
- [ ] Modal opens on button click
- [ ] Form fields accept input
- [ ] Cancel button closes modal
- [ ] Submit button logs data and closes
- [ ] Form resets on reopen
- [ ] Permissions work (hidden for restricted roles)
- [ ] Mobile responsive (scrollable on small screens)

### Role-Based Testing
1. Log in as each role
2. Verify available quick actions
3. Verify sidebar menu items
4. Test each modal form
5. Verify role restrictions

---

## Styling & Theming

All modals use:
- **Theme Variables**: Primary, accent, background colors
- **Tailwind Classes**: For responsive design
- **Components**: From shadcn/ui collection
- **Dark Mode**: Full support via CSS variables

---

## Code Examples

### Opening a Modal
```tsx
const [showModal, setShowModal] = useState(false);

<Button onClick={() => setShowModal(true)}>
  Open Modal
</Button>

<MyModal open={showModal} onOpenChange={setShowModal} />
```

### Conditional Modal (Role-Based)
```tsx
{user && hasPermission(user.role, 'manage_properties') && (
  <Button onClick={() => setShowModal(true)}>
    Add Property
  </Button>
)}
```

### Form Data Management
```tsx
const [formData, setFormData] = useState({
  field1: '',
  field2: '',
});

<Input
  value={formData.field1}
  onChange={(e) =>
    setFormData({ ...formData, field1: e.target.value })
  }
/>
```

---

## Component Exports

Quick reference for importing modals:

```tsx
import { NewReservationModal } from '@/components/modals/new-reservation-modal';
import { AddPropertyModal } from '@/components/modals/add-property-modal';
import { RegisterGuestModal } from '@/components/modals/register-guest-modal';
import { ReportIssueModal } from '@/components/modals/report-issue-modal';
```

---

## Future Enhancements

- [ ] Form validation with Zod/Yup
- [ ] Loading spinners on submit buttons
- [ ] Error message display
- [ ] Success toast notifications
- [ ] File upload support (for property images)
- [ ] Multi-step forms for complex data
- [ ] Autosave for long forms
- [ ] Form field dependencies (dynamic fields)
