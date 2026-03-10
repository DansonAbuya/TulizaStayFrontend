'use client';

import { useAuth } from '@/app/contexts/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { api } from '@/app/lib/api-client';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  Users,
  Building2,
  AlertCircle,
  TrendingUp,
  Shield,
  Settings,
} from 'lucide-react';

interface AdminMetric {
  label: string;
  value: string;
  trend: string;
  icon: any;
  color: string;
}

interface RevenuePoint {
  label: string;
  revenue: number;
  users: number;
}

export default function AdminDashboard() {
  const { user, isInitialized, tenantId } = useAuth();
  const router = useRouter();
  const [metrics, setMetrics] = useState<AdminMetric[] | null>(null);
  const [chartData, setChartData] = useState<RevenuePoint[]>([]);
  const [loadingMetrics, setLoadingMetrics] = useState(false);
  const [metricsError, setMetricsError] = useState<string | null>(null);

  useEffect(() => {
    if (!isInitialized) return;

    // Redirect if not authenticated or not admin
    if (!user || user.role !== 'admin') {
      router.push('/login');
    }
  }, [user, isInitialized, router]);

  useEffect(() => {
    if (!isInitialized || !user || user.role !== 'admin' || !tenantId) return;

    const load = async () => {
      setLoadingMetrics(true);
      setMetricsError(null);
      try {
        const [usersPage, propertiesPage, paymentsPage, revenueReport] = await Promise.all([
          api.users.list({ page: 0, size: 1 }) as any,
          api.properties.list({ tenantId: tenantId ?? undefined, page: 0, size: 1 }) as any,
          api.payments.list({ tenantId: tenantId ?? undefined, page: 0, size: 100 }) as any,
          api.reports.revenue(tenantId as string, '', '') as any,
        ]);

        const totalUsers = usersPage?.totalElements ?? 0;
        const totalProperties = propertiesPage?.totalElements ?? 0;
        const payments = paymentsPage?.content ?? [];
        const totalRevenue = payments
          .filter((p: any) => p.status === 'paid')
          .reduce((sum: number, p: any) => sum + Number(p.amount ?? 0), 0);

        const metricsData: AdminMetric[] = [
          {
            label: 'Total Users',
            value: totalUsers.toString(),
            icon: Users,
            trend: '',
            color: 'bg-primary/10',
          },
          {
            label: 'Active Properties',
            value: totalProperties.toString(),
            icon: Building2,
            trend: '',
            color: 'bg-accent/10',
          },
          {
            label: 'System Alerts',
            value: '0',
            icon: AlertCircle,
            trend: 'No alerts',
            color: 'bg-destructive/10',
          },
          {
            label: 'Tenant Revenue (paid)',
            value: `$${totalRevenue.toLocaleString()}`,
            icon: TrendingUp,
            trend: '',
            color: 'bg-secondary/10',
          },
        ];

        setMetrics(metricsData);

        const periodRevenue = Number(revenueReport?.periodRevenue ?? totalRevenue ?? 0);
        setChartData([
          {
            label: 'Current',
            revenue: periodRevenue,
            users: totalUsers,
          },
        ]);
      } catch (e) {
        setMetricsError((e as Error).message || 'Failed to load admin metrics');
        setMetrics(null);
        setChartData([]);
      } finally {
        setLoadingMetrics(false);
      }
    };

    load();
  }, [isInitialized, user, tenantId]);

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

  if (!user || user.role !== 'admin') {
    return null;
  }

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Tenant Administration
          </h1>
          <p className="text-muted-foreground mt-2">
            Overview for your TulizaStay account.
          </p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {loadingMetrics && !metrics && (
            <Card className="p-4 flex items-center justify-center">
              <p className="text-sm text-muted-foreground">Loading metrics...</p>
            </Card>
          )}
          {!loadingMetrics && metrics && metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <Card key={metric.label} className="p-4">
                <div className={`${metric.color} w-10 h-10 rounded-lg flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">{metric.label}</p>
                <p className="text-2xl font-bold text-foreground mt-1">{metric.value}</p>
                {metric.trend && (
                  <p className="text-xs text-accent mt-2">{metric.trend}</p>
                )}
              </Card>
            );
          })}
        </div>

        {metricsError && (
          <p className="text-sm text-destructive">
            We could not load your dashboard summary. Please try again later.
          </p>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue & Users Chart */}
          <Card className="p-6 lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground">Tenant Revenue & Users</h2>
              <p className="text-sm text-muted-foreground">Current summary for this tenant</p>
            </div>
            {chartData.length === 0 ? (
              <p className="text-sm text-muted-foreground">No analytics data available yet.</p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="label" stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      border: '1px solid var(--border)',
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="var(--primary)"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="users"
                    stroke="var(--accent)"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </Card>

          {/* Admin Controls */}
          <Card className="p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground">Admin Controls</h2>
              <p className="text-sm text-muted-foreground">System management</p>
            </div>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Shield className="w-4 h-4" />
                User Management
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2">
                <Settings className="w-4 h-4" />
                System Settings
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2">
                <AlertCircle className="w-4 h-4" />
                View Alerts
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2">
                <TrendingUp className="w-4 h-4" />
                Analytics
              </Button>
            </div>
          </Card>
        </div>

        {/* System Status */}
        <Card className="p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-foreground">System Status</h2>
            <p className="text-sm text-muted-foreground">Platform health and alerts</p>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div>
                <p className="font-medium text-foreground">Database Status</p>
                <p className="text-sm text-muted-foreground">Production server</p>
              </div>
              <div className="w-3 h-3 bg-green-500 rounded-full" />
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div>
                <p className="font-medium text-foreground">API Response Time</p>
                <p className="text-sm text-muted-foreground">Average: 124ms</p>
              </div>
              <div className="w-3 h-3 bg-green-500 rounded-full" />
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div>
                <p className="font-medium text-foreground">Email Service</p>
                <p className="text-sm text-muted-foreground">SendGrid integration</p>
              </div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full" />
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div>
                <p className="font-medium text-foreground">Payment Gateway</p>
                <p className="text-sm text-muted-foreground">Stripe connected</p>
              </div>
              <div className="w-3 h-3 bg-green-500 rounded-full" />
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
