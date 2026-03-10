'use client';

import { useState, useEffect } from 'react';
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
  Download,
  Eye,
  CheckCircle,
  Clock,
  AlertCircle,
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface Payment {
  id: string;
  invoiceNumber: string;
  guest: string;
  property: string;
  amount: number;
  date: string;
  status: string;
  method: string;
}

function paymentStatusFromBackend(s: string): string {
  const u = (s || '').toUpperCase();
  if (u === 'CAPTURED' || u === 'PAID') return 'paid';
  if (u === 'PENDING') return 'pending';
  if (u === 'FAILED' || u === 'REFUNDED') return 'overdue';
  return s;
}

export default function PaymentsPage() {
  const { tenantId } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        setError('');
        const res = await api.payments.list({ tenantId: tenantId ?? undefined, page: 0, size: 100 });
        const list = (res.content || []).map((p: { id: number; invoiceId: number; amount: number; status: string }) => ({
          id: String(p.id),
          invoiceNumber: `INV-${p.invoiceId}`,
          guest: '—',
          property: '—',
          amount: Number(p.amount),
          date: '—',
          status: paymentStatusFromBackend(p.status),
          method: '—',
        }));
        setPayments(list);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load payments');
        setPayments([]);
      } finally {
        setLoading(false);
      }
    };
    if (tenantId) fetchPayments();
    else setLoading(false);
  }, [tenantId]);

  const filteredPayments = payments.filter(
    (p) =>
      p.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.guest.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalRevenue = payments.filter((p) => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);
  const pendingCount = payments.filter((p) => p.status === 'pending').length;

  const stats = [
    {
      label: 'Total Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      change: `${payments.filter((p) => p.status === 'paid').length} captured`,
      icon: CheckCircle,
    },
    {
      label: 'Pending Payments',
      value: String(pendingCount),
      change: `${payments.filter((p) => p.status === 'pending').reduce((s, p) => s + p.amount, 0).toLocaleString()} awaiting`,
      icon: Clock,
    },
    {
      label: 'Overdue / Failed',
      value: String(payments.filter((p) => p.status === 'overdue').length),
      change: 'Review failed payments',
      icon: AlertCircle,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'text-green-700 bg-green-50';
      case 'pending':
        return 'text-blue-700 bg-blue-50';
      case 'overdue':
        return 'text-red-700 bg-red-50';
      default:
        return '';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'overdue':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return null;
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
            <h1 className="text-3xl font-bold text-foreground">Payments</h1>
            <p className="text-muted-foreground mt-2">
              Track invoices, payments, and financial transactions
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
            <Plus className="w-4 h-4" />
            Create Invoice
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {stat.value}
                    </p>
                    <p className="text-xs text-primary mt-2">{stat.change}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Search & Export */}
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by guest, invoice, or property..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" className="gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>

        {/* Payments Table */}
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Guest</TableHead>
                <TableHead className="hidden md:table-cell">Property</TableHead>
                <TableHead className="hidden lg:table-cell">Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPayments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell className="font-medium">
                    {payment.invoiceNumber}
                  </TableCell>
                  <TableCell>{payment.guest}</TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                    {payment.property}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                    {payment.date}
                  </TableCell>
                  <TableCell className="text-right font-semibold">
                    ${payment.amount.toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <div
                      className={`flex items-center gap-2 text-xs font-medium px-2 py-1 rounded w-fit ${getStatusColor(
                        payment.status
                      )}`}
                    >
                      {getStatusIcon(payment.status)}
                      <span className="capitalize">{payment.status}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        {filteredPayments.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">
              No payments found matching your search
            </p>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
