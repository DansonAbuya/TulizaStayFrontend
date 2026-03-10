'use client';

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/app/contexts/auth-context';
import { api } from '@/app/lib/api-client';
import { Spinner } from '@/components/ui/spinner';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  MapPin,
  Users,
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface Reservation {
  id: string;
  guestName: string;
  property: string;
  checkIn: string;
  checkOut: string;
  status: string;
  guests: number;
  nights: number;
}

function normalizeStatus(s: string): string {
  const m: Record<string, string> = {
    CONFIRMED: 'confirmed',
    PENDING: 'pending',
    CHECKED_IN: 'checked-in',
    CHECKED_OUT: 'completed',
  };
  return m[(s || '').toUpperCase()] ?? 'pending';
}

const monthDays = Array.from({ length: 31 }, (_, i) => i + 1);
const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function CalendarPage() {
  const { tenantId } = useAuth();
  const [selectedProperty, setSelectedProperty] = useState('all');
  const [currentMonth] = useState(new Date());
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        setError('');
        const res = await api.reservations.list({ tenantId: tenantId ?? undefined, page: 0, size: 100 });
        const list = (res.content || []).map((r: { id: number; guestId: number; unitId: number; checkIn: string; checkOut: string; status: string }) => ({
          id: String(r.id),
          guestName: `Guest #${r.guestId}`,
          property: `Unit #${r.unitId}`,
          checkIn: r.checkIn,
          checkOut: r.checkOut,
          status: normalizeStatus(r.status),
          guests: 0,
          nights: 0,
        }));
        setReservations(list);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load reservations');
        setReservations([]);
      } finally {
        setLoading(false);
      }
    };
    if (tenantId) fetchReservations();
    else setLoading(false);
  }, [tenantId]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-primary/10 text-primary border-primary/30';
      case 'pending':
        return 'bg-accent/10 text-accent border-accent/30';
      case 'checked-in':
        return 'bg-green-500/10 text-green-700 border-green-500/30';
      case 'completed':
        return 'bg-gray-500/10 text-gray-700 border-gray-500/30';
      default:
        return '';
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-6 md:p-8 flex items-center justify-center min-h-[200px]">
          <Spinner className="w-8 h-8" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8 space-y-6">
        {error && (
          <div className="p-3 bg-destructive/10 text-destructive rounded-lg">{error}</div>
        )}
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Calendar</h1>
            <p className="text-muted-foreground mt-2">
              View and manage all reservations
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
            <Plus className="w-4 h-4" />
            New Reservation
          </Button>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
          <Select value={selectedProperty} onValueChange={setSelectedProperty}>
            <SelectTrigger className="w-full md:w-64">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Properties</SelectItem>
              <SelectItem value="oceanview">Oceanview Villa</SelectItem>
              <SelectItem value="mountain">Mountain Cabin</SelectItem>
              <SelectItem value="urban">Urban Penthouse</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex gap-2 ml-auto">
            <Button variant="outline" size="icon">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="outline" disabled>
              {currentMonth.toLocaleDateString('en-US', {
                month: 'long',
                year: 'numeric',
              })}
            </Button>
            <Button variant="outline" size="icon">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Calendar Grid */}
        <Card className="p-6">
          <div className="space-y-4">
            {/* Week days header */}
            <div className="grid grid-cols-7 gap-2 mb-4">
              {weekDays.map((day) => (
                <div
                  key={day}
                  className="text-center font-semibold text-muted-foreground text-sm"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar days */}
            <div className="grid grid-cols-7 gap-2">
              {monthDays.map((day) => (
                <div
                  key={day}
                  className="aspect-square p-2 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <div className="text-sm font-medium text-foreground mb-1">
                    {day}
                  </div>
                  <div className="space-y-1">
                    {day % 3 === 0 && (
                      <div className="text-xs px-1 py-0.5 rounded bg-primary/20 text-primary truncate">
                        Reservation
                      </div>
                    )}
                    {day % 5 === 0 && (
                      <div className="text-xs px-1 py-0.5 rounded bg-accent/20 text-accent truncate">
                        Booked
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Reservations List */}
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Upcoming Reservations
          </h2>
          <div className="space-y-3">
            {reservations.map((reservation) => (
              <Card
                key={reservation.id}
                className={`p-4 border cursor-pointer hover:shadow-md transition-shadow ${getStatusColor(
                  reservation.status
                )}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Guest & Property */}
                  <div>
                    <p className="font-semibold text-foreground">
                      {reservation.guestName}
                    </p>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                      <MapPin className="w-4 h-4" />
                      {reservation.property}
                    </div>
                  </div>

                  {/* Dates */}
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {reservation.checkIn} → {reservation.checkOut}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {reservation.nights} nights
                    </p>
                  </div>

                  {/* Guests */}
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-foreground">
                      {reservation.guests} guests
                    </span>
                  </div>

                  {/* Status & Actions */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium capitalize px-2 py-1 rounded bg-background">
                      {reservation.status}
                    </span>
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
