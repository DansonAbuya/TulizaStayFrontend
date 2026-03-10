'use client';

import { useAuth } from '@/app/contexts/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ReportIssueModal } from '@/components/modals/report-issue-modal';
import {
  Calendar,
  Users,
  AlertCircle,
  CheckCircle,
  Clock,
  AlertTriangle,
} from 'lucide-react';

const staffMetrics = [
  {
    label: 'Today Check-ins',
    value: '5',
    icon: Calendar,
    color: 'bg-primary/10',
  },
  {
    label: 'Active Guests',
    value: '23',
    icon: Users,
    color: 'bg-accent/10',
  },
  {
    label: 'Pending Tasks',
    value: '8',
    icon: Clock,
    color: 'bg-secondary/10',
  },
  {
    label: 'Urgent Issues',
    value: '2',
    icon: AlertTriangle,
    color: 'bg-destructive/10',
  },
];

const todayCheckIns = [
  {
    id: 1,
    guestName: 'John Smith',
    property: 'Beachfront Villa',
    checkInTime: '3:00 PM',
    status: 'arrived',
    room: '301',
  },
  {
    id: 2,
    guestName: 'Sarah Johnson',
    property: 'Mountain Cottage',
    checkInTime: '4:30 PM',
    status: 'pending',
    room: '205',
  },
  {
    id: 3,
    guestName: 'Michael Brown',
    property: 'Urban Apartment',
    checkInTime: '6:00 PM',
    status: 'pending',
    room: '102',
  },
  {
    id: 4,
    guestName: 'Emily Davis',
    property: 'Garden House',
    checkInTime: '7:00 PM',
    status: 'pending',
    room: '204',
  },
  {
    id: 5,
    guestName: 'Robert Wilson',
    property: 'Seaside Cottage',
    checkInTime: '8:30 PM',
    status: 'pending',
    room: '401',
  },
];

const assignedTasks = [
  {
    id: 1,
    title: 'Cleaning - Suite 301',
    property: 'Beachfront Villa',
    priority: 'high',
    status: 'pending',
    assignedBy: 'Manager',
  },
  {
    id: 2,
    title: 'Maintenance Check - Pool',
    property: 'Garden House',
    priority: 'medium',
    status: 'in-progress',
    assignedBy: 'Manager',
  },
  {
    id: 3,
    title: 'Linen Change - Suite 205',
    property: 'Mountain Cottage',
    priority: 'low',
    status: 'completed',
    assignedBy: 'Supervisor',
  },
  {
    id: 4,
    title: 'Guest Welcome Setup',
    property: 'Urban Apartment',
    priority: 'high',
    status: 'pending',
    assignedBy: 'Manager',
  },
  {
    id: 5,
    title: 'Toilet Repair - Bathroom 2',
    property: 'Seaside Cottage',
    priority: 'high',
    status: 'pending',
    assignedBy: 'Supervisor',
  },
];

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high':
      return 'bg-red-100 text-red-700';
    case 'medium':
      return 'bg-yellow-100 text-yellow-700';
    case 'low':
      return 'bg-green-100 text-green-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'completed':
      return <CheckCircle className="w-4 h-4 text-green-600" />;
    case 'in-progress':
      return <Clock className="w-4 h-4 text-blue-600" />;
    default:
      return <AlertCircle className="w-4 h-4 text-gray-400" />;
  }
};

