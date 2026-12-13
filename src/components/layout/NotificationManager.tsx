'use client';

import { useEffect, useRef } from 'react';
import { differenceInDays } from 'date-fns';
import { useStore } from '@/lib/store';

export function NotificationManager() {
  const { programsWithRelations, settings, loading } = useStore();
  const firedRef = useRef(false);

  useEffect(() => {
    if (loading || firedRef.current) return;
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    if (Notification.permission !== 'granted') return;

    const now = new Date();
    const offsets = new Set(settings.reminder_days || [30, 14, 7, 3, 1]);
    const dueMatches: string[] = [];

    for (const p of programsWithRelations) {
      if (p.application?.status === 'skipped' || p.application?.status === 'declined') continue;
      for (const d of p.deadlines) {
        if (!d.deadline_at) continue;
        const dt = new Date(d.deadline_at);
        if (dt.getTime() <= now.getTime()) continue;
        const days = differenceInDays(dt, now);
        if (offsets.has(days)) {
          dueMatches.push(`${p.school.name} ${p.name} (${d.round_label}) in ${days}d`);
        }
      }
    }

    if (dueMatches.length > 0) {
      firedRef.current = true;
      new Notification(`Admissions Tracker: ${dueMatches.length} upcoming deadline(s)`, {
        body: dueMatches.slice(0, 3).join(' · '),
      });
    }
  }, [loading, programsWithRelations, settings.reminder_days]);

  return null;
}
