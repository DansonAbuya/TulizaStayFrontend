'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/app/contexts/auth-context';
import { api } from '@/app/lib/api-client';
import { Spinner } from '@/components/ui/spinner';
import {
  Plus,
  Search,
  Mail,
  Phone,
  MapPin,
  Star,
  MoreVertical,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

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

export default function GuestsPage() {
  const router = useRouter();
  const { tenantId } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [guests, setGuests] = useState<Guest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchGuests = async () => {
      try {
        setError('');
        const res = await api.guests.list({ tenantId: tenantId ?? undefined, page: 0, size: 100 });
        const list = (res.content || []).map((g: { id: number; name: string; email?: string; phone?: string; flagged?: boolean }) => ({
          id: String(g.id),
          name: g.name,
          email: g.email || '—',
          phone: g.phone || '—',
          location: '—',
          totalStays: 0,
          totalSpent: 0,
          rating: 0,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${g.id}`,
          status: g.flagged ? 'inactive' : 'active',
        }));
        setGuests(list);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load guests');
        setGuests([]);
      } finally {
        setLoading(false);
      }
    };
    if (tenantId) fetchGuests();
    else setLoading(false);
  }, [tenantId]);

  const filteredGuests = guests.filter((g) =>
    g.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-4 md:p-8 flex items-center justify-center min-h-[200px]">
          <Spinner className="w-8 h-8" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      {error && (
        <div className="p-3 bg-destructive/10 text-destructive rounded-lg mx-4 md:mx-8">{error}</div>
      )}
      <div className="p-4 md:p-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Guests</h1>
            <p className="text-sm md:text-base text-muted-foreground mt-2">
              Manage all guest profiles and communication
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 w-full md:w-auto flex-shrink-0">
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Guest</span>
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 md:w-5 h-4 md:h-5 text-muted-foreground" />
          <Input
            placeholder="Search guests..."
            className="pl-10 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Guests List */}
        {filteredGuests.length === 0 ? (
          <p className="text-sm text-muted-foreground">No guests found yet.</p>
        ) : (
        <div className="space-y-3">
          {filteredGuests.map((guest) => (
            <Card 
              key={guest.id} 
              className="p-3 md:p-4 hover:shadow-md hover:border-primary/50 transition-all cursor-pointer"
              onClick={() => router.push(`/dashboard/guests/${guest.id}`)}
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4 md:justify-between">
                {/* Guest Info */}
                <div className="flex items-start gap-4 flex-1">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={guest.avatar} alt={guest.name} />
                    <AvatarFallback>{guest.name.charAt(0)}</AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{guest.name}</h3>
                    <div className="space-y-1 mt-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail className="w-4 h-4" />
                        {guest.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="w-4 h-4" />
                        {guest.phone}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        {guest.location}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6 md:gap-8 py-4 md:py-0 md:border-l md:border-border md:pl-6">
                  <div>
                    <div className="text-lg font-semibold text-primary">
                      {guest.totalStays}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">Stays</div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-foreground">
                      ${guest.totalSpent}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">Total</div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-accent text-accent" />
                      <span className="font-semibold text-foreground">
                        {guest.rating}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">Rating</div>
                  </div>
                </div>

                {/* Status Badge & Actions */}
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded ${
                      guest.status === 'active'
                        ? 'bg-green-500/10 text-green-700'
                        : 'bg-gray-500/10 text-gray-700'
                    }`}
                  >
                    {guest.status}
                  </span>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
        )}

        {filteredGuests.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground mb-4">
              No guests found matching your search
            </p>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
              <Plus className="w-4 h-4" />
              Add First Guest
            </Button>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
