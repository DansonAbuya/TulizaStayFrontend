'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  User,
  Edit2,
  Save,
  X,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface GuestProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  idType: string;
  idNumber: string;
  dateOfBirth: string;
  registrationDate: string;
  totalStays: number;
  totalSpent: number;
  status: 'active' | 'vip' | 'blacklisted';
  preferences: string[];
  notes: string;
}

interface StayHistory {
  id: string;
  property: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  amount: number;
  rating: number;
  status: 'completed' | 'cancelled';
}

const mockGuest: GuestProfile = {
  id: 'G-001',
  name: 'Sarah Johnson',
  email: 'sarah@example.com',
  phone: '+1 (555) 123-4567',
  address: '123 Main Street',
  city: 'New York',
  country: 'United States',
  idType: 'Passport',
  idNumber: 'AB123456',
  dateOfBirth: '1990-05-15',
  registrationDate: '2023-01-10',
  totalStays: 5,
  totalSpent: 12500,
  status: 'vip',
  preferences: ['High floor', 'Extra pillows', 'Late checkout'],
  notes: 'Regular guest, always leaves positive reviews',
};

const mockStayHistory: StayHistory[] = [
  {
    id: 'RES-001',
    property: 'Oceanview Villa',
    checkIn: '2024-03-15',
    checkOut: '2024-03-22',
    nights: 7,
    amount: 2450,
    rating: 5,
    status: 'completed',
  },
  {
    id: 'RES-002',
    property: 'Mountain Cabin',
    checkIn: '2024-01-20',
    checkOut: '2024-01-25',
    nights: 5,
    amount: 1250,
    rating: 5,
    status: 'completed',
  },
  {
    id: 'RES-003',
    property: 'Urban Penthouse',
    checkIn: '2023-11-10',
    checkOut: '2023-11-15',
    nights: 5,
    amount: 2000,
    rating: 4,
    status: 'completed',
  },
];

export function GuestDetailView({ guest = mockGuest }: { guest?: GuestProfile }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(guest);

  const handleSave = () => {
    // TODO: Save guest data
    setIsEditing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'vip':
        return 'bg-purple-100 text-purple-800';
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'blacklisted':
        return 'bg-red-100 text-red-800';
      default:
        return '';
    }
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="profile" className="w-full">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="stays">Stay History</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          {/* Header Card */}
          <Card className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-start gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${guest.name}`} />
                  <AvatarFallback>{guest.name.substring(0, 2)}</AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-2xl font-bold">{guest.name}</h1>
                  <span
                    className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                      guest.status
                    )}`}
                  >
                    {guest.status.toUpperCase()}
                  </span>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={() => setIsEditing(!isEditing)}
              >
                <Edit2 className="w-4 h-4 mr-2" />
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </Button>
            </div>
          </Card>

          {/* Guest Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-4">
              <p className="text-sm text-muted-foreground mb-1">Total Stays</p>
              <p className="text-3xl font-bold">{guest.totalStays}</p>
            </Card>
            <Card className="p-4">
              <p className="text-sm text-muted-foreground mb-1">Total Spent</p>
              <p className="text-3xl font-bold">${guest.totalSpent}</p>
            </Card>
            <Card className="p-4">
              <p className="text-sm text-muted-foreground mb-1">Member Since</p>
              <p className="text-lg font-semibold">{guest.registrationDate}</p>
            </Card>
          </div>

          {/* Contact Information */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Contact Information</h2>
            {isEditing ? (
              <div className="space-y-4">
                <div>
                  <Label>Name</Label>
                  <Input
                    value={editData.name}
                    onChange={(e) =>
                      setEditData({ ...editData, name: e.target.value })
                    }
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Email</Label>
                    <Input
                      type="email"
                      value={editData.email}
                      onChange={(e) =>
                        setEditData({ ...editData, email: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <Label>Phone</Label>
                    <Input
                      value={editData.phone}
                      onChange={(e) =>
                        setEditData({ ...editData, phone: e.target.value })
                      }
                    />
                  </div>
                </div>
                <Button onClick={handleSave} className="w-full">
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                  <a
                    href={`mailto:${guest.email}`}
                    className="text-primary hover:underline"
                  >
                    {guest.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-muted-foreground" />
                  <a
                    href={`tel:${guest.phone}`}
                    className="text-primary hover:underline"
                  >
                    {guest.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-muted-foreground" />
                  <span>
                    {guest.address}, {guest.city}, {guest.country}
                  </span>
                </div>
              </div>
            )}
          </Card>

          {/* Identification */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Identification</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">ID Type</p>
                <p className="font-medium">{guest.idType}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">ID Number</p>
                <p className="font-medium">{guest.idNumber}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Date of Birth</p>
                <p className="font-medium">{guest.dateOfBirth}</p>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Stay History Tab */}
        <TabsContent value="stays">
          <Card className="overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Reservation</TableHead>
                  <TableHead>Property</TableHead>
                  <TableHead>Check-In</TableHead>
                  <TableHead>Check-Out</TableHead>
                  <TableHead>Nights</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockStayHistory.map((stay) => (
                  <TableRow key={stay.id}>
                    <TableCell className="font-medium">{stay.id}</TableCell>
                    <TableCell>{stay.property}</TableCell>
                    <TableCell>{stay.checkIn}</TableCell>
                    <TableCell>{stay.checkOut}</TableCell>
                    <TableCell>{stay.nights}</TableCell>
                    <TableCell>${stay.amount}</TableCell>
                    <TableCell>
                      <span className="text-yellow-500">
                        {'★'.repeat(stay.rating)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="px-2 py-1 rounded text-sm bg-green-50 text-green-700">
                        {stay.status}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* Preferences Tab */}
        <TabsContent value="preferences">
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Guest Preferences</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-3">Special Preferences</p>
                <div className="flex flex-wrap gap-2">
                  {guest.preferences.map((pref) => (
                    <span
                      key={pref}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                    >
                      {pref}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Internal Notes</p>
                <p className="text-foreground bg-muted p-3 rounded">
                  {guest.notes}
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
