'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { GripVertical } from 'lucide-react';
import { useStore } from '@/lib/store';
import { APPLICATION_STATUSES, type ApplicationStatus } from '@/lib/database.types';
import { resolveNextDeadline, formatShortDate } from '@/lib/deadlines';
import { SchoolAvatar } from '@/components/shared/SchoolAvatar';
import { cn } from '@/lib/utils';

const BOARD_COLUMNS: ApplicationStatus[] = [
  'shortlisted',
  'preparing',
  'applied',
  'interview',
  'offer',
  'waitlisted',
];

export function PipelineBoard() {
  const { programsWithRelations, setApplicationStatus, settings } = useStore();
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverCol, setDragOverCol] = useState<ApplicationStatus | null>(null);

  const grouped = useMemo(() => {
    const map = new Map<ApplicationStatus, typeof programsWithRelations>();
    for (const col of BOARD_COLUMNS) map.set(col, []);
    for (const p of programsWithRelations) {
      const st = p.application?.status;
      if (st && map.has(st)) {
        map.get(st)!.push(p);
      }
    }
    return map;
  }, [programsWithRelations]);

  const handleDrop = async (status: ApplicationStatus) => {
    setDragOverCol(null);
    if (!draggingId) return;
    await setApplicationStatus(draggingId, status);
    setDraggingId(null);
  };

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Application Pipeline Board
          </h2>
          <p className="text-xs text-muted-foreground">
            Drag cards across columns to update status (or change status inline on mobile).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        {BOARD_COLUMNS.map((colStatus) => {
          const meta = APPLICATION_STATUSES.find((s) => s.value === colStatus)!;
          const items = grouped.get(colStatus) || [];
          const isOver = dragOverCol === colStatus;

          return (
            <div
              key={colStatus}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverCol(colStatus);
              }}
              onDragLeave={() => setDragOverCol(null)}
              onDrop={() => handleDrop(colStatus)}
              className={cn(
                'rounded-xl border bg-muted/30 p-3 min-h-[220px] flex flex-col gap-2.5 transition-colors',
                isOver && 'border-primary bg-primary/5 ring-2 ring-primary/20'
              )}
            >
              <div className="flex items-center justify-between">
                <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-semibold', meta.color)}>
                  {meta.label}
                </span>
                <span className="text-xs font-semibold text-muted-foreground">{items.length}</span>
              </div>

              <div className="space-y-2 flex-1">
                {items.length === 0 ? (
                  <div className="rounded-lg border border-dashed py-8 px-2 text-center text-[11px] text-muted-foreground">
                    Drop a program here
                  </div>
                ) : (
                  items.map((p) => {
                    const next = resolveNextDeadline(p.deadlines);
                    return (
                      <div
                        key={p.id}
                        draggable
                        onDragStart={() => setDraggingId(p.id)}
                        onDragEnd={() => {
                          setDraggingId(null);
                          setDragOverCol(null);
                        }}
                        className="rounded-lg border bg-card p-2.5 shadow-sm cursor-grab active:cursor-grabbing hover:border-primary/50 transition-colors space-y-2"
                      >
                        <div className="flex items-start gap-2">
                          <GripVertical className="h-3.5 w-3.5 text-muted-foreground mt-0.5 shrink-0" />
                          <SchoolAvatar name={p.school.name} logoUrl={p.school.logo_url} size="sm" />
                          <div className="min-w-0 flex-1">
                            <Link
                              href={`/programs?id=${p.id}`}
                              className="text-xs font-semibold leading-tight hover:text-primary line-clamp-2"
                            >
                              {p.school.name}
                            </Link>
                            <div className="text-[11px] text-muted-foreground truncate">{p.name}</div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-1 text-[11px] text-muted-foreground pt-1 border-t">
                          <span>
                            {next.status === 'open'
                              ? formatShortDate(next.deadline?.deadline_at ?? null, settings.timezone)
                              : next.status === 'rolling'
                                ? 'Rolling'
                                : next.status === 'closed'
                                  ? 'Closed'
                                  : 'TBD'}
                          </span>
                          <select
                            aria-label={`Change status for ${p.school.name} ${p.name}`}
                            value={colStatus}
                            onChange={(e) => setApplicationStatus(p.id, e.target.value as ApplicationStatus)}
                            className="bg-transparent text-[11px] font-medium text-foreground border rounded px-1 py-0.5"
                          >
                            {APPLICATION_STATUSES.map((st) => (
                              <option key={st.value} value={st.value}>
                                {st.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
