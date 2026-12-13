'use client';

import React from 'react';
import { formatInTimezone } from '@/lib/deadlines';

export function DualTimezoneDate({
  iso,
  schoolTimezone,
  userTimezone,
  isRolling,
  compact = false,
}: {
  iso: string | null;
  schoolTimezone: string;
  userTimezone: string;
  isRolling?: boolean;
  compact?: boolean;
}) {
  if (!iso) {
    return (
      <span className="text-xs text-muted-foreground">
        {isRolling ? 'Rolling admissions (no fixed cutoff)' : 'Date TBD — verify on official page'}
      </span>
    );
  }

  const userStr = formatInTimezone(iso, userTimezone);
  const schoolStr = formatInTimezone(iso, schoolTimezone);
  const sameTz = schoolTimezone === userTimezone;

  if (compact) {
    return (
      <div className="text-xs leading-snug">
        <div className="font-medium text-foreground">{userStr}</div>
        {!sameTz && <div className="text-[11px] text-muted-foreground">Local: {schoolStr}</div>}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
      <span className="font-medium text-foreground">{userStr}</span>
      {!sameTz && (
        <span className="text-muted-foreground">
          ({schoolStr} · {schoolTimezone})
        </span>
      )}
    </div>
  );
}
