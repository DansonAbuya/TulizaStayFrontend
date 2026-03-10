'use client';

import { useState, useCallback, useEffect } from 'react';

export type JourneyEventType = 'check-in' | 'check-out' | 'activity' | 'service' | 'payment' | 'interaction';

export type JourneyEventCategory = 
  | 'checkin-checkout' 
  | 'housekeeping' 
  | 'maintenance' 
  | 'room-service' 
  | 'payment' 
  | 'interaction';

export interface GuestJourneyEvent {
  id: string;
  guestId: string;
  reservationId: string;
  type: JourneyEventType;
  category: JourneyEventCategory;
  timestamp: string; // ISO string
  description: string;
  staffMember?: string;
  amount?: number;
  notes?: string;
  metadata?: Record<string, any>;
}

const STORAGE_KEY = 'tuliza_guest_journey_events';

export function useGuestJourney() {
  const [events, setEvents] = useState<GuestJourneyEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load events from localStorage on mount
  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        const storedEvents = localStorage.getItem(STORAGE_KEY);
        if (storedEvents) {
          setEvents(JSON.parse(storedEvents));
        }
      }
    } catch (error) {
      console.error('Failed to load guest journey events:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save events to localStorage whenever they change
  useEffect(() => {
    if (!isLoading && typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
      } catch (error) {
        console.error('Failed to save guest journey events:', error);
      }
    }
  }, [events, isLoading]);

  const logJourneyEvent = useCallback((
    guestId: string,
    reservationId: string,
    eventData: Omit<GuestJourneyEvent, 'id' | 'timestamp'>
  ) => {
    const newEvent: GuestJourneyEvent = {
      ...eventData,
      id: `evt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
    };

    setEvents((prevEvents) => [newEvent, ...prevEvents]);
    return newEvent;
  }, []);

  const getGuestJourney = useCallback((guestId: string): GuestJourneyEvent[] => {
    return events.filter((e) => e.guestId === guestId).sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }, [events]);

  const getReservationJourney = useCallback(
    (reservationId: string): GuestJourneyEvent[] => {
      return events
        .filter((e) => e.reservationId === reservationId)
        .sort((a, b) => 
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        );
    },
    [events]
  );

  const deleteEvent = useCallback((eventId: string) => {
    setEvents((prevEvents) => prevEvents.filter((e) => e.id !== eventId));
  }, []);

  const updateEvent = useCallback((eventId: string, updates: Partial<GuestJourneyEvent>) => {
    setEvents((prevEvents) =>
      prevEvents.map((e) => (e.id === eventId ? { ...e, ...updates } : e))
    );
  }, []);

  const clearGuestJourney = useCallback((guestId: string) => {
    setEvents((prevEvents) => prevEvents.filter((e) => e.guestId !== guestId));
  }, []);

  return {
    events,
    isLoading,
    logJourneyEvent,
    getGuestJourney,
    getReservationJourney,
    deleteEvent,
    updateEvent,
    clearGuestJourney,
  };
}
