'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useGuestJourney } from '@/hooks/use-guest-journey';
import { GuestJourneyTimeline } from '@/components/guest/guest-journey-timeline';
import { JourneyEventForm } from '@/components/guest/journey-event-form';
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Star,
  ArrowLeft,
  DollarSign,
} from 'lucide-react';
import { GuestDetailView } from './detail';

// Mock guests data
interface Guest {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  totalStays: number;
  totalSpent: number;
  rating: number;
  avatar: string;
  status: 'active' | 'inactive';
}

const mockGuests: Guest[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '+1 (555) 123-4567',
    location: 'Los Angeles, CA',
    totalStays: 5,
    totalSpent: 3500,
    rating: 4.9,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
    status: 'active',
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.chen@email.com',
    phone: '+1 (555) 987-6543',
    location: 'San Francisco, CA',
    totalStays: 3,
    totalSpent: 2100,
    rating: 4.7,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=michael',
    status: 'active',
  },
  {
    id: '3',
    name: 'Emma Williams',
    email: 'emma.w@email.com',
    phone: '+1 (555) 246-8135',
    location: 'New York, NY',
    totalStays: 7,
    totalSpent: 5200,
    rating: 4.8,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',
    status: 'active',
  },
];

// Mock reservations
interface Reservation {
  id: string;
  guestId: string;
  property: string;
  checkIn: string;
  checkOut: string;
  status: 'confirmed' | 'pending' | 'checked-in' | 'completed' | 'cancelled';
  guests: number;
  totalPrice: number;
}

const mockReservations: Reservation[] = [
  {
    id: 'RES-001',
    guestId: '1',
    property: 'Oceanview Villa',
    checkIn: '2024-03-15',
    checkOut: '2024-03-22',
    status: 'confirmed',
    guests: 4,
    totalPrice: 2450,
  },
  {
    id: 'RES-002',
    guestId: '2',
    property: 'Mountain Cabin',
    checkIn: '2024-03-18',
    checkOut: '2024-03-20',
    status: 'pending',
    guests: 2,
    totalPrice: 500,
  },
  {
    id: 'RES-003',
    guestId: '3',
    property: 'Urban Penthouse',
    checkIn: '2024-03-10',
    checkOut: '2024-03-13',
    status: 'checked-in',
    guests: 3,
    totalPrice: 1200,
  },
];

export default function GuestDetailPage() {
  const params = useParams();
  const router = useRouter();
  const guestId = params.id as string;

  const guest = mockGuests.find((g) => g.id === guestId);
  const guestReservations = mockReservations.filter((r) => r.guestId === guestId);

  const { logJourneyEvent, getGuestJourney } = useGuestJourney();
  const [guestJourney, setGuestJourney] = useState([]);
  const [selectedReservationId, setSelectedReservationId] = useState<string | null>(
    guestReservations[0]?.id || null
  );

  useEffect(() => {
    if (guestId) {
      const journey = getGuestJourney(guestId);
      setGuestJourney(journey);
    }
  }, [guestId, getGuestJourney]);

  if (!guest) {
    return (
      <DashboardLayout>
        <div className="p-6 md:p-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-2">Guest not found</h1>
            <Button onClick={() => router.back()}>Go back</Button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const handleEventSubmit = (eventData: any) => {
    const reservationId = selectedReservationId || guestReservations[0]?.id;
    if (reservationId) {
      logJourneyEvent(guestId, reservationId, eventData);
      const updatedJourney = getGuestJourney(guestId);
      setGuestJourney(updatedJourney);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            className="h-8 w-8"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Guest Profile</h1>
            <p className="text-muted-foreground mt-1">View guest details and journey</p>
          </div>
        </div>

        {/* Guest Info */}
        <Card className="p-6">
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <Avatar className="w-20 h-20">
              <AvatarImage src={guest.avatar} alt={guest.name} />
              <AvatarFallback>{guest.name.charAt(0)}</AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">{guest.name}</h2>
                  <Badge variant={guest.status === 'active' ? 'default' : 'secondary'} className="mt-2">
                    {guest.status.charAt(0).toUpperCase() + guest.status.slice(1)}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  <span>{guest.email}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  <span>{guest.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{guest.location}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span>{guest.rating.toFixed(1)} rating</span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t">
                <div>
                  <div className="text-lg font-semibold text-primary">{guest.totalStays}</div>
                  <div className="text-xs text-muted-foreground mt-1">Total Stays</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-foreground">
                    ${guest.totalSpent.toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">Total Spent</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-foreground">
                    {guestJourney.length}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">Journey Events</div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Reservations */}
        {guestReservations.length > 0 && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Reservations</h3>
            <div className="space-y-3">
              {guestReservations.map((reservation) => (
                <div
                  key={reservation.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedReservationId === reservation.id
                      ? 'bg-primary/5 border-primary'
                      : 'hover:bg-muted'
                  }`}
                  onClick={() => setSelectedReservationId(reservation.id)}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-foreground">{reservation.property}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {reservation.checkIn} to {reservation.checkOut}
                        </span>
                        <span>{reservation.guests} guests</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline">{reservation.status}</Badge>
                      <p className="text-sm font-semibold text-foreground mt-2">
                        ${reservation.totalPrice}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Guest Journey */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Guest Journey</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Complete timeline of {guest.name}'s interactions
              </p>
            </div>
            {selectedReservationId && (
              <JourneyEventForm
                guestId={guestId}
                reservationId={selectedReservationId}
                onEventSubmit={handleEventSubmit}
              />
            )}
          </div>

          <GuestJourneyTimeline events={guestJourney} />
        </Card>
      </div>
    </DashboardLayout>
  );
}
