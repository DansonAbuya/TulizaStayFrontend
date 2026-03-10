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
  Eye,
  Edit2,
  LogIn,
  LogOut,
  History,
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type StatusKey = 'CONFIRMED' | 'PENDING' | 'CHECKED_IN' | 'COMPLETED' | 'CANCELLED';

interface Reservation {
  id: string;
  guestId: number;
  unitId: number;
  guestName: string;
  property: string;
  checkIn: string;
  checkOut: string;
  status: string;
  totalPrice: number;
}

function normalizeStatus(s: string): string {
  const m: Record<string, string> = {
    CONFIRMED: 'confirmed',
    PENDING: 'pending',
    CHECKED_IN: 'checked-in',
    CHECKED_OUT: 'completed',
    CANCELLED: 'cancelled',
  };
  return m[s] ?? s.toLowerCase();
}

export default function ReservationsPage() {
  const router = useRouter();
  const { tenantId } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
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
          guestId: r.guestId,
          unitId: r.unitId,
          guestName: `Guest #${r.guestId}`,
          property: `Unit #${r.unitId}`,
          checkIn: r.checkIn,
          checkOut: r.checkOut,
          status: normalizeStatus(r.status),
          totalPrice: 0,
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

  const filteredReservations = reservations.filter((r) => {
    const matchesSearch =
      r.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || r.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-blue-50 text-blue-700';
      case 'pending':
        return 'bg-yellow-50 text-yellow-700';
      case 'checked-in':
        return 'bg-green-50 text-green-700';
      case 'completed':
        return 'bg-gray-50 text-gray-700';
      case 'cancelled':
        return 'bg-red-50 text-red-700';
      default:
        return '';
    }
  };

  const statusStats = [
    { label: 'Confirmed', count: reservations.filter((r) => r.status === 'confirmed').length, color: 'text-blue-600' },
    { label: 'Pending', count: reservations.filter((r) => r.status === 'pending').length, color: 'text-yellow-600' },
    { label: 'Checked-in', count: reservations.filter((r) => r.status === 'checked-in').length, color: 'text-green-600' },
    { label: 'Completed', count: reservations.filter((r) => r.status === 'completed').length, color: 'text-gray-600' },
  ];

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
            <h1 className="text-3xl font-bold text-foreground">Reservations</h1>
            <p className="text-muted-foreground mt-2">
              Manage all guest bookings and check-ins
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
            <Plus className="w-4 h-4" />
            New Reservation
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {statusStats.map((stat) => (
            <Card key={stat.label} className="p-4">
              <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.count}</p>
            </Card>
          ))}
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-3 items-start md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by guest name, property, or ID..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full md:w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="checked-in">Checked-in</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Reservations Table */}
        <Card className="overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Guest</TableHead>
                <TableHead className="hidden md:table-cell">Property</TableHead>
                <TableHead className="hidden lg:table-cell">Check-in</TableHead>
                <TableHead className="hidden lg:table-cell">Check-out</TableHead>
                <TableHead>Guests</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReservations.map((reservation) => (
                <TableRow key={reservation.id}>
                  <TableCell className="font-medium text-sm">
                    <Button
                      variant="link"
                      className="p-0"
                      onClick={() => router.push(`/dashboard/reservations/${reservation.id}`)}
                    >
                      {reservation.id}
                    </Button>
                  </TableCell>
                  <TableCell>{reservation.guestName}</TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                    {reservation.property}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                    {reservation.checkIn}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                    {reservation.checkOut}
                  </TableCell>
                  <TableCell className="text-center">—</TableCell>
                  <TableCell className="text-right font-semibold">
                    {reservation.totalPrice > 0 ? `$${reservation.totalPrice}` : '—'}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded ${getStatusColor(
                        reservation.status
                      )}`}
                    >
                      {reservation.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" title="View">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        title="View Journey"
                        onClick={() => router.push('/dashboard/guest-journey')}
                      >
                        <History className="w-4 h-4" />
                      </Button>
                      {reservation.status === 'pending' && (
                        <Button variant="ghost" size="sm" title="Edit">
                          <Edit2 className="w-4 h-4" />
                        </Button>
                      )}
                      {reservation.status === 'confirmed' && (
                        <Button variant="ghost" size="sm" title="Check-in">
                          <LogIn className="w-4 h-4" />
                        </Button>
                      )}
                      {reservation.status === 'checked-in' && (
                        <Button variant="ghost" size="sm" title="Check-out">
                          <LogOut className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        {filteredReservations.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground mb-4">
              No reservations found matching your criteria
            </p>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
              <Plus className="w-4 h-4" />
              Create First Reservation
            </Button>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
