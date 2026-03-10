'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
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

interface NewReservationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function NewReservationModal({
  open,
  onOpenChange,
}: NewReservationModalProps) {
  const [formData, setFormData] = useState({
    guestName: '',
    property: '',
    checkIn: '',
    checkOut: '',
    guests: '1',
  });

  const handleSubmit = () => {
    console.log('[v0] New reservation:', formData);
    // TODO: Call API to create reservation
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create New Reservation</DialogTitle>
          <DialogDescription>
            Add a new reservation for a guest at one of your properties.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label htmlFor="guestName">Guest Name</Label>
            <Input
              id="guestName"
              placeholder="John Doe"
              value={formData.guestName}
              onChange={(e) =>
                setFormData({ ...formData, guestName: e.target.value })
              }
            />
          </div>

          <div>
            <Label htmlFor="property">Property</Label>
            <Select
              value={formData.property}
              onValueChange={(value) =>
                setFormData({ ...formData, property: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a property" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beachfront">Beachfront Villa</SelectItem>
                <SelectItem value="mountain">Mountain Retreat</SelectItem>
                <SelectItem value="city">City Apartment</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="checkIn">Check-In Date</Label>
              <Input
                id="checkIn"
                type="date"
                value={formData.checkIn}
                onChange={(e) =>
                  setFormData({ ...formData, checkIn: e.target.value })
                }
              />
            </div>
            <div>
              <Label htmlFor="checkOut">Check-Out Date</Label>
              <Input
                id="checkOut"
                type="date"
                value={formData.checkOut}
                onChange={(e) =>
                  setFormData({ ...formData, checkOut: e.target.value })
                }
              />
            </div>
          </div>

          <div>
            <Label htmlFor="guests">Number of Guests</Label>
            <Input
              id="guests"
              type="number"
              min="1"
              max="10"
              value={formData.guests}
              onChange={(e) =>
                setFormData({ ...formData, guests: e.target.value })
              }
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Create Reservation</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
