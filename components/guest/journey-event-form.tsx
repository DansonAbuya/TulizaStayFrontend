'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { GuestJourneyEvent, JourneyEventType, JourneyEventCategory } from '@/hooks/use-guest-journey';
import { Plus, X } from 'lucide-react';

interface JourneyEventFormProps {
  guestId: string;
  reservationId: string;
  onEventSubmit: (eventData: Omit<GuestJourneyEvent, 'id' | 'timestamp'>) => void;
  onCancel?: () => void;
}

const EVENT_TYPES: { value: JourneyEventType; label: string }[] = [
  { value: 'check-in', label: 'Check-in' },
  { value: 'check-out', label: 'Check-out' },
  { value: 'activity', label: 'Activity' },
  { value: 'service', label: 'Service' },
  { value: 'payment', label: 'Payment' },
  { value: 'interaction', label: 'Interaction' },
];

const CATEGORIES: { value: JourneyEventCategory; label: string }[] = [
  { value: 'checkin-checkout', label: 'Check-in/Out' },
  { value: 'housekeeping', label: 'Housekeeping' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'room-service', label: 'Room Service' },
  { value: 'payment', label: 'Payment' },
  { value: 'interaction', label: 'Interaction' },
];

export function JourneyEventForm({
  guestId,
  reservationId,
  onEventSubmit,
  onCancel,
}: JourneyEventFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [eventType, setEventType] = useState<JourneyEventType>('activity');
  const [category, setCategory] = useState<JourneyEventCategory>('interaction');
  const [description, setDescription] = useState('');
  const [staffMember, setStaffMember] = useState('');
  const [amount, setAmount] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    setIsSubmitting(true);
    try {
      const eventData: Omit<GuestJourneyEvent, 'id' | 'timestamp'> = {
        guestId,
        reservationId,
        type: eventType,
        category,
        description: description.trim(),
        staffMember: staffMember.trim() || undefined,
        amount: amount ? parseFloat(amount) : undefined,
        notes: notes.trim() || undefined,
      };

      onEventSubmit(eventData);

      // Reset form
      setDescription('');
      setStaffMember('');
      setAmount('');
      setNotes('');
      setEventType('activity');
      setCategory('interaction');
      setIsOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(true)}
        className="gap-2"
      >
        <Plus className="w-4 h-4" />
        Log Event
      </Button>
    );
  }

  return (
    <Card className="p-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground">Log Guest Journey Event</h3>
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              onCancel?.();
            }}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Event Type */}
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Event Type
            </label>
            <Select value={eventType} onValueChange={(value) => setEventType(value as JourneyEventType)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {EVENT_TYPES.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Category */}
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Category
            </label>
            <Select value={category} onValueChange={(value) => setCategory(value as JourneyEventCategory)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="text-sm font-medium text-foreground block mb-2">
            Description *
          </label>
          <Input
            placeholder="What happened during this event?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        {/* Staff Member */}
        <div>
          <label className="text-sm font-medium text-foreground block mb-2">
            Staff Member
          </label>
          <Input
            placeholder="Name of staff member handling this event"
            value={staffMember}
            onChange={(e) => setStaffMember(e.target.value)}
          />
        </div>

        {/* Amount (for payment events) */}
        {eventType === 'payment' && (
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Amount
            </label>
            <Input
              type="number"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
        )}

        {/* Notes */}
        <div>
          <label className="text-sm font-medium text-foreground block mb-2">
            Notes
          </label>
          <Textarea
            placeholder="Additional details or notes..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-2 justify-end pt-4 border-t">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setIsOpen(false);
              onCancel?.();
            }}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={!description.trim() || isSubmitting}>
            {isSubmitting ? 'Saving...' : 'Log Event'}
          </Button>
        </div>
      </form>
    </Card>
  );
}
