'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Clock, ShieldAlert, CheckSquare, Globe, RefreshCw } from 'lucide-react';
import { useStore } from '@/lib/store';
import { isDeadlineStale } from '@/lib/deadlines';
import { differenceInDays } from 'date-fns';
import { Button } from '@/components/ui/primitives';

export function WelcomeBanner() {
  const {
    schools,
    programs,
    deadlines,
    applications,
    syncMeta,
    syncingLive,
    refreshLiveCatalog,
  } = useStore();
  const [syncMsg, setSyncMsg] = useState<string | null>(null);

  const metrics = useMemo(() => {
    const now = new Date();
    let dueNext7 = 0;
    let needsVerify = 0;

    for (const d of deadlines) {
      if (isDeadlineStale(d, now)) needsVerify += 1;
      if (!d.deadline_at) continue;
      const dt = new Date(d.deadline_at);
      if (Number.isNaN(dt.getTime())) continue;
      if (dt.getTime() > now.getTime() && differenceInDays(dt, now) <= 7) {
        dueNext7 += 1;
      }
    }

    const activeApps = applications.filter((a) => a.status !== 'skipped').length;
    return { dueNext7, needsVerify, activeApps };
  }, [deadlines, applications]);

  const handleRefresh = async () => {
    const res = await refreshLiveCatalog();
    setSyncMsg(
      res.updated > 0 ? `+${res.updated} updates synced` : 'Up to date'
    );
    setTimeout(() => setSyncMsg(null), 3500);
  };

  const lastSync = syncMeta.last_synced_at
    ? new Date(syncMeta.last_synced_at).toLocaleDateString('en-IN', {
        month: 'short',
        day: 'numeric',
      })
    : 'Baseline';

  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Admissions Tracker</h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            {schools.length} ranked schools · {programs.length} programs · Synced {lastSync}
            {syncMsg ? ` · ${syncMsg}` : ''}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button size="sm" variant="outline" onClick={handleRefresh} disabled={syncingLive}>
            <RefreshCw className={`h-3.5 w-3.5 ${syncingLive ? 'animate-spin' : ''}`} />
            {syncingLive ? 'Syncing...' : 'Pull Live Data'}
          </Button>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            <Globe className="h-3.5 w-3.5" /> Live Fetch
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Link
          href="/programs"
          className="flex items-center gap-3 rounded-xl border bg-background px-3.5 py-2.5 hover:bg-accent/50 transition-colors"
        >
          <div className="h-9 w-9 rounded-lg bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 flex items-center justify-center shrink-0">
            <Clock className="h-4 w-4" />
          </div>
          <div>
            <div className="text-lg font-bold leading-none">{metrics.dueNext7}</div>
            <div className="text-xs text-muted-foreground mt-0.5">Due in next 7 days</div>
          </div>
        </Link>

        <Link
          href="/programs"
          className="flex items-center gap-3 rounded-xl border bg-background px-3.5 py-2.5 hover:bg-accent/50 transition-colors"
        >
          <div className="h-9 w-9 rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 flex items-center justify-center shrink-0">
            <ShieldAlert className="h-4 w-4" />
          </div>
          <div>
            <div className="text-lg font-bold leading-none">{metrics.needsVerify}</div>
            <div className="text-xs text-muted-foreground mt-0.5">Needs verification</div>
          </div>
        </Link>

        <Link
          href="/programs"
          className="flex items-center gap-3 rounded-xl border bg-background px-3.5 py-2.5 hover:bg-accent/50 transition-colors"
        >
          <div className="h-9 w-9 rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 flex items-center justify-center shrink-0">
            <CheckSquare className="h-4 w-4" />
          </div>
          <div>
            <div className="text-lg font-bold leading-none">{metrics.activeApps}</div>
            <div className="text-xs text-muted-foreground mt-0.5">Tracked applications</div>
          </div>
        </Link>
      </div>
    </div>
  );
}
