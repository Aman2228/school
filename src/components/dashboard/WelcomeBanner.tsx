'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AlertCircle, Clock, ShieldAlert, ArrowRight, Globe, RefreshCw } from 'lucide-react';
import { useStore } from '@/lib/store';
import { isDeadlineStale } from '@/lib/deadlines';
import { differenceInDays } from 'date-fns';
import { Button } from '@/components/ui/primitives';

export function WelcomeBanner() {
  const {
    schools,
    programs,
    deadlines,
    previousOpenedAt,
    settings,
    syncMeta,
    syncingLive,
    refreshLiveCatalog,
  } = useStore();
  const [syncMsg, setSyncMsg] = useState<string | null>(null);

  const metrics = useMemo(() => {
    const now = new Date();
    const prev = previousOpenedAt ? new Date(previousOpenedAt) : null;

    let dueNext7 = 0;
    let closedSinceLast = 0;
    let unverifiedOrStale = 0;

    for (const d of deadlines) {
      if (isDeadlineStale(d, now)) {
        unverifiedOrStale += 1;
      }
      if (!d.deadline_at) continue;
      const dt = new Date(d.deadline_at);
      if (Number.isNaN(dt.getTime())) continue;
      if (dt.getTime() > now.getTime() && differenceInDays(dt, now) <= 7) {
        dueNext7 += 1;
      }
      if (prev && dt.getTime() > prev.getTime() && dt.getTime() <= now.getTime()) {
        closedSinceLast += 1;
      }
    }

    const indiaSchools = schools.filter((s) => (s.region ?? (s.country === 'India' ? 'India' : 'Abroad')) === 'India').length;
    const abroadSchools = schools.length - indiaSchools;

    return { dueNext7, closedSinceLast, unverifiedOrStale, indiaSchools, abroadSchools };
  }, [deadlines, previousOpenedAt, schools]);

  const handleRefresh = async () => {
    const res = await refreshLiveCatalog();
    setSyncMsg(
      res.updated > 0
        ? `Pulled ${res.updated} fresh update(s) from live web feed.`
        : `Up to date (${res.totalSchools} ranked schools).`
    );
    setTimeout(() => setSyncMsg(null), 4000);
  };

  const formattedSync = syncMeta.last_synced_at
    ? new Date(syncMeta.last_synced_at).toLocaleString('en-IN', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : 'Baseline';

  return (
    <div className="rounded-2xl border bg-gradient-to-r from-primary/10 via-card to-card p-5 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Admissions Command Center</h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Tracking <span className="font-semibold text-foreground">{schools.length} ranked schools</span> ({metrics.indiaSchools} India · {metrics.abroadSchools} Abroad) &amp; <span className="font-semibold text-foreground">{programs.length} programs</span> in {settings.timezone}.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Button size="sm" variant="outline" onClick={handleRefresh} disabled={syncingLive}>
            <RefreshCw className={`h-3.5 w-3.5 ${syncingLive ? 'animate-spin' : ''}`} />
            {syncingLive ? 'Syncing...' : 'Pull Live Data'}
          </Button>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            <Globe className="h-3.5 w-3.5" /> Live Web Search
          </Link>
        </div>
      </div>

      {/* Live Web Sync Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-background/70 px-3.5 py-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-medium text-foreground">
            Live Web Engine:{' '}
            {syncMeta.sync_source === 'github-actions-web'
              ? 'Auto-Synced from Live Web'
              : 'Ready for Nightly Web Sync'}
          </span>
          <span className="text-muted-foreground">· Last updated {formattedSync}</span>
          {syncMsg && <span className="text-primary font-medium">· {syncMsg}</span>}
        </div>
        <Link
          href="/programs"
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
        >
          Browse ranked catalog <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="flex items-center gap-3 rounded-xl border bg-background/80 px-3.5 py-2.5">
          <div className="h-9 w-9 rounded-lg bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 flex items-center justify-center shrink-0">
            <Clock className="h-4 w-4" />
          </div>
          <div>
            <div className="text-lg font-bold leading-none">{metrics.dueNext7}</div>
            <div className="text-xs text-muted-foreground mt-0.5">Deadlines in next 7 days</div>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border bg-background/80 px-3.5 py-2.5">
          <div className="h-9 w-9 rounded-lg bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 flex items-center justify-center shrink-0">
            <AlertCircle className="h-4 w-4" />
          </div>
          <div>
            <div className="text-lg font-bold leading-none">{metrics.closedSinceLast}</div>
            <div className="text-xs text-muted-foreground mt-0.5">Closed since your last visit</div>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border bg-background/80 px-3.5 py-2.5">
          <div className="h-9 w-9 rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 flex items-center justify-center shrink-0">
            <ShieldAlert className="h-4 w-4" />
          </div>
          <div>
            <div className="text-lg font-bold leading-none">{metrics.unverifiedOrStale}</div>
            <div className="text-xs text-muted-foreground mt-0.5">Deadlines queued for web verify</div>
          </div>
        </div>
      </div>
    </div>
  );
}
