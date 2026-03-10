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
  Send,
  Printer,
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

interface Invoice {
  id: string;
  invoiceNumber: string;
  guest: string;
  reservation: string;
  amount: number;
  issueDate: string;
  dueDate: string;
  status: string;
  paymentMethod?: string;
  paidDate?: string;
}

function invoiceStatusFromBackend(s: string): string {
  const u = (s || '').toUpperCase();
  if (u === 'OPEN') return 'sent';
  if (u === 'PAID') return 'paid';
  if (u === 'PARTIALLY_PAID') return 'sent';
  return u.toLowerCase();
}

export default function InvoicesPage() {
  const { tenantId } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        setError('');
        const res = await api.invoices.list({ tenantId: tenantId ?? undefined, page: 0, size: 100 });
        const list = (res.content || []).map((inv: { id: number; reservationId: number; totalAmount: number; status: string }) => ({
          id: String(inv.id),
          invoiceNumber: `INV-${inv.id}`,
          guest: '—',
          reservation: `RES-${inv.reservationId}`,
          amount: Number(inv.totalAmount),
          issueDate: '—',
          dueDate: '—',
          status: invoiceStatusFromBackend(inv.status),
        }));
        setInvoices(list);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load invoices');
        setInvoices([]);
      } finally {
        setLoading(false);
      }
    };
    if (tenantId) fetchInvoices();
    else setLoading(false);
  }, [tenantId]);

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesSearch =
      invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.guest.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || invoice.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft':
        return 'bg-gray-50 text-gray-700';
      case 'sent':
      case 'open':
        return 'bg-blue-50 text-blue-700';
      case 'paid':
        return 'bg-green-50 text-green-700';
      case 'overdue':
        return 'bg-red-50 text-red-700';
      case 'cancelled':
        return 'bg-gray-50 text-gray-700';
      default:
        return '';
    }
  };

  const totalInvoiced = invoices.reduce((s, i) => s + i.amount, 0);
  const paidTotal = invoices.filter((i) => i.status === 'paid').reduce((s, i) => s + i.amount, 0);
  const pendingInvoices = invoices.filter((i) => i.status !== 'paid' && i.status !== 'cancelled');
  const stats = [
    { label: 'Total Invoiced', value: `$${totalInvoiced.toLocaleString()}`, change: `${invoices.length} invoices` },
    { label: 'Paid', value: `$${paidTotal.toLocaleString()}`, change: `${invoices.filter((i) => i.status === 'paid').length} collected` },
    { label: 'Pending', value: `$${pendingInvoices.reduce((s, i) => s + i.amount, 0).toLocaleString()}`, change: `${pendingInvoices.length} invoices` },
    { label: 'Overdue', value: '—', change: 'Review overdue' },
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
            <h1 className="text-3xl font-bold text-foreground">Invoices</h1>
            <p className="text-muted-foreground mt-2">
              Track and manage all invoices
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
            <Plus className="w-4 h-4" />
            Create Invoice
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="p-4">
              <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
            </Card>
          ))}
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-3 items-start md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by invoice number or guest..."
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
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="sent">Sent</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Invoices Table */}
        <Card className="overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice #</TableHead>
                <TableHead>Guest</TableHead>
                <TableHead className="hidden md:table-cell">Reservation</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="hidden lg:table-cell">Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInvoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                  <TableCell>{invoice.guest}</TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                    {invoice.reservation}
                  </TableCell>
                  <TableCell className="text-right font-semibold">
                    ${invoice.amount}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                    {invoice.dueDate}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded ${getStatusColor(
                        invoice.status
                      )}`}
                    >
                      {invoice.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" title="View">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" title="Print">
                        <Printer className="w-4 h-4" />
                      </Button>
                      {invoice.status !== 'paid' && (
                        <Button variant="ghost" size="sm" title="Send">
                          <Send className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        {filteredInvoices.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground mb-4">
              No invoices found matching your criteria
            </p>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
              <Plus className="w-4 h-4" />
              Create First Invoice
            </Button>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
