'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Mail,
  Phone,
  Calendar,
  Badge,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const staffMembers = [
  {
    id: '1',
    name: 'John Receptionist',
    email: 'john@tuliza.com',
    phone: '+254701234567',
    role: 'receptionist',
    property: 'Beachfront Villa',
    hireDate: '2023-06-15',
    status: 'active',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john@tuliza.com',
  },
  {
    id: '2',
    name: 'Mary Housekeeping',
    email: 'mary@tuliza.com',
    phone: '+254702234567',
    role: 'housekeeping',
    property: 'Mountain Cottage',
    hireDate: '2023-08-20',
    status: 'active',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mary@tuliza.com',
  },
  {
    id: '3',
    name: 'David Maintenance',
    email: 'david@tuliza.com',
    phone: '+254703234567',
    role: 'maintenance',
    property: 'Urban Apartment',
    hireDate: '2023-07-10',
    status: 'active',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=david@tuliza.com',
  },
  {
    id: '4',
    name: 'Sarah Finance',
    email: 'sarah@tuliza.com',
    phone: '+254704234567',
    role: 'finance',
    property: 'Seaside Cottage',
    hireDate: '2023-09-05',
    status: 'active',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah@tuliza.com',
  },
  {
    id: '5',
    name: 'Tom Security',
    email: 'tom@tuliza.com',
    phone: '+254705234567',
    role: 'security',
    property: 'Garden House',
    hireDate: '2024-01-15',
    status: 'active',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tom@tuliza.com',
  },
];

const roleColors: Record<string, { bg: string; text: string }> = {
  receptionist: { bg: 'bg-blue-100', text: 'text-blue-700' },
  housekeeping: { bg: 'bg-green-100', text: 'text-green-700' },
  maintenance: { bg: 'bg-orange-100', text: 'text-orange-700' },
  finance: { bg: 'bg-purple-100', text: 'text-purple-700' },
  security: { bg: 'bg-red-100', text: 'text-red-700' },
};

const roleLabels: Record<string, string> = {
  receptionist: 'Reception',
  housekeeping: 'Housekeeping',
  maintenance: 'Maintenance',
  finance: 'Finance',
  security: 'Security',
};

export default function StaffManagementPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [staff, setStaff] = useState(staffMembers);

  const filteredStaff = staff.filter(
    (member) =>
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="p-4 md:p-8 space-y-6 md:space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Staff Management</h1>
            <p className="text-sm md:text-base text-muted-foreground mt-2">
              Manage staff roles and assignments
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 w-full md:w-auto flex-shrink-0">
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Staff</span>
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 md:w-5 h-4 md:h-5 text-muted-foreground" />
          <Input
            placeholder="Search staff by name, email, or role..."
            className="pl-10 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Staff Grid/List */}
        <div className="space-y-3 md:space-y-4">
          {filteredStaff.map((member) => (
            <Card key={member.id} className="p-4 md:p-6 hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                {/* Staff Info */}
                <div className="flex items-start gap-3 md:gap-4 flex-1 min-w-0">
                  <Avatar className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0">
                    <AvatarImage src={member.avatar} alt={member.name} />
                    <AvatarFallback>{member.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground text-sm md:text-base">{member.name}</p>
                    <div className="flex flex-wrap gap-2 mt-2 text-xs md:text-sm">
                      <span className={`px-2 py-1 rounded-full font-medium ${roleColors[member.role]?.bg} ${roleColors[member.role]?.text}`}>
                        {roleLabels[member.role]}
                      </span>
                      <span className="px-2 py-1 rounded-full bg-muted text-muted-foreground">
                        {member.property}
                      </span>
                    </div>
                    <div className="flex flex-col md:flex-row gap-2 md:gap-4 mt-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Mail className="w-3 h-3 md:w-4 md:h-4" />
                        <span className="truncate">{member.email}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Phone className="w-3 h-3 md:w-4 md:h-4" />
                        <span>{member.phone}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 md:w-4 md:h-4" />
                        <span>Hired {new Date(member.hireDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <Button
                    variant="ghost"
                    size="sm"
                    title="Edit"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    title="Delete"
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}

          {filteredStaff.length === 0 && (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">No staff members found</p>
            </Card>
          )}
        </div>

        {/* Staff Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mt-8">
          <Card className="p-4 text-center">
            <p className="text-sm text-muted-foreground">Total Staff</p>
            <p className="text-2xl md:text-3xl font-bold text-foreground mt-2">{staff.length}</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-sm text-muted-foreground">Active</p>
            <p className="text-2xl md:text-3xl font-bold text-green-600 mt-2">
              {staff.filter((s) => s.status === 'active').length}
            </p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-sm text-muted-foreground">By Role</p>
            <div className="flex gap-2 flex-wrap justify-center mt-2">
              <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">Reception: 1</span>
              <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">House: 1</span>
            </div>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-sm text-muted-foreground">Properties</p>
            <p className="text-2xl md:text-3xl font-bold text-foreground mt-2">5</p>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
