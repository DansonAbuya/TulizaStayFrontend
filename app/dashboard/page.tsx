'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/app/contexts/auth-context';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { NewReservationModal } from '@/components/modals/new-reservation-modal';
import { AddPropertyModal } from '@/components/modals/add-property-modal';
import { RegisterGuestModal } from '@/components/modals/register-guest-modal';
import { ReportIssueModal } from '@/components/modals/report-issue-modal';
import { hasPermission } from '@/app/lib/rbac';
import { api } from '@/app/lib/api-client';
import {
  Building2,
  Calendar,
  DollarSign,
  Users,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

interface MetricCard {
  label: string;
  value: string;
  trend: string;
  icon: any;
  color: string;
}

interface RevenuePoint {
  label: string;
  revenue: number;
  occupancy: number;
}

interface PropertySlice {
  name: string;
  value: number;
  fill: string;
}

interface DashboardTask {
  id: string | number;
  title: string;
  status: string;
  priority: string;
}

export default function DashboardPage() {
  const { user, isInitialized, tenantId } = useAuth();
  const router = useRouter();
  const [showReservationModal, setShowReservationModal] = useState(false);
  const [showPropertyModal, setShowPropertyModal] = useState(false);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [overviewMetrics, setOverviewMetrics] = useState<MetricCard[] | null>(null);
  const [revenueData, setRevenueData] = useState<RevenuePoint[]>([]);
  const [propertyMetrics, setPropertyMetrics] = useState<PropertySlice[]>([]);
  const [recentTasks, setRecentTasks] = useState<DashboardTask[]>([]);
  const [loadingOverview, setLoadingOverview] = useState(false);
  const [overviewError, setOverviewError] = useState<string | null>(null);

  useEffect(() => {
    if (!isInitialized || !user || !tenantId) return;

    const loadOverview = async () => {
      setLoadingOverview(true);
      setOverviewError(null);
      try {
        const [propertiesPage, reservationsPage, guestsPage, paymentsPage, tasksPage, occReport, revReport] =
          await Promise.all([
            api.properties.list({ tenantId: tenantId ?? undefined, page: 0, size: 1 }) as any,
            api.reservations.list({ tenantId: tenantId ?? undefined, page: 0, size: 1 }) as any,
            api.guests.list({ tenantId: tenantId ?? undefined, page: 0, size: 1 }) as any,
            api.payments.list({ tenantId: tenantId ?? undefined, page: 0, size: 100 }) as any,
            api.tasks.list({ tenantId: tenantId ?? undefined, page: 0, size: 5 }) as any,
            api.reports.occupancy(tenantId as string, '', '') as any,
            api.reports.revenue(tenantId as string, '', '') as any,
          ]);

        const totalProperties = propertiesPage?.totalElements ?? 0;
        const totalReservations = reservationsPage?.totalElements ?? 0;
        const totalGuests = guestsPage?.totalElements ?? 0;
        const payments = paymentsPage?.content ?? [];
        const paidRevenue = payments
          .filter((p: any) => p.status === 'paid')
          .reduce((sum: number, p: any) => sum + Number(p.amount ?? 0), 0);

        const metrics: MetricCard[] = [
          {
            label: 'Total Properties',
            value: totalProperties.toString(),
            icon: Building2,
            trend: '',
            color: 'bg-primary/10',
          },
          {
            label: 'Active Reservations',
            value: totalReservations.toString(),
            icon: Calendar,
            trend: '',
            color: 'bg-accent/10',
          },
          {
            label: 'Revenue (paid)',
            value: `$${paidRevenue.toLocaleString()}`,
            icon: DollarSign,
            trend: '',
            color: 'bg-secondary/10',
          },
          {
            label: 'Guests',
            value: totalGuests.toString(),
            icon: Users,
            trend: '',
            color: 'bg-primary/10',
          },
        ];
        setOverviewMetrics(metrics);

        const occupancyRate = Number(occReport?.occupancyRate ?? 0);
        const periodRevenue = Number(revReport?.periodRevenue ?? paidRevenue ?? 0);
        setRevenueData([
          { label: 'Current', revenue: periodRevenue, occupancy: Math.round(occupancyRate * 100) },
        ]);

        const propsContent = propertiesPage?.content ?? [];
        const colors = ['#35803c', '#9d7e4d', '#f59e0b', '#0ea5e9', '#6366f1'];
        const propSlices: PropertySlice[] = propsContent.map((p: any, idx: number) => ({
          name: p.name ?? `Property ${p.id}`,
          value: 1,
          fill: colors[idx % colors.length],
        }));
        setPropertyMetrics(propSlices);

        const tasksContent = tasksPage?.content ?? [];
        const mappedTasks: DashboardTask[] = tasksContent.map((t: any) => ({
          id: t.id,
          title: t.title ?? t.taskType ?? 'Task',
          status: (t.status ?? '').toLowerCase(),
          priority: (t.priority ?? 'medium').toLowerCase(),
        }));
        setRecentTasks(mappedTasks);
      } catch (e) {
        setOverviewError((e as Error).message || 'Failed to load dashboard overview');
        setOverviewMetrics(null);
        setRevenueData([]);
        setPropertyMetrics([]);
        setRecentTasks([]);
      } finally {
        setLoadingOverview(false);
      }
    };

    loadOverview();
  }, [isInitialized, user, tenantId]);

  return (
    <DashboardLayout>
      <div className="p-4 md:p-8 space-y-6 md:space-y-8">
        {/* Welcome Header */}
        <div className="min-w-0">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground text-balance">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-sm md:text-base text-muted-foreground mt-2">
            Here's your property management dashboard
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {loadingOverview && !overviewMetrics && (
            <Card className="p-6 flex items-center justify-center">
              <p className="text-sm text-muted-foreground">Loading overview...</p>
            </Card>
          )}
          {!loadingOverview && overviewMetrics && overviewMetrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <Card key={metric.label} className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      {metric.label}
                    </p>
                    <p className="text-3xl font-bold text-foreground">
                      {metric.value}
                    </p>
                    <p className="text-xs text-primary mt-3 font-medium">
                      {metric.trend}
                    </p>
                  </div>
                  <div className={`${metric.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {overviewError && (
          <p className="text-sm text-destructive">
            We could not load your dashboard overview. Please try again later.
          </p>
        )}

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Revenue Chart */}
          <Card className="lg:col-span-2 p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground">
                Revenue & Occupancy Trend
              </h2>
              <p className="text-sm text-muted-foreground">Last 6 months</p>
            </div>
            {revenueData.length === 0 ? (
              <p className="text-sm text-muted-foreground">No analytics data available yet.</p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="label" stroke="var(--color-muted-foreground)" />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--color-card)',
                      border: '1px solid var(--color-border)',
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="var(--color-primary)"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="occupancy"
                    stroke="var(--color-accent)"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </Card>

          {/* Property Distribution */}
          <Card className="p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground">
                Revenue by Property
              </h2>
              <p className="text-sm text-muted-foreground">This month</p>
            </div>
            {propertyMetrics.length === 0 ? (
              <p className="text-sm text-muted-foreground">No properties available yet.</p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={propertyMetrics}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {propertyMetrics.map((entry) => (
                      <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--color-card)',
                      border: '1px solid var(--color-border)',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </Card>
        </div>

        {/* Recent Tasks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-foreground">Recent Tasks</h2>
                <p className="text-sm text-muted-foreground">Pending operations</p>
              </div>
              <Button variant="outline" size="sm">
                View All
              </Button>
            </div>
            {recentTasks.length === 0 ? (
              <p className="text-sm text-muted-foreground">No recent tasks yet.</p>
            ) : (
              <div className="space-y-3">
                {recentTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-start gap-3 p-3 rounded-lg border border-border hover:bg-card/50 transition-colors"
                  >
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        task.status === 'pending'
                          ? 'bg-accent'
                          : task.status === 'in-progress'
                            ? 'bg-primary'
                            : 'bg-green-500'
                      }`}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {task.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {task.priority} priority • {task.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Quick Actions */}
          <Card className="p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground">Quick Actions</h2>
              <p className="text-sm text-muted-foreground">Common operations</p>
            </div>
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => setShowReservationModal(true)}
              >
                <Calendar className="w-4 h-4 mr-2" />
                New Reservation
              </Button>

              {user && hasPermission(user.role, 'manage_properties') && (
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => setShowPropertyModal(true)}
                >
                  <Building2 className="w-4 h-4 mr-2" />
                  Add Property
                </Button>
              )}

              {user && hasPermission(user.role, 'manage_guests') && (
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => setShowGuestModal(true)}
                >
                  <Users className="w-4 h-4 mr-2" />
                  Register Guest
                </Button>
              )}

              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => setShowIssueModal(true)}
              >
                <AlertCircle className="w-4 h-4 mr-2" />
                Report Issue
              </Button>
            </div>
          </Card>
        </div>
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
      <RegisterGuestModal
        open={showGuestModal}
        onOpenChange={setShowGuestModal}
      />
      <ReportIssueModal
        open={showIssueModal}
        onOpenChange={setShowIssueModal}
      />
    </DashboardLayout>
  );
}
