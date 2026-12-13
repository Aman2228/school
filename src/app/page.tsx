'use client';

import React from 'react';
import { useStore } from '@/lib/store';
import { WelcomeBanner } from '@/components/dashboard/WelcomeBanner';
import { NextUpStrip } from '@/components/dashboard/NextUpStrip';
import { StatsRow } from '@/components/dashboard/StatsRow';
import { PipelineBoard } from '@/components/dashboard/PipelineBoard';
import { Skeleton } from '@/components/ui/primitives';

export default function DashboardPage() {
  const { loading } = useStore();

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-36 w-full rounded-2xl" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-44 rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-20 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <WelcomeBanner />
      <NextUpStrip />
      <StatsRow />
      <PipelineBoard />
    </div>
  );
}
