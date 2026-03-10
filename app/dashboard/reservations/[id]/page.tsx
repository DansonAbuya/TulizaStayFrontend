'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  ArrowLeft,
  Edit2,
  Save,
  X,
  Calendar,
  Users,
  DollarSign,
  LogIn,
  LogOut,
  Trash2,
  Check,
  Clock,
  AlertCircle,
} from 'lucide-react';

interface ReservationDetail {
  id: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  property: string;
  roomNumber: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  status: 'inquiry' | 'pending' | 'confirmed' | 'checked-in' | 'checked-out' | 'cancelled' | 'no-show';
  totalPrice: number;
  roomRate: number;
  discount: number;
  taxes: number;
  notes: string;
  specialRequests: string;
}

const mockReservation: ReservationDetail = {
  id: 'RES-001',
  guestName: 'Sarah Johnson',
  guestEmail: 'sarah@example.com',
  guestPhone: '+1 (555) 123-4567',
  property: 'Oceanview Villa',
  roomNumber: '301',
  checkIn: '2024-03-15',
  checkOut: '2024-03-22',
  guests: 4,
  nights: 7,
  status: 'confirmed',
  totalPrice: 2450,
  roomRate: 350,
  discount: 0,
  taxes: 245,
  notes: 'Early check-in requested',
  specialRequests: 'High floor preferred, extra pillows',
};

export default function ReservationDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [reservation, setReservation] = useState<ReservationDetail>(mockReservation);
  const [isEditing, setIsEditing] = useState(false);
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [editFormData, setEditFormData] = useState(reservation);

  const handleStatusChange = (newStatus: string) => {
    setReservation({ ...reservation, status: newStatus as any });
  };

  const handleEditSubmit = () => {
    setReservation(editFormData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setReservation({ ...reservation, status: 'cancelled' });
    setShowCancelDialog(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'inquiry':
        return 'bg-gray-100 text-gray-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'checked-in':
        return 'bg-green-100 text-green-800';
      case 'checked-out':
        return 'bg-gray-100 text-gray-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'no-show':
        return 'bg-orange-100 text-orange-800';
      default:
        return '';
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="outline"
            size="icon"
            onClick={() => router.back()}
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Reservation {reservation.id}
            </h1>
            <p className="text-muted-foreground mt-2">
              {reservation.guestName} • {reservation.property}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Status & Quick Actions */}
            <Card className="p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                <div>
                  <h2 className="text-lg font-semibold text-foreground mb-2">
                    Reservation Status
                  </h2>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(reservation.status)}`}>
                    {reservation.status}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    <Edit2 className="w-4 h-4 mr-2" />
                    {isEditing ? 'Cancel Edit' : 'Edit'}
                  </Button>
                  {reservation.status !== 'cancelled' && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-destructive"
                      onClick={() => setShowCancelDialog(true)}
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Cancel
                    </Button>
                  )}
                </div>
              </div>

              {/* Status Actions */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-4">
                {reservation.status === 'confirmed' && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-green-600 border-green-200"
                    onClick={() => handleStatusChange('checked-in')}
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    Check In
                  </Button>
                )}
                {reservation.status === 'checked-in' && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-blue-600 border-blue-200"
                    onClick={() => handleStatusChange('checked-out')}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Check Out
                  </Button>
                )}
                {reservation.status === 'pending' && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-blue-600 border-blue-200"
                    onClick={() => handleStatusChange('confirmed')}
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Confirm
                  </Button>
                )}
                {reservation.status === 'checked-in' && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-orange-600 border-orange-200"
                    onClick={() => handleStatusChange('no-show')}
                  >
                    <AlertCircle className="w-4 h-4 mr-2" />
                    No Show
                  </Button>
                )}
              </div>
            </Card>

            {/* Reservation Details */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Reservation Details
              </h2>

              {isEditing ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Guest Name</Label>
                      <Input
                        value={editFormData.guestName}
                        onChange={(e) =>
                          setEditFormData({
                            ...editFormData,
                            guestName: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <Label>Property</Label>
                      <Select
                        value={editFormData.property}
                        onValueChange={(value) =>
                          setEditFormData({ ...editFormData, property: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Oceanview Villa">
                            Oceanview Villa
                          </SelectItem>
                          <SelectItem value="Mountain Cabin">
                            Mountain Cabin
                          </SelectItem>
                          <SelectItem value="Urban Penthouse">
                            Urban Penthouse
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Check-In Date</Label>
                      <Input
                        type="date"
                        value={editFormData.checkIn}
                        onChange={(e) =>
                          setEditFormData({
                            ...editFormData,
                            checkIn: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <Label>Check-Out Date</Label>
                      <Input
                        type="date"
                        value={editFormData.checkOut}
                        onChange={(e) =>
                          setEditFormData({
                            ...editFormData,
                            checkOut: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Number of Guests</Label>
                    <Input
                      type="number"
                      min="1"
                      value={editFormData.guests}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          guests: parseInt(e.target.value),
                        })
                      }
                    />
                  </div>

                  <div>
                    <Label>Special Requests</Label>
                    <Input
                      value={editFormData.specialRequests}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          specialRequests: e.target.value,
                        })
                      }
                      placeholder="High floor, extra pillows, etc."
                    />
                  </div>

                  <Button onClick={handleEditSubmit} className="w-full">
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Guest Name</p>
                      <p className="font-medium">{reservation.guestName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Property</p>
                      <p className="font-medium">{reservation.property}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Room Number</p>
                      <p className="font-medium">{reservation.roomNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Number of Guests
                      </p>
                      <p className="font-medium">{reservation.guests}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Check-In</p>
                      <p className="font-medium">{reservation.checkIn}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Check-Out</p>
                      <p className="font-medium">{reservation.checkOut}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">
                      Special Requests
                    </p>
                    <p className="font-medium">{reservation.specialRequests}</p>
                  </div>
                </div>
              )}
            </Card>

            {/* Pricing Breakdown */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Pricing Breakdown
              </h2>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Room Rate × {reservation.nights} nights
                  </span>
                  <span className="font-medium">
                    ${reservation.roomRate * reservation.nights}
                  </span>
                </div>
                {reservation.discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-${reservation.discount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Taxes</span>
                  <span className="font-medium">${reservation.taxes}</span>
                </div>
                <div className="border-t pt-2 flex justify-between">
                  <span className="font-semibold">Total Price</span>
                  <span className="text-xl font-bold text-primary">
                    ${reservation.totalPrice}
                  </span>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Guest Information */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Guest Information
              </h2>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground">Name</p>
                  <p className="font-medium">{reservation.guestName}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <a
                    href={`mailto:${reservation.guestEmail}`}
                    className="font-medium text-primary hover:underline"
                  >
                    {reservation.guestEmail}
                  </a>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <a
                    href={`tel:${reservation.guestPhone}`}
                    className="font-medium text-primary hover:underline"
                  >
                    {reservation.guestPhone}
                  </a>
                </div>
              </div>
            </Card>

            {/* Timeline */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Stay Timeline
              </h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <Calendar className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Check-In</p>
                    <p className="font-medium">{reservation.checkIn}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Calendar className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Check-Out</p>
                    <p className="font-medium">{reservation.checkOut}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Duration</p>
                    <p className="font-medium">{reservation.nights} nights</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Cancel Dialog */}
        <AlertDialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Cancel Reservation</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to cancel this reservation? This action
                cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogCancel>Keep Reservation</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleCancel}
              className="bg-destructive text-destructive-foreground"
            >
              Cancel Reservation
            </AlertDialogAction>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </DashboardLayout>
  );
}
