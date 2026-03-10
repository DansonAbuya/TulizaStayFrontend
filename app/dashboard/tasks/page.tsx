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
  CheckCircle2,
  Circle,
  AlertCircle,
  Trash2,
  Filter,
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface Task {
  id: string;
  title: string;
  property: string;
  type: 'cleaning' | 'maintenance' | 'inspection' | 'check-in';
  priority: 'high' | 'medium' | 'low';
  dueDate: string;
  assignee: string;
  status: 'pending' | 'in-progress' | 'completed';
}

function taskTypeFromBackend(t: string): Task['type'] {
  const u = (t || '').toUpperCase();
  if (u.includes('CLEANING')) return 'cleaning';
  if (u.includes('MAINTENANCE')) return 'maintenance';
  if (u.includes('INSPECTION')) return 'inspection';
  if (u.includes('CHECK')) return 'check-in';
  return 'cleaning';
}

function taskStatusFromBackend(s: string): Task['status'] {
  const u = (s || '').toUpperCase();
  if (u === 'PENDING') return 'pending';
  if (u === 'IN_PROGRESS' || u === 'IN PROGRESS') return 'in-progress';
  if (u === 'COMPLETED' || u === 'DONE') return 'completed';
  return 'pending';
}

export default function TasksPage() {
  const { tenantId } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setError('');
        const res = await api.tasks.list({ tenantId: tenantId ?? undefined, page: 0, size: 100 });
        const list = (res.content || []).map((t: { id: number; taskType: string; status: string }) => ({
          id: String(t.id),
          title: t.taskType || 'Task',
          property: '—',
          type: taskTypeFromBackend(t.taskType),
          priority: 'medium',
          dueDate: '—',
          assignee: '—',
          status: taskStatusFromBackend(t.status),
        }));
        setTasks(list);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load tasks');
        setTasks([]);
      } finally {
        setLoading(false);
      }
    };
    if (tenantId) fetchTasks();
    else setLoading(false);
  }, [tenantId]);

  const filteredTasks = tasks.filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.property.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || t.type === filterType;
    const matchesStatus = filterStatus === 'all' || t.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'cleaning':
        return 'bg-blue-50 text-blue-700';
      case 'maintenance':
        return 'bg-orange-50 text-orange-700';
      case 'inspection':
        return 'bg-purple-50 text-purple-700';
      case 'check-in':
        return 'bg-green-50 text-green-700';
      default:
        return '';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-l-4 border-red-500';
      case 'medium':
        return 'border-l-4 border-yellow-500';
      case 'low':
        return 'border-l-4 border-green-500';
      default:
        return '';
    }
  };

  const taskStats = [
    { label: 'Pending', count: tasks.filter((t) => t.status === 'pending').length, color: 'text-yellow-600 bg-yellow-50' },
    { label: 'In Progress', count: tasks.filter((t) => t.status === 'in-progress').length, color: 'text-blue-600 bg-blue-50' },
    { label: 'Completed', count: tasks.filter((t) => t.status === 'completed').length, color: 'text-green-600 bg-green-50' },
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
            <h1 className="text-3xl font-bold text-foreground">Tasks</h1>
            <p className="text-muted-foreground mt-2">
              Housekeeping and maintenance operations
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
            <Plus className="w-4 h-4" />
            Create Task
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {taskStats.map((stat) => (
            <Card key={stat.label} className="p-4">
              <p className={`text-sm font-medium mb-1 ${stat.color} py-1 px-2 rounded w-fit`}>
                {stat.label}
              </p>
              <p className="text-3xl font-bold text-foreground">{stat.count}</p>
            </Card>
          ))}
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-3 items-start md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search tasks..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-full md:w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="cleaning">Cleaning</SelectItem>
              <SelectItem value="maintenance">Maintenance</SelectItem>
              <SelectItem value="inspection">Inspection</SelectItem>
              <SelectItem value="check-in">Check-in</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full md:w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Tasks List */}
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <Card
              key={task.id}
              className={`p-4 hover:shadow-md transition-shadow ${getPriorityColor(
                task.priority
              )}`}
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4 md:justify-between">
                {/* Checkbox & Content */}
                <div className="flex items-start gap-3 flex-1">
                  <button
                    className="mt-1 transition-colors"
                    onClick={() => {}}
                  >
                    {task.status === 'completed' ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    ) : (
                      <Circle className="w-5 h-5 text-muted-foreground hover:text-foreground" />
                    )}
                  </button>

                  <div className="flex-1">
                    <h3
                      className={`font-semibold ${
                        task.status === 'completed'
                          ? 'line-through text-muted-foreground'
                          : 'text-foreground'
                      }`}
                    >
                      {task.title}
                    </h3>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="text-xs px-2 py-1 rounded text-muted-foreground bg-muted">
                        {task.property}
                      </span>
                      <span
                        className={`text-xs px-2 py-1 rounded font-medium ${getTypeColor(
                          task.type
                        )}`}
                      >
                        {task.type}
                      </span>
                      <span className="text-xs px-2 py-1 rounded text-muted-foreground bg-muted">
                        {task.assignee}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Priority & Due Date */}
                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <div className="text-sm text-muted-foreground">
                    <span
                      className={`font-medium ${
                        task.priority === 'high'
                          ? 'text-red-600'
                          : task.priority === 'medium'
                            ? 'text-yellow-600'
                            : 'text-green-600'
                      }`}
                    >
                      {task.priority.toUpperCase()}
                    </span>
                    <span className="mx-2">•</span>
                    <span>{task.dueDate}</span>
                  </div>

                  {/* Status Badge */}
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded ${
                      task.status === 'completed'
                        ? 'bg-green-50 text-green-700'
                        : task.status === 'in-progress'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-yellow-50 text-yellow-700'
                    }`}
                  >
                    {task.status}
                  </span>

                  <Button variant="ghost" size="icon">
                    <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredTasks.length === 0 && (
          <Card className="p-12 text-center">
            <AlertCircle className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">
              No tasks found matching your criteria
            </p>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
              <Plus className="w-4 h-4" />
              Create First Task
            </Button>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
