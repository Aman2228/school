'use client';

import React, { useMemo } from 'react';
import { GraduationCap, Send, MessageSquare, Trophy } from 'lucide-react';
import { useStore } from '@/lib/store';

export function StatsRow() {
  const { programs, applications } = useStore();

  const stats = useMemo(() => {
    const tracked = programs.length;
    const applied = applications.filter((a) =>
      ['applied', 'interview', 'offer', 'waitlisted', 'rejected', 'declined'].includes(a.status)
    ).length;
    const interviews = applications.filter((a) => ['interview', 'offer', 'waitlisted'].includes(a.status)).length;
    const offers = applications.filter((a) => a.status === 'offer').length;
    return [
      { label: 'Programs Tracked', value: tracked, icon: GraduationCap, accent: 'text-blue-600 bg-blue-50 dark:bg-blue-950/60 dark:text-blue-300' },
      { label: 'Applied', value: applied, icon: Send, accent: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 dark:text-indigo-300' },
      { label: 'Interviews', value: interviews, icon: MessageSquare, accent: 'text-amber-600 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-300' },
      { label: 'Offers', value: offers, icon: Trophy, accent: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-300' },
    ];
  }, [programs, applications]);

  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((s) => {
        const Icon = s.icon;
        return (
          <div key={s.label} className="rounded-xl border bg-card p-4 shadow-sm flex items-center gap-3.5">
            <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${s.accent}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-2xl font-bold tabular-nums leading-none">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
