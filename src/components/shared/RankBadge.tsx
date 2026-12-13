'use client';

import React from 'react';
import { Award, Sparkles } from 'lucide-react';
import type { School } from '@/lib/database.types';
import { cn } from '@/lib/utils';

const TIER_STYLES: Record<string, string> = {
  'S-Tier':
    'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-700',
  'Tier 1':
    'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-700',
  'Tier 2':
    'bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-700',
  'Tier 3':
    'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700',
};

export function RankBadge({
  school,
  compact = false,
}: {
  school: School;
  compact?: boolean;
}) {
  const tier = school.global_tier || 'Tier 2';
  const score = school.credibility_score ?? 75;
  const tierClass = TIER_STYLES[tier] || TIER_STYLES['Tier 2'];

  return (
    <div className={cn('space-y-1', compact && 'space-y-0.5')}>
      <div className="flex flex-wrap items-center gap-1.5">
        <span
          className={cn(
            'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold',
            tierClass
          )}
          title={school.ranking_summary || `${tier} · Credibility ${score}/100`}
        >
          <Award className="h-3 w-3 shrink-0" />
          {tier}
        </span>
        <span className="text-xs font-bold tabular-nums text-foreground">
          {score}
          <span className="text-[10px] font-normal text-muted-foreground">/100</span>
        </span>
        {school.is_new_discovery && (
          <span className="inline-flex items-center gap-0.5 rounded-full bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200 px-1.5 py-0.5 text-[10px] font-semibold">
            <Sparkles className="h-2.5 w-2.5" /> Web New
          </span>
        )}
      </div>
      {!compact && school.ranking_summary && (
        <div className="text-[11px] text-muted-foreground leading-snug line-clamp-2">
          {school.ranking_summary}
        </div>
      )}
    </div>
  );
}
