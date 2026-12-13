'use client';

import React from 'react';
import { CheckCircle2, AlertTriangle, HelpCircle, Clock } from 'lucide-react';
import type { Deadline } from '@/lib/database.types';
import { isDeadlineStale } from '@/lib/deadlines';
import { cn } from '@/lib/utils';

export function ConfidenceBadge({
  deadline,
  compact = false,
}: {
  deadline: Deadline;
  compact?: boolean;
}) {
  const stale = isDeadlineStale(deadline);

  const meta =
    deadline.confidence === 'verified'
      ? {
          icon: CheckCircle2,
          label: 'Verified',
          cls: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
        }
      : deadline.confidence === 'tracker'
        ? {
            icon: Clock,
            label: 'Tracker',
            cls: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
          }
        : {
            icon: HelpCircle,
            label: 'Unverified',
            cls: 'bg-zinc-100 text-zinc-700 border-zinc-300 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700',
          };

  const Icon = meta.icon;

  return (
    <div className="inline-flex flex-wrap items-center gap-1.5">
      <span
        className={cn(
          'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium',
          meta.cls
        )}
      >
        <Icon className="h-3 w-3 shrink-0" />
        <span>{meta.label}</span>
        {!compact && deadline.last_verified_at && (
          <span className="opacity-75">· {deadline.last_verified_at}</span>
        )}
      </span>
      {stale && (
        <span
          className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200"
          title="Unverified or last verified more than 14 days ago"
        >
          <AlertTriangle className="h-3 w-3 shrink-0" />
          <span>Verify</span>
        </span>
      )}
    </div>
  );
}
