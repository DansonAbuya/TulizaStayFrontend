'use client';

import { useAuth } from '@/app/contexts/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { NewReservationModal } from '@/components/modals/new-reservation-modal';
import { AddPropertyModal } from '@/components/modals/add-property-modal';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  Building2,
  Calendar,
  DollarSign,
  Users,
  TrendingUp,
  AlertCircle,
  Plus,
} from 'lucide-react';

const revenueData = [
  { month: 'Jan', revenue: 4000, occupancy: 65 },
  { month: 'Feb', revenue: 3000, occupancy: 58 },
  { month: 'Mar', revenue: 5000, occupancy: 72 },
  { month: 'Apr', revenue: 4500, occupancy: 68 },
  { month: 'May', revenue: 6000, occupancy: 85 },
  { month: 'Jun', revenue: 7000, occupancy: 92 },
];

const propertyMetrics = [
  { name: 'Property 1', value: 35, fill: '#35803c' },
  { name: 'Property 2', value: 25, fill: '#9d7e4d' },
  { name: 'Property 3', value: 40, fill: '#f59e0b' },
];

const ownerMetrics = [
  {
    label: 'Total Properties',
    value: '12',
    icon: Building2,
    trend: '+2 this month',
    color: 'bg-primary/10',
  },
  {
    label: 'Active Reservations',
    value: '28',
    icon: Calendar,
    trend: '+8 bookings',
    color: 'bg-accent/10',
  },
  {
    label: 'Monthly Revenue',
    value: '$24,500',
    icon: DollarSign,
    trend: '+12% vs last month',
    color: 'bg-secondary/10',
  },
  {
    label: 'Occupancy Rate',
    value: '78%',
    icon: TrendingUp,
    trend: '+5% vs last month',
    color: 'bg-primary/10',
  },
];

const upcomingReservations = [
  {
    id: 1,
    guestName: 'John Smith',
    property: 'Beachfront Villa',
    checkIn: 'Mar 15',
    checkOut: 'Mar 18',
    status: 'confirmed',
  },
  {
    id: 2,
    guestName: 'Sarah Johnson',
    property: 'Mountain Cottage',
    checkIn: 'Mar 20',
    checkOut: 'Mar 27',
    status: 'pending',
  },
  {
    id: 3,
    guestName: 'Michael Brown',
    property: 'Urban Apartment',
    checkIn: 'Mar 25',
    checkOut: 'Mar 28',
    status: 'confirmed',
  },
];

export default function OwnerDashboard() {
  const { user, isInitialized } = useAuth();
  const router = useRouter();
  const [showReservationModal, setShowReservationModal] = useState(false);
  const [showPropertyModal, setShowPropertyModal] = useState(false);

  useEffect(() => {
    if (!isInitialized) return;

    // Redirect if not authenticated or not owner
    if (!user || user.role !== 'owner') {
      router.push('/login');
    }
  }, [user, isInitialized, router]);

  // Show loading state while auth is initializing
  if (!isInitialized) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
            <p className="text-muted-foreground">Loading...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!user || user.role !== 'owner') {
    return null;
  }

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Property Owner Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Manage your properties and reservations
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-3">
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
            onClick={() => setShowReservationModal(true)}
          >
            <Calendar className="w-4 h-4" />
            New Reservation
          </Button>
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
            onClick={() => setShowPropertyModal(true)}
          >
            <Plus className="w-4 h-4" />
            Add Property
          </Button>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {ownerMetrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <Card key={metric.label} className="p-4">
                <div className={`${metric.color} w-10 h-10 rounded-lg flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">{metric.label}</p>
                <p className="text-2xl font-bold text-foreground mt-1">{metric.value}</p>
                <p className="text-xs text-accent mt-2">{metric.trend}</p>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue & Occupancy Chart */}
          <Card className="p-6 lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground">Revenue & Occupancy</h2>
              <p className="text-sm text-muted-foreground">Last 6 months performance</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                  }}
                />
                <Legend />
                <Bar dataKey="revenue" fill="var(--primary)" />
                <Bar dataKey="occupancy" fill="var(--accent)" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Property Distribution */}
          <Card className="p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground">Property Revenue</h2>
              <p className="text-sm text-muted-foreground">Distribution by property</p>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={propertyMetrics}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: $${value}K`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {propertyMetrics.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Financial Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100">
            <p className="text-sm text-muted-foreground mb-1">Total Earnings</p>
            <p className="text-3xl font-bold text-green-700">$145,200</p>
            <p className="text-xs text-muted-foreground mt-2">Year to date</p>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100">
            <p className="text-sm text-muted-foreground mb-1">Pending Payouts</p>
            <p className="text-3xl font-bold text-blue-700">$8,500</p>
            <p className="text-xs text-muted-foreground mt-2">Will be processed soon</p>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100">
            <p className="text-sm text-muted-foreground mb-1">Outstanding Balance</p>
            <p className="text-3xl font-bold text-purple-700">$2,350</p>
            <p className="text-xs text-muted-foreground mt-2">Awaiting guest payment</p>
          </Card>
        </div>

        {/* Upcoming Reservations */}
        <Card className="p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-foreground">Upcoming Reservations</h2>
            <p className="text-sm text-muted-foreground">Next 30 days</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Guest</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Property</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Check-in</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Check-out</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {upcomingReservations.map((reservation) => (
                  <tr key={reservation.id} className="border-b border-border hover:bg-muted/50">
                    <td className="py-3 px-4 text-foreground">{reservation.guestName}</td>
                    <td className="py-3 px-4 text-foreground">{reservation.property}</td>
                    <td className="py-3 px-4 text-muted-foreground">{reservation.checkIn}</td>
                    <td className="py-3 px-4 text-muted-foreground">{reservation.checkOut}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          reservation.status === 'confirmed'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {reservation.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Modals */}
      <NewReservationModal
        open={showReservationModal}
        onOpenChange={setShowReservationModal}
      />
      <AddPropertyModal
        open={showPropertyModal}
        onOpenChange={setShowPropertyModal}
      />
    </DashboardLayout>
  );
}
