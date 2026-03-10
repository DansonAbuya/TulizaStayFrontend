# TulizaStay Frontend Architecture

Premium short-term rental management system built with Next.js as a Progressive Web Application (PWA).

## Project Overview

This is an **API-first** Next.js 16 frontend designed to work with a Spring Boot REST API backend. The application provides a complete property management solution for short-term rentals including properties, reservations, guests, payments, and operations management.

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **UI Components**: Shadcn/ui + Tailwind CSS
- **State Management**: React Context API + Custom Hooks
- **Data Fetching**: SWR (recommended) / Custom API Client
- **Charts**: Recharts
- **PWA**: Service Workers, Web App Manifest, Background Sync
- **Styling**: Tailwind CSS with semantic design tokens (TulizaStay theme)

## Architecture Overview

### Directory Structure

```
app/
├── dashboard/          # Protected dashboard pages
│   ├── page.tsx       # Dashboard home
│   ├── properties/    # Property management
│   ├── calendar/      # Calendar & reservations view
│   ├── reservations/  # Detailed reservations
│   ├── guests/        # Guest management
│   ├── payments/      # Payment & invoice tracking
│   ├── tasks/         # Cleaning & maintenance tasks
│   ├── reports/       # Analytics & reports
│   └── settings/      # User settings
├── login/             # Authentication page
├── contexts/          # React Context providers
├── lib/               # Utilities & API client
└── globals.css        # Theme & global styles

components/
├── layout/            # Layout components
│   ├── app-sidebar.tsx
│   └── dashboard-layout.tsx
├── pwa-provider.tsx   # PWA provider
└── ui/                # Shadcn components

hooks/
├── use-pwa.ts         # PWA utilities
└── use-mobile.tsx     # Mobile detection

public/
├── logo.png           # TulizaStay logo
├── manifest.json      # PWA manifest
└── sw.js             # Service worker
```

## Core Features

### 1. Dashboard System
- Real-time property and reservation metrics
- Revenue and occupancy tracking
- Quick action buttons
- Recent tasks overview

### 2. Property Management
- Property listing with search & filtering
- Property details with ratings and amenities
- Status tracking (active/inactive)
- Edit and delete operations

### 3. Reservation Management
- Calendar view of all bookings
- Reservation list with filtering by status
- Check-in/check-out tracking
- Guest information display

### 4. Guest Management
- Guest profiles with contact information
- Total stays and spending tracking
- Guest ratings
- Guest history

### 5. Payment Tracking
- Invoice management
- Payment status tracking (paid/pending/overdue)
- Financial metrics
- Export functionality

### 6. Operations Management
- Task creation and assignment
- Priority levels (high/medium/low)
- Task filtering by type and status
- Staff assignment tracking

### 7. Reports & Analytics
- Revenue trends
- Occupancy rates
- Guest statistics
- Filterable by date range and property

### 8. Settings
- User profile management
- Security settings
- Notification preferences
- Data export and privacy options

## Authentication & Context

### AuthContext
Location: `app/contexts/auth-context.tsx`

Provides:
- User authentication state
- Login/logout functionality
- User data (email, name, role)
- Protected page access

```typescript
const { user, isLoading, login, logout, isAuthenticated } = useAuth();
```

### PWAProvider
Location: `components/pwa-provider.tsx`

Handles:
- Service worker registration
- Offline status indicator
- Notification permissions
- Background sync

## API Integration

### API Client
Location: `app/lib/api-client.ts`

RESTful API client for Spring Boot backend with endpoints:

```typescript
api.auth.login(email, password)
api.properties.list()
api.reservations.list()
api.guests.list()
api.payments.list()
api.tasks.list()
api.reports.occupancy(startDate, endDate)
```

**Base URL**: `process.env.NEXT_PUBLIC_API_URL` (default: `http://localhost:8080/api`)

### Making API Calls

```typescript
import { api } from '@/app/lib/api-client';

// Call API
const properties = await api.properties.list();
const reservation = await api.reservations.get(id);
```

## Design System

### Color Palette (TulizaStay Theme)
- **Primary**: Teal (#35803c) - Main brand color
- **Accent**: Orange-Gold (#f59e0b) - Highlights
- **Secondary**: Tan (#9d7e4d) - Complementary
- **Backgrounds**: Warm off-white to dark variants

### Responsive Design
- Mobile-first approach
- Breakpoints: `md` (768px), `lg` (1024px)
- Responsive sidebar navigation
- Adaptive grid layouts

### Semantic Design Tokens
All colors use CSS custom properties defined in `app/globals.css`:
- `--primary`, `--primary-foreground`
- `--accent`, `--accent-foreground`
- `--secondary`, `--secondary-foreground`
- `--muted`, `--muted-foreground`
- `--destructive`, `--destructive-foreground`

## PWA Features

### Service Worker
Location: `public/sw.js`

Features:
- **Offline Support**: Network-first for APIs, cache-first for assets
- **App Shell Caching**: Essential assets cached on install
- **Background Sync**: Sync data when connection restored
- **Push Notifications**: Server-sent notifications

### Manifest
Location: `public/manifest.json`

Provides:
- App name and description
- Installation metadata
- Theme colors
- Screenshot for app stores

### Installation
Automatically offers install prompt on compatible browsers:
- Chrome/Edge (Android)
- Safari (iOS 16.4+)
- Firefox Mobile

## Data Fetching Patterns

### Recommended: SWR
```typescript
import useSWR from 'swr';

const { data: properties, isLoading, error } = useSWR('/api/properties');
```

### Alternative: Custom Hooks
```typescript
const { user } = useAuth();
const { properties } = useProperties();
```

### Direct API Calls
```typescript
const properties = await api.properties.list();
```

## Performance Optimizations

- **Code Splitting**: Route-based automatic splitting
- **Image Optimization**: Next.js Image component
- **CSS Optimization**: Tailwind purging unused styles
- **Service Worker**: App shell caching
- **Lazy Loading**: Components loaded on demand

## Development

### Setup
```bash
npm install
npm run dev
```

### Environment Variables
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

### Build
```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)
1. Connect GitHub repository
2. Set environment variables
3. Deploy automatically on push

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
CMD ["npm", "start"]
```

## Security Considerations

- JWT tokens stored securely (HTTP-only cookies recommended)
- CSRF protection via API headers
- Input validation on all forms
- Protected API routes with authentication
- Row-level security at database level

## Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Screen reader friendly
- Color contrast compliant

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## Future Enhancements

1. **Real-time Updates**: WebSocket integration for live notifications
2. **Advanced Analytics**: Custom report builder
3. **Mobile App**: Native iOS/Android apps
4. **Multi-language**: i18n support
5. **Dark Mode**: Enhanced dark theme
6. **AI Features**: Smart pricing suggestions

## Contributing

1. Follow project structure conventions
2. Use TypeScript for type safety
3. Maintain component modularity
4. Document complex logic
5. Test across devices/browsers

## Support & Documentation

- API Docs: `/api/docs` (Swagger)
- Backend Repo: Spring Boot backend repository
- Deployment: Vercel deployment guide
