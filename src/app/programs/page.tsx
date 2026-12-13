'use client';

import React, { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useStore } from '@/lib/store';
import { ProgramsTable } from '@/components/programs/ProgramsTable';
import { ProgramDetailPanel } from '@/components/programs/ProgramDetailPanel';
import { Skeleton } from '@/components/ui/primitives';

function ProgramsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedId = searchParams.get('id');
  const { programsWithRelations, loading } = useStore();

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-96 w-full rounded-xl" />
      </div>
    );
  }

  if (selectedId) {
    const found = programsWithRelations.find((p) => p.id === selectedId);
    if (found) {
      return (
        <ProgramDetailPanel
          program={found}
          onBack={() => router.push('/programs')}
        />
      );
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Programs Catalog</h1>
        <p className="text-sm text-muted-foreground">
          Filter by country, degree track, entrance exam, waiver eligibility, tuition, and deadline window.
        </p>
      </div>
      <ProgramsTable onSelectProgram={(id) => router.push(`/programs?id=${id}`)} />
    </div>
  );
}

export default function ProgramsPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full rounded-xl" />}>
      <ProgramsContent />
    </Suspense>
  );
}