export default function StaffDashboard() {
  const { user, isInitialized } = useAuth();
  const router = useRouter();
  const [showIssueModal, setShowIssueModal] = useState(false);

  useEffect(() => {
    if (!isInitialized) return;

    // Redirect if not authenticated or not staff
    const staffRoles = ['receptionist', 'housekeeping', 'maintenance', 'finance', 'security'];
    if (!user || !staffRoles.includes(user.role)) {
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

  const staffRoles = ['receptionist', 'housekeeping', 'maintenance', 'finance', 'security'];
  if (!user || !staffRoles.includes(user.role)) {
    return null;
  }

  // Get role-specific title
  const getRoleTitle = (role: string) => {
    const titles: Record<string, string> = {
      receptionist: 'Reception Staff',
      housekeeping: 'Housekeeping Staff',
      maintenance: 'Maintenance Staff',
      finance: 'Finance Staff',
      security: 'Security Staff',
    };
    return titles[role] || 'Staff';
  };

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            {getRoleTitle(user.role)} Dashboard
          </h1>
          <p className="text-muted-foreground mt-2">
            {user.role === 'receptionist' && 'Manage reservations and guest check-ins'}
            {user.role === 'housekeeping' && 'Track cleaning tasks and room preparation'}
            {user.role === 'maintenance' && 'Manage maintenance requests and repairs'}
            {user.role === 'finance' && 'Monitor payments and financial operations'}
            {user.role === 'security' && 'Track guest activities and security updates'}
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-3">
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
            onClick={() => setShowIssueModal(true)}
          >
            <AlertCircle className="w-4 h-4" />
            Report Issue
          </Button>
        </div>

        {/* Metrics - Show relevant metrics based on role */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {staffMetrics
            .filter((metric) => {
              // Only show check-ins for receptionist
              if (metric.label === 'Today Check-ins' && user.role !== 'receptionist') return false;
              return true;
            })
            .map((metric) => {
              const Icon = metric.icon;
              return (
                <Card key={metric.label} className="p-4">
                  <div className={`${metric.color} w-10 h-10 rounded-lg flex items-center justify-center mb-3`}>
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                  <p className="text-2xl font-bold text-foreground mt-1">{metric.value}</p>
                </Card>
              );
            })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Today's Check-ins - Reception only */}
          {user.role === 'receptionist' && (
          <Card className="p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground">Today's Check-ins</h2>
              <p className="text-sm text-muted-foreground">Guests arriving today</p>
            </div>
            <div className="space-y-3">
              {todayCheckIns.map((checkIn) => (
                <div
                  key={checkIn.id}
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted/80 transition"
                >
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{checkIn.guestName}</p>
                    <p className="text-xs text-muted-foreground">
                      {checkIn.property} • Room {checkIn.room}
                    </p>
                    <p className="text-xs text-accent mt-1">{checkIn.checkInTime}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      checkIn.status === 'arrived'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {checkIn.status}
                  </span>
                </div>
              ))}
            </div>
          </Card>
          )}

          {/* Assigned Tasks */}
          <Card className="p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground">Assigned Tasks</h2>
              <p className="text-sm text-muted-foreground">Your work queue</p>
            </div>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {assignedTasks.map((task) => (
                <div
                  key={task.id}
                  className="p-3 bg-muted/50 rounded-lg border-l-4 border-primary hover:bg-muted/80 transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(task.status)}
                        <p className="font-medium text-foreground text-sm">{task.title}</p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{task.property}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-medium whitespace-nowrap ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Messages / Updates */}
        <Card className="p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-foreground">Important Updates</h2>
            <p className="text-sm text-muted-foreground">Messages from management</p>
          </div>
          <div className="space-y-3">
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="font-medium text-yellow-900">Maintenance Alert</p>
              <p className="text-sm text-yellow-800 mt-1">
                Plumbing issue reported in Suite 401. Please avoid bookings until repaired.
              </p>
              <p className="text-xs text-yellow-600 mt-2">Posted 2 hours ago</p>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="font-medium text-blue-900">Schedule Change</p>
              <p className="text-sm text-blue-800 mt-1">
                Extended hours this weekend. Please confirm your availability.
              </p>
              <p className="text-xs text-blue-600 mt-2">Posted 4 hours ago</p>
            </div>
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="font-medium text-green-900">Guest Appreciation</p>
              <p className="text-sm text-green-800 mt-1">
                Great work on the 5-star reviews this week! Keep up the excellent service.
              </p>
              <p className="text-xs text-green-600 mt-2">Posted 1 day ago</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Modals */}
      <ReportIssueModal
        open={showIssueModal}
        onOpenChange={setShowIssueModal}
      />
    </DashboardLayout>
  );
}
