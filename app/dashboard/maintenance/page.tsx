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
  AlertCircle,
  CheckCircle2,
  Clock,
  Wrench,
  ImageIcon,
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
import { Badge } from '@/components/ui/badge';

interface MaintenanceRequest {
  id: string;
  property: string;
  location: string;
  issue: string;
  priority: 'high' | 'medium' | 'low';
  status: string;
  reportedDate: string;
  assignedTo?: string;
  estimatedCost?: number;
  actualCost?: number;
  photos: number;
}

function mapTaskToMaintenance(t: { id: number; taskType: string; status: string }): MaintenanceRequest {
  const statusMap: Record<string, string> = {
    PENDING: 'open',
    IN_PROGRESS: 'in-progress',
    COMPLETED: 'completed',
  };
  return {
    id: `MNT-${t.id}`,
    property: '—',
    location: '—',
    issue: t.taskType?.replace('MAINTENANCE_', '') || 'Maintenance',
    priority: 'medium',
    status: statusMap[t.status?.toUpperCase()] ?? 'open',
    reportedDate: '—',
    photos: 0,
  };
}

export default function MaintenancePage() {
  const { tenantId } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setError('');
        const res = await api.tasks.list({ tenantId: tenantId ?? undefined, page: 0, size: 100 });
        const maintenanceTasks = (res.content || []).filter(
          (t: { taskType?: string }) => (t.taskType || '').toUpperCase().includes('MAINTENANCE')
        );
        setRequests(maintenanceTasks.map(mapTaskToMaintenance));
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load maintenance requests');
        setRequests([]);
      } finally {
        setLoading(false);
      }
    };
    if (tenantId) fetchTasks();
    else setLoading(false);
  }, [tenantId]);

  const stats = [
    { label: 'Open Issues', count: requests.filter((r) => r.status === 'open').length, color: 'text-red-600 bg-red-50' },
    { label: 'In Progress', count: requests.filter((r) => r.status === 'in-progress').length, color: 'text-blue-600 bg-blue-50' },
    { label: 'Completed', count: requests.filter((r) => r.status === 'completed').length, color: 'text-green-600 bg-green-50' },
    { label: 'Total', count: requests.length, color: 'text-purple-600 bg-purple-50' },
  ];

  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.issue.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || request.status === filterStatus;
    const matchesPriority =
      filterPriority === 'all' || request.priority === filterPriority;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-6 md:p-8 flex items-center justify-center min-h-[200px]">
          <Spinner className="w-8 h-8" />
        </div>
      </DashboardLayout>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-red-50 text-red-700';
      case 'assigned':
        return 'bg-yellow-50 text-yellow-700';
      case 'in-progress':
        return 'bg-blue-50 text-blue-700';
      case 'completed':
        return 'bg-green-50 text-green-700';
      case 'cancelled':
        return 'bg-gray-50 text-gray-700';
      default:
        return '';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'destructive';
      case 'medium':
        return 'secondary';
      case 'low':
        return 'outline';
      default:
        return 'outline';
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8 space-y-6">
        {error && (
          <div className="p-3 bg-destructive/10 text-destructive rounded-lg">{error}</div>
        )}
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Maintenance</h1>
            <p className="text-muted-foreground mt-2">
              Track and manage property maintenance requests
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
            <Plus className="w-4 h-4" />
            Report Issue
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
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
              placeholder="Search by property or issue..."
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
              <SelectItem value="open">Open</SelectItem>
              <SelectItem value="assigned">Assigned</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterPriority} onValueChange={setFilterPriority}>
            <SelectTrigger className="w-full md:w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priority</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Requests Table */}
        <Card className="overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Property</TableHead>
                <TableHead className="hidden md:table-cell">Issue</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead className="hidden lg:table-cell">Assigned To</TableHead>
                <TableHead className="text-right">Est. Cost</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Photos</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRequests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell className="font-medium">{request.id}</TableCell>
                  <TableCell>{request.property}</TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                    {request.issue}
                  </TableCell>
                  <TableCell>
                    <Badge variant={getPriorityColor(request.priority)}>
                      {request.priority}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-sm">
                    {request.assignedTo || '-'}
                  </TableCell>
                  <TableCell className="text-right">
                    ${request.estimatedCost}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded ${getStatusColor(
                        request.status
                      )}`}
                    >
                      {request.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      {request.photos > 0 && (
                        <>
                          <ImageIcon className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">{request.photos}</span>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        {filteredRequests.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground mb-4">
              No maintenance requests found
            </p>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
              <Plus className="w-4 h-4" />
              Report First Issue
            </Button>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
