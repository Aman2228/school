'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Copy,
  Check,
  Calendar as CalendarIcon,
  List,
} from 'lucide-react';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
} from 'date-fns';
import { useStore } from '@/lib/store';
import { getSupabaseUrl } from '@/lib/supabase';
import { generateIcsContent } from '@/lib/ics';
import { downloadTextFile, cn } from '@/lib/utils';
import { getUrgencyBand, urgencyMeta } from '@/lib/deadlines';
import { DualTimezoneDate } from '@/components/shared/DualTimezoneDate';
import { ConfidenceBadge } from '@/components/shared/ConfidenceBadge';
import { Button, Card, CardContent } from '@/components/ui/primitives';

export default function CalendarPage() {
  const { programsWithRelations, settings } = useStore();
  const [view, setView] = useState<'month' | 'agenda'>('month');
  const [currentMonth, setCurrentMonth] = useState<Date>(() => new Date());
  const [copied, setCopied] = useState(false);

  const events = useMemo(() => {
    const items: Array<{
      id: string;
      programId: string;
      schoolName: string;
      programName: string;
      roundLabel: string;
      date: Date;
      iso: string;
      schoolTz: string;
      deadline: (typeof programsWithRelations)[0]['deadlines'][0];
    }> = [];

    for (const p of programsWithRelations) {
      if (p.application?.status === 'skipped') continue;
      for (const d of p.deadlines) {
        if (!d.deadline_at) continue;
        const dt = new Date(d.deadline_at);
        if (Number.isNaN(dt.getTime())) continue;
        items.push({
          id: d.id,
          programId: p.id,
          schoolName: p.school.name,
          programName: p.name,
          roundLabel: d.round_label,
          date: dt,
          iso: d.deadline_at,
          schoolTz: d.timezone,
          deadline: d,
        });
      }
    }
    return items.sort((a, b) => a.date.getTime() - b.date.getTime());
  }, [programsWithRelations]);

  const monthDays = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentMonth), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(currentMonth), { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  const supabaseUrl = getSupabaseUrl();
  const liveFeedUrl =
    supabaseUrl && settings.ics_token
      ? `${supabaseUrl}/functions/v1/ics-feed?token=${settings.ics_token}`
      : null;

  const handleDownloadIcs = () => {
    const ics = generateIcsContent(programsWithRelations, settings.timezone);
    downloadTextFile('admissions-deadlines.ics', ics, 'text/calendar;charset=utf-8');
  };

  const handleCopyFeed = async () => {
    if (!liveFeedUrl) return;
    await navigator.clipboard.writeText(liveFeedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Deadlines Calendar</h1>
          <p className="text-sm text-muted-foreground">
            Month and agenda views of all dated rounds, plus Google Calendar ICS export & live subscription.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border bg-card p-0.5">
            <Button
              size="sm"
              variant={view === 'month' ? 'default' : 'ghost'}
              onClick={() => setView('month')}
            >
              <CalendarIcon className="h-3.5 w-3.5" /> Month
            </Button>
            <Button
              size="sm"
              variant={view === 'agenda' ? 'default' : 'ghost'}
              onClick={() => setView('agenda')}
            >
              <List className="h-3.5 w-3.5" /> Agenda
            </Button>
          </div>
          <Button variant="outline" size="sm" onClick={handleDownloadIcs}>
            <Download className="h-3.5 w-3.5" /> Download .ics
          </Button>
        </div>
      </div>

      {/* Live Google Calendar Subscription Banner */}
      <Card>
        <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs space-y-0.5">
            <div className="font-semibold text-sm">Google Calendar Live Subscription (Free & Global)</div>
            {liveFeedUrl ? (
              <p className="text-muted-foreground break-all">
                Paste this URL in Google Calendar → <em>Other calendars → From URL</em>:{' '}
                <code className="px-1.5 py-0.5 rounded bg-muted text-foreground">{liveFeedUrl}</code>
              </p>
            ) : (
              <p className="text-muted-foreground">
                Use <strong>Download .ics</strong> right now, or connect Supabase & deploy the included{' '}
                <code className="px-1 py-0.5 rounded bg-muted">ics-feed</code> Edge Function for a live auto-updating subscription URL.
              </p>
            )}
          </div>
          {liveFeedUrl && (
            <Button size="sm" variant="secondary" onClick={handleCopyFeed} className="shrink-0">
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy Feed URL'}
            </Button>
          )}
        </CardContent>
      </Card>

      {view === 'month' ? (
        <Card>
          <div className="p-4 border-b flex items-center justify-between">
            <h2 className="font-semibold text-base">{format(currentMonth, 'MMMM yyyy')}</h2>
            <div className="flex items-center gap-1.5">
              <Button variant="outline" size="icon" onClick={() => setCurrentMonth((m) => subMonths(m, 1))}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={() => setCurrentMonth(new Date())}>
                Today
              </Button>
              <Button variant="outline" size="icon" onClick={() => setCurrentMonth((m) => addMonths(m, 1))}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-7 border-b bg-muted/40 text-center text-xs font-semibold text-muted-foreground py-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 divide-x divide-y">
            {monthDays.map((day) => {
              const dayEvents = events.filter((e) => isSameDay(e.date, day));
              const inMonth = isSameMonth(day, currentMonth);
              const isToday = isSameDay(day, new Date());
              return (
                <div
                  key={day.toISOString()}
                  className={cn(
                    'min-h-[96px] p-1.5 sm:p-2 space-y-1',
                    !inMonth && 'bg-muted/20 text-muted-foreground/60'
                  )}
                >
                  <div
                    className={cn(
                      'text-xs font-medium w-6 h-6 flex items-center justify-center rounded-full',
                      isToday && 'bg-primary text-primary-foreground font-bold'
                    )}
                  >
                    {format(day, 'd')}
                  </div>
                  <div className="space-y-1">
                    {dayEvents.slice(0, 3).map((ev) => {
                      const band = getUrgencyBand(ev.deadline);
                      const meta = urgencyMeta(band);
                      return (
                        <Link
                          key={ev.id}
                          href={`/programs?id=${ev.programId}`}
                          className={cn(
                            'block truncate rounded px-1.5 py-0.5 text-[10px] font-medium border',
                            meta.badgeClass
                          )}
                          title={`${ev.schoolName} — ${ev.programName} (${ev.roundLabel})`}
                        >
                          {ev.schoolName} · {ev.roundLabel}
                        </Link>
                      );
                    })}
                    {dayEvents.length > 3 && (
                      <div className="text-[10px] text-muted-foreground pl-1">
                        +{dayEvents.length - 3} more
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      ) : (
        <div className="space-y-2.5">
          {events.map((ev) => {
            const band = getUrgencyBand(ev.deadline);
            const meta = urgencyMeta(band);
            return (
              <Link
                key={ev.id}
                href={`/programs?id=${ev.programId}`}
                className={cn(
                  'block rounded-xl border bg-card p-4 hover:shadow-sm transition-shadow',
                  meta.borderClass
                )}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="font-semibold text-sm">
                      {ev.schoolName} — {ev.programName}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">{ev.roundLabel}</div>
                    <div className="mt-1">
                      <DualTimezoneDate
                        iso={ev.iso}
                        schoolTimezone={ev.schoolTz}
                        userTimezone={settings.timezone}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <ConfidenceBadge deadline={ev.deadline} compact />
                    <span className={cn('rounded-full border px-2.5 py-0.5 text-xs font-semibold', meta.badgeClass)}>
                      {meta.label}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
