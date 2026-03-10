'use client';

import { GuestJourneyEvent, JourneyEventType } from '@/hooks/use-guest-journey';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  LogIn,
  LogOut,
  Wrench,
  UtensilsCrossed,
  CreditCard,
  MessageSquare,
  Clock,
  User,
} from 'lucide-react';

interface GuestJourneyTimelineProps {
  events: GuestJourneyEvent[];
  isCompact?: boolean;
}

const EVENT_TYPE_CONFIG: Record<JourneyEventType, { icon: React.ReactNode; color: string; label: string }> = {
  'check-in': {
    icon: <LogIn className="w-4 h-4" />,
    color: 'bg-blue-50 text-blue-700 border-blue-200',
    label: 'Check-in',
  },
  'check-out': {
    icon: <LogOut className="w-4 h-4" />,
    color: 'bg-orange-50 text-orange-700 border-orange-200',
    label: 'Check-out',
  },
  activity: {
    icon: <MessageSquare className="w-4 h-4" />,
    color: 'bg-purple-50 text-purple-700 border-purple-200',
    label: 'Activity',
  },
  service: {
    icon: <Wrench className="w-4 h-4" />,
    color: 'bg-green-50 text-green-700 border-green-200',
    label: 'Service',
  },
  payment: {
    icon: <CreditCard className="w-4 h-4" />,
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    label: 'Payment',
  },
  interaction: {
    icon: <User className="w-4 h-4" />,
    color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    label: 'Interaction',
  },
};

const CATEGORY_LABELS: Record<string, string> = {
  'checkin-checkout': 'Check-in/Out',
  housekeeping: 'Housekeeping',
  maintenance: 'Maintenance',
  'room-service': 'Room Service',
  payment: 'Payment',
  interaction: 'Interaction',
};

export function GuestJourneyTimeline({ events, isCompact = false }: GuestJourneyTimelineProps) {
  if (events.length === 0) {
    return (
      <Card className="p-6 text-center">
        <p className="text-muted-foreground">No journey events recorded yet</p>
      </Card>
    );
  }

  return (
    <div className={`space-y-${isCompact ? '2' : '4'}`}>
      {events.map((event, index) => {
        const config = EVENT_TYPE_CONFIG[event.type];
        const eventDate = new Date(event.timestamp);
        const timeString = eventDate.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        });
        const dateString = eventDate.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        });

        return (
          <div key={event.id} className={`flex gap-4 ${isCompact ? 'py-2' : 'py-0'}`}>
            {/* Timeline dot and line */}
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${config.color}`}>
                {config.icon}
              </div>
              {index < events.length - 1 && (
                <div className={`w-0.5 h-12 bg-border mt-2`}></div>
              )}
            </div>

            {/* Event content */}
            <div className="flex-1 pt-1">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="outline" className={config.color}>
                      {config.label}
                    </Badge>
                    {event.category && (
                      <Badge variant="secondary" className="text-xs">
                        {CATEGORY_LABELS[event.category] || event.category}
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm font-medium text-foreground mt-2">{event.description}</p>
                </div>

                {/* Time info */}
                <div className="flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap">
                  <Clock className="w-3 h-3" />
                  <div className="flex flex-col">
                    <span>{timeString}</span>
                    <span>{dateString}</span>
                  </div>
                </div>
              </div>

              {/* Additional metadata */}
              {(event.staffMember || event.amount || event.notes) && (
                <div className="mt-2 space-y-1 text-sm text-muted-foreground pl-0 md:pl-4">
                  {event.staffMember && (
                    <p className="flex items-center gap-2">
                      <User className="w-3 h-3" />
                      By: {event.staffMember}
                    </p>
                  )}
                  {event.amount !== undefined && (
                    <p className="font-medium text-foreground">
                      Amount: ${event.amount.toFixed(2)}
                    </p>
                  )}
                  {event.notes && (
                    <p className="italic text-foreground">
                      Notes: {event.notes}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
