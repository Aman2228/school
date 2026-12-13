'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Clock, AlertTriangle, CheckCircle2, Flame } from 'lucide-react';
import { useStore } from '@/lib/store';
import { resolveNextDeadline, urgencyMeta, formatShortDate } from '@/lib/deadlines';
import { SchoolAvatar } from '@/components/shared/SchoolAvatar';
import { ConfidenceBadge } from '@/components/shared/ConfidenceBadge';
import { cn } from '@/lib/utils';

export function NextUpStrip() {
  const { programsWithRelations, settings } = useStore();
  const [now, setNow] = useState<Date>(() => new Date());

  // Tick every 30s so countdown stays live
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  const nearestFive = useMemo(() => {
    return programsWithRelations
      .filter((p) => p.application?.status !== 'skipped' && p.application?.status !== 'declined')
      .map((p) => ({
        program: p,
        next: resolveNextDeadline(p.deadlines, now),
      }))
      .filter((x) => x.next.status === 'open' && x.next.deadline?.deadline_at)
      .sort(
        (a, b) =>
          new Date(a.next.deadline!.deadline_at!).getTime() -
          new Date(b.next.deadline!.deadline_at!).getTime()
      )
      .slice(0, 5);
  }, [programsWithRelations, now]);

  if (nearestFive.length === 0) {
    return (
      <section className="space-y-2">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Next Up — 5 Nearest Open Deadlines
        </h2>
        <div className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">
          No upcoming dated deadlines found. Add or seed programs in Data Admin.
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Next Up — 5 Nearest Open Deadlines
        </h2>
        <span className="text-xs text-muted-foreground">Live countdown</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {nearestFive.map(({ program, next }) => {
          const meta = urgencyMeta(next.urgency);
          const UrgencyIcon =
            next.urgency === 'urgent'
              ? Flame
              : next.urgency === 'soon'
                ? AlertTriangle
                : CheckCircle2;

          return (
            <Link
              key={program.id}
              href={`/programs?id=${program.id}`}
              className={cn(
                'group rounded-xl border bg-card p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-3',
                meta.borderClass
              )}
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <SchoolAvatar name={program.school.name} logoUrl={program.school.logo_url} size="sm" />
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold',
                      meta.badgeClass
                    )}
                  >
                    <UrgencyIcon className="h-3 w-3" />
                    {meta.label}
                  </span>
                </div>
                <div>
                  <div className="text-xs font-medium text-muted-foreground truncate">
                    {program.school.name}
                  </div>
                  <div className="text-sm font-semibold leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                    {program.name}
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t">
                <div className="flex items-baseline justify-between gap-1">
                  <span className="text-xs font-medium text-muted-foreground truncate">
                    {next.deadline?.round_label}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-bold tabular-nums text-foreground">
                    <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                    {next.daysLeft}d {next.hoursLeft}h
                  </span>
                </div>
                <div className="text-[11px] text-muted-foreground">
                  {formatShortDate(next.deadline?.deadline_at ?? null, settings.timezone)}
                </div>
                {next.deadline && <ConfidenceBadge deadline={next.deadline} compact />}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
