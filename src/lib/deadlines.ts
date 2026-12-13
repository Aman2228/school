import { differenceInDays, differenceInHours, differenceInMinutes } from 'date-fns';
import type { Deadline } from './database.types';

export type UrgencyBand = 'urgent' | 'soon' | 'open' | 'rolling' | 'closed' | 'unknown';

export interface NextDeadlineResult {
  status: 'open' | 'rolling' | 'closed' | 'unknown';
  deadline: Deadline | null;
  urgency: UrgencyBand;
  daysLeft: number | null;
  hoursLeft: number | null;
  minutesLeft: number | null;
  totalRounds: number;
  openRounds: number;
}

export function isDeadlineStale(deadline: Deadline, now: Date = new Date()): boolean {
  if (deadline.confidence === 'unverified') return true;
  if (!deadline.last_verified_at) return true;
  const verifiedDate = new Date(deadline.last_verified_at);
  if (Number.isNaN(verifiedDate.getTime())) return true;
  return differenceInDays(now, verifiedDate) > 14;
}

export function getUrgencyBand(deadline: Deadline | null, now: Date = new Date()): UrgencyBand {
  if (!deadline) return 'unknown';
  if (!deadline.deadline_at) {
    return deadline.is_rolling ? 'rolling' : 'unknown';
  }
  const dt = new Date(deadline.deadline_at);
  if (Number.isNaN(dt.getTime())) return 'unknown';
  if (dt.getTime() <= now.getTime()) return 'closed';
  const days = differenceInDays(dt, now);
  if (days < 7) return 'urgent';
  if (days < 30) return 'soon';
  return 'open';
}

/**
 * Section 5 Deadline Rules:
 * - Next deadline for a program is the earliest deadline_at still in the future;
 * - If there is none, show Closed with the last round date;
 * - If only rolling rounds exist, show Rolling.
 */
export function resolveNextDeadline(deadlines: Deadline[], now: Date = new Date()): NextDeadlineResult {
  const totalRounds = deadlines.length;
  const dated = deadlines
    .filter((d) => Boolean(d.deadline_at))
    .map((d) => ({ d, ts: new Date(d.deadline_at!).getTime() }))
    .filter((x) => !Number.isNaN(x.ts));

  const futureDated = dated.filter((x) => x.ts > now.getTime()).sort((a, b) => a.ts - b.ts);
  const rollingOnly = deadlines.filter((d) => d.is_rolling && !d.deadline_at);

  if (futureDated.length > 0) {
    const next = futureDated[0].d;
    const dt = new Date(next.deadline_at!);
    const daysLeft = Math.max(0, differenceInDays(dt, now));
    const totalHours = Math.max(0, differenceInHours(dt, now));
    const hoursLeft = totalHours % 24;
    const totalMins = Math.max(0, differenceInMinutes(dt, now));
    const minutesLeft = totalMins % 60;
    return {
      status: 'open',
      deadline: next,
      urgency: getUrgencyBand(next, now),
      daysLeft,
      hoursLeft,
      minutesLeft,
      totalRounds,
      openRounds: futureDated.length + rollingOnly.length,
    };
  }

  if (rollingOnly.length > 0) {
    return {
      status: 'rolling',
      deadline: rollingOnly[0],
      urgency: 'rolling',
      daysLeft: null,
      hoursLeft: null,
      minutesLeft: null,
      totalRounds,
      openRounds: rollingOnly.length,
    };
  }

  if (dated.length > 0) {
    const lastClosed = dated.sort((a, b) => b.ts - a.ts)[0].d;
    return {
      status: 'closed',
      deadline: lastClosed,
      urgency: 'closed',
      daysLeft: null,
      hoursLeft: null,
      minutesLeft: null,
      totalRounds,
      openRounds: 0,
    };
  }

  return {
    status: 'unknown',
    deadline: deadlines[0] ?? null,
    urgency: 'unknown',
    daysLeft: null,
    hoursLeft: null,
    minutesLeft: null,
    totalRounds,
    openRounds: 0,
  };
}

export function formatInTimezone(iso: string | null, timeZone: string): string {
  if (!iso) return 'TBD';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Invalid date';
  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone,
      timeZoneName: 'short',
    }).format(date);
  } catch {
    return date.toUTCString();
  }
}

export function formatShortDate(iso: string | null, timeZone: string): string {
  if (!iso) return 'TBD';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Invalid';
  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      timeZone,
    }).format(date);
  } catch {
    return iso.slice(0, 10);
  }
}

export function urgencyMeta(urgency: UrgencyBand): {
  label: string;
  badgeClass: string;
  borderClass: string;
  barClass: string;
} {
  switch (urgency) {
    case 'urgent':
      return {
        label: 'Due < 7d',
        badgeClass: 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-800',
        borderClass: 'border-l-4 border-l-rose-500',
        barClass: 'bg-rose-500',
      };
    case 'soon':
      return {
        label: 'Due < 30d',
        badgeClass: 'bg-amber-100 text-amber-900 border-amber-200 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-800',
        borderClass: 'border-l-4 border-l-amber-500',
        barClass: 'bg-amber-500',
      };
    case 'open':
      return {
        label: 'Open',
        badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-800',
        borderClass: 'border-l-4 border-l-emerald-500',
        barClass: 'bg-emerald-500',
      };
    case 'rolling':
      return {
        label: 'Rolling',
        badgeClass: 'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-800',
        borderClass: 'border-l-4 border-l-sky-500',
        barClass: 'bg-sky-500',
      };
    case 'closed':
      return {
        label: 'Closed',
        badgeClass: 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700',
        borderClass: 'border-l-4 border-l-slate-400',
        barClass: 'bg-slate-400',
      };
    default:
      return {
        label: 'Unverified',
        badgeClass: 'bg-zinc-100 text-zinc-700 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700',
        borderClass: 'border-l-4 border-l-zinc-400',
        barClass: 'bg-zinc-400',
      };
  }
}
