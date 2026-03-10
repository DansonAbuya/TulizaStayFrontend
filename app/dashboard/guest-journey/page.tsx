'use client';

import { useState, useMemo } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useGuestJourney, JourneyEventType } from '@/hooks/use-guest-journey';
import { GuestJourneyTimeline } from '@/components/guest/guest-journey-timeline';
import {
  Search,
  Filter,
  Download,
  Calendar,
  User,
  LogIn,
  LogOut,
  Wrench,
  CreditCard,
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function GuestJourneyPage() {
  const { events: allEvents } = useGuestJourney();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<JourneyEventType | 'all'>('all');
  const [dateRange, setDateRange] = useState('all'); // 'all', 'today', 'week', 'month'

  // Guest data for display
  const guestMap: Record<string, { name: string; email: string }> = {
    '1': { name: 'Sarah Johnson', email: 'sarah.j@email.com' },
    '2': { name: 'Michael Chen', email: 'michael.chen@email.com' },
    '3': { name: 'Emma Williams', email: 'emma.w@email.com' },
  };

  // Filter events based on search and filters
  const filteredEvents = useMemo(() => {
    let filtered = [...allEvents];

    // Filter by type
    if (filterType !== 'all') {
      filtered = filtered.filter((e) => e.type === filterType);
    }

    // Filter by date range
    const now = new Date();
    if (dateRange !== 'all') {
      const eventDate = new Date(filtered[0]?.timestamp || now);
      const diffTime = now.getTime() - eventDate.getTime();
      const diffDays = diffTime / (1000 * 60 * 60 * 24);

      filtered = filtered.filter((e) => {
        const eDate = new Date(e.timestamp);
        const eDiff = now.getTime() - eDate.getTime();
        const eDays = eDiff / (1000 * 60 * 60 * 24);

        switch (dateRange) {
          case 'today':
            return eDays < 1;
          case 'week':
            return eDays < 7;
          case 'month':
            return eDays < 30;
          default:
            return true;
        }
      });
    }

    // Filter by search term
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter((e) => {
        const guest = guestMap[e.guestId];
        return (
          e.description.toLowerCase().includes(term) ||
          e.reservationId.toLowerCase().includes(term) ||
          (guest && (guest.name.toLowerCase().includes(term) || guest.email.toLowerCase().includes(term)))
        );
      });
    }

    return filtered;
  }, [allEvents, filterType, dateRange, searchTerm]);

  // Statistics
  const stats = useMemo(() => {
    return {
      totalEvents: allEvents.length,
      checkIns: allEvents.filter((e) => e.type === 'check-in').length,
      checkOuts: allEvents.filter((e) => e.type === 'check-out').length,
      services: allEvents.filter((e) => e.type === 'service').length,
      payments: allEvents.filter((e) => e.type === 'payment').length,
      totalPayments: allEvents
        .filter((e) => e.type === 'payment' && e.amount)
        .reduce((sum, e) => sum + (e.amount || 0), 0),
    };
  }, [allEvents]);

  const getEventIcon = (type: JourneyEventType) => {
    switch (type) {
      case 'check-in':
        return <LogIn className="w-4 h-4" />;
      case 'check-out':
        return <LogOut className="w-4 h-4" />;
      case 'service':
        return <Wrench className="w-4 h-4" />;
      case 'payment':
        return <CreditCard className="w-4 h-4" />;
      default:
        return <User className="w-4 h-4" />;
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Guest Journey Tracking</h1>
            <p className="text-muted-foreground mt-2">
              Monitor all guest interactions and activities
            </p>
          </div>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </Button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Card className="p-4">
            <p className="text-sm text-muted-foreground mb-1">Total Events</p>
            <p className="text-2xl font-bold text-primary">{stats.totalEvents}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground mb-1">Check-ins</p>
            <p className="text-2xl font-bold text-blue-600">{stats.checkIns}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground mb-1">Check-outs</p>
            <p className="text-2xl font-bold text-orange-600">{stats.checkOuts}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground mb-1">Services</p>
            <p className="text-2xl font-bold text-green-600">{stats.services}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground mb-1">Total Payments</p>
            <p className="text-2xl font-bold text-emerald-600">
              ${stats.totalPayments.toFixed(2)}
            </p>
          </Card>
        </div>

        {/* Filters */}
        <Card className="p-4">
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filters
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by guest name, email, or reservation ID..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Event Type Filter */}
              <Select value={filterType} onValueChange={(value: any) => setFilterType(value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Event Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Events</SelectItem>
                  <SelectItem value="check-in">Check-in</SelectItem>
                  <SelectItem value="check-out">Check-out</SelectItem>
                  <SelectItem value="activity">Activity</SelectItem>
                  <SelectItem value="service">Service</SelectItem>
                  <SelectItem value="payment">Payment</SelectItem>
                  <SelectItem value="interaction">Interaction</SelectItem>
                </SelectContent>
              </Select>

              {/* Date Range Filter */}
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger>
                  <SelectValue placeholder="Date Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Events Timeline */}
        <Card className="p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-foreground">
              Events ({filteredEvents.length})
            </h3>
          </div>

          {filteredEvents.length > 0 ? (
            <div className="space-y-4">
              {filteredEvents.map((event, index) => {
                const guest = guestMap[event.guestId];
                const eventDate = new Date(event.timestamp);
                const timeString = eventDate.toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: true,
                });
                const dateString = eventDate.toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                });

                return (
                  <div key={event.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="flex-shrink-0 mt-1">{getEventIcon(event.type)}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Badge variant="outline">{event.type}</Badge>
                            <Badge variant="secondary" className="text-xs">
                              {event.category}
                            </Badge>
                          </div>
                          <p className="text-sm font-medium text-foreground mt-2">{event.description}</p>
                          {guest && (
                            <p className="text-xs text-muted-foreground mt-1">
                              Guest: {guest.name} ({guest.email})
                            </p>
                          )}
                          {event.notes && (
                            <p className="text-xs text-muted-foreground italic mt-1">
                              {event.notes}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2 text-xs text-muted-foreground whitespace-nowrap">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{dateString}</span>
                        </div>
                        <span>{timeString}</span>
                        {event.amount !== undefined && (
                          <p className="font-semibold text-foreground">
                            ${event.amount.toFixed(2)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No events match your filters</p>
            </div>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
}
