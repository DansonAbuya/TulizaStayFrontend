# TulizaStay Frontend - Quick Start Guide

## Getting Started

### Installation
```bash
npm install
# or
pnpm install
```

### Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) and you'll be redirected to the login page.

### Demo Credentials
- **Email**: Any email address
- **Password**: Any password
(Auth is mocked for demonstration)

## Project Structure

```
app/
├── dashboard/          # All dashboard pages
├── login/              # Login page
├── contexts/           # React Context providers
├── lib/                # API client & utilities
└── globals.css         # Theme & styles

components/
├── layout/             # App shell components
├── pwa-provider.tsx    # PWA integration
└── ui/                 # Shadcn/ui components

hooks/
└── use-pwa.ts          # PWA utilities
```

## Core Pages

| Page | Route | Purpose |
|------|-------|---------|
| Login | `/login` | User authentication |
| Dashboard | `/dashboard` | Overview & metrics |
| Properties | `/dashboard/properties` | Property management |
| Calendar | `/dashboard/calendar` | Reservation calendar |
| Reservations | `/dashboard/reservations` | Booking list |
| Guests | `/dashboard/guests` | Guest profiles |
| Payments | `/dashboard/payments` | Invoices & payments |
| Tasks | `/dashboard/tasks` | Cleaning & maintenance |
| Reports | `/dashboard/reports` | Analytics |
| Settings | `/dashboard/settings` | User preferences |

## Key Components

### Layout
- `DashboardLayout` - Main app wrapper with sidebar
- `AppSidebar` - Navigation menu
- `AuthProvider` - Authentication context
- `PWAProvider` - PWA functionality

### Examples

#### Using Auth
```typescript
import { useAuth } from '@/app/contexts/auth-context';

export function MyComponent() {
  const { user, logout } = useAuth();
  return <div>{user?.name}</div>;
}
```

#### Using PWA
```typescript
import { usePWA } from '@/hooks/use-pwa';

export function MyComponent() {
  const { isOnline, installPWA, sendNotification } = usePWA();
  
  return (
    <>
      {!isOnline && <div>Offline</div>}
      <button onClick={installPWA}>Install App</button>
    </>
  );
}
```

#### Using API
```typescript
import { api } from '@/app/lib/api-client';

const properties = await api.properties.list();
const guests = await api.guests.list();
```

## Styling

### Theme Colors
- `text-primary` - Main brand color (teal)
- `text-accent` - Highlights (orange-gold)
- `text-secondary` - Complementary (tan)
- `bg-background` - Page background
- `bg-card` - Card backgrounds

### Common Patterns
```typescript
// Button with primary color
<Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
  Click me
</Button>

// Card with content
<Card className="p-6">
  <h2>Title</h2>
  <p>Content</p>
</Card>

// Responsive grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  {/* Items */}
</div>
```

## Creating New Pages

### 1. Create the page file
```typescript
// app/dashboard/new-page/page.tsx
'use client';

import { DashboardLayout } from '@/components/layout/dashboard-layout';

export default function NewPage() {
  return (
    <DashboardLayout>
      <div className="p-6 md:p-8">
        {/* Your content */}
      </div>
    </DashboardLayout>
  );
}
```

### 2. Add navigation
Edit `components/layout/app-sidebar.tsx` and add to `menuItems`

## Environment Setup

Create `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

## Building

### Production Build
```bash
npm run build
npm start
```

### Docker Build
```bash
docker build -t tuliza-stay .
docker run -p 3000:3000 tuliza-stay
```

## PWA Features

### Offline Support
The app works offline with cached data:
- Pages and assets are cached
- API calls retry when online
- Offline indicator shows connection status

### Installation
- Desktop: Install button in address bar
- Mobile: Share menu → "Add to Home Screen"

### Push Notifications
```typescript
const { sendNotification, requestNotificationPermission } = usePWA();

await requestNotificationPermission();
sendNotification('Title', { body: 'Message' });
```

## API Integration

### Connecting Backend

1. Set `NEXT_PUBLIC_API_URL` to your Spring Boot backend
2. API client handles authentication headers
3. Errors automatically redirect to login if 401

### API Endpoints Expected

```
POST   /api/auth/login
GET    /api/properties
GET    /api/reservations
GET    /api/guests
GET    /api/payments
GET    /api/tasks
GET    /api/reports/occupancy
GET    /api/reports/revenue
```

## Common Tasks

### Add a New Chart
```typescript
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

<ResponsiveContainer width="100%" height={300}>
  <LineChart data={data}>
    <CartesianGrid stroke="var(--color-border)" />
    <XAxis dataKey="month" />
    <YAxis />
    <Tooltip />
    <Legend />
    <Line type="monotone" dataKey="value" stroke="var(--color-primary)" />
  </LineChart>
</ResponsiveContainer>
```

### Add a Button
```typescript
import { Button } from '@/components/ui/button';

<Button className="bg-primary hover:bg-primary/90">Click</Button>
```

### Add a Form
```typescript
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

<form onSubmit={handleSubmit}>
  <Input placeholder="Name" />
  <Button type="submit">Submit</Button>
</form>
```

## Troubleshooting

### API Connection Issues
1. Check `NEXT_PUBLIC_API_URL` environment variable
2. Ensure backend is running on the correct port
3. Check browser console for error details
4. Verify CORS headers from backend

### PWA Not Installing
1. Must be served over HTTPS (except localhost)
2. manifest.json must be accessible
3. Service worker must register successfully
4. Check browser console for registration errors

### Styling Issues
1. Ensure Tailwind CSS is configured
2. Check color tokens in globals.css
3. Verify responsive classes are correct
4. Clear Next.js cache: `rm -rf .next`

## Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com
- **Shadcn/ui**: https://ui.shadcn.com
- **Recharts**: https://recharts.org
- **PWA Guide**: https://web.dev/progressive-web-apps/

## Support

For issues or questions, check:
1. FRONTEND_ARCHITECTURE.md for detailed docs
2. Component files for implementation examples
3. Browser console for error messages
4. Service worker logs in DevTools
