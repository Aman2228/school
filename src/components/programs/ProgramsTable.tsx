'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
  type SortingState,
} from '@tanstack/react-table';
import {
  Search,
  ArrowUpDown,
  PlusCircle,
  SkipForward,
  ExternalLink,
  SlidersHorizontal,
  Sparkles,
  X,
  Award,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '@/lib/store';
import {
  APPLICATION_STATUSES,
  DEGREE_TYPES,
  GLOBAL_TIERS,
  type ProgramWithRelations,
} from '@/lib/database.types';
import { resolveNextDeadline, urgencyMeta, formatShortDate, isDeadlineStale } from '@/lib/deadlines';
import { formatMoney, cn } from '@/lib/utils';
import { SchoolAvatar } from '@/components/shared/SchoolAvatar';
import { ConfidenceBadge } from '@/components/shared/ConfidenceBadge';
import { RankBadge } from '@/components/shared/RankBadge';
import { Button, Input, Select, Badge } from '@/components/ui/primitives';

interface TableRowItem {
  program: ProgramWithRelations;
  credibilityScore: number;
  nextDeadlineTs: number;
  nextDeadlineObj: ReturnType<typeof resolveNextDeadline>;
}

const columnHelper = createColumnHelper<TableRowItem>();

type PresetId =
  | 'all'
  | 's-tier'
  | 'indian-schools'
  | 'abroad-schools'
  | 'deferred-mba'
  | 'freshers-mim'
  | 'closing-30'
  | 'no-gmat'
  | 'needs-verify'
  | 'shortlisted';

const PRESETS: { id: PresetId; label: string }[] = [
  { id: 'all', label: 'All Ranked' },
  { id: 's-tier', label: 'S-Tier Elite' },
  { id: 'indian-schools', label: 'India' },
  { id: 'abroad-schools', label: 'Abroad' },
  { id: 'deferred-mba', label: 'Deferred MBAs' },
  { id: 'freshers-mim', label: 'Freshers MiM' },
  { id: 'closing-30', label: 'Closing in 30d' },
  { id: 'needs-verify', label: 'Needs Verify' },
  { id: 'shortlisted', label: 'My Applications' },
];

export function ProgramsTable({ onSelectProgram }: { onSelectProgram: (id: string) => void }) {
  const { programsWithRelations, setApplicationStatus, verifyDeadlineNow, settings } = useStore();

  const [search, setSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState('all');
  const [tierFilter, setTierFilter] = useState('all');
  const [country, setCountry] = useState('all');
  const [degreeType, setDegreeType] = useState('all');
  const [testFilter, setTestFilter] = useState('all');
  const [waiverOnly, setWaiverOnly] = useState(false);
  const [freshersOnly, setFreshersOnly] = useState(false);
  const [withinDays, setWithinDays] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [maxTuition, setMaxTuition] = useState<string>('');
  const [activePreset, setActivePreset] = useState<PresetId>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [sorting, setSorting] = useState<SortingState>([{ id: 'rank', desc: true }]);

  const countries = useMemo(
    () => Array.from(new Set(programsWithRelations.map((p) => p.school.country))).sort(),
    [programsWithRelations]
  );

  const applyPreset = (preset: PresetId) => {
    setActivePreset(preset);
    setRegionFilter('all');
    setTierFilter('all');
    setCountry('all');
    setDegreeType('all');
    setTestFilter('all');
    setWaiverOnly(false);
    setFreshersOnly(false);
    setWithinDays('all');
    setStatusFilter('all');
    setMaxTuition('');

    if (preset === 's-tier') setTierFilter('S-Tier');
    if (preset === 'indian-schools') setRegionFilter('India');
    if (preset === 'abroad-schools') setRegionFilter('Abroad');
    if (preset === 'deferred-mba') setDegreeType('Deferred MBA');
    if (preset === 'closing-30') {
      setWithinDays('30');
      setSorting([{ id: 'nextDeadline', desc: false }]);
    }
    if (preset === 'no-gmat') setTestFilter('NO_GMAT');
    if (preset === 'freshers-mim') {
      setDegreeType('MiM');
      setFreshersOnly(true);
    }
    if (preset === 'shortlisted') setStatusFilter('ACTIVE_ONLY');
  };

  const resetFilters = () => {
    setSearch('');
    applyPreset('all');
    setSorting([{ id: 'rank', desc: true }]);
  };

  const tableData = useMemo<TableRowItem[]>(() => {
    const now = new Date();
    const q = search.trim().toLowerCase();

    return programsWithRelations
      .map((program) => {
        const nextDeadlineObj = resolveNextDeadline(program.deadlines, now);
        let nextDeadlineTs = Number.MAX_SAFE_INTEGER;
        if (nextDeadlineObj.status === 'open' && nextDeadlineObj.deadline?.deadline_at) {
          nextDeadlineTs = new Date(nextDeadlineObj.deadline.deadline_at).getTime();
        } else if (nextDeadlineObj.status === 'rolling') {
          nextDeadlineTs = Number.MAX_SAFE_INTEGER - 2;
        } else if (nextDeadlineObj.status === 'unknown') {
          nextDeadlineTs = Number.MAX_SAFE_INTEGER - 1;
        }
        return {
          program,
          credibilityScore: program.school.credibility_score ?? 75,
          nextDeadlineTs,
          nextDeadlineObj,
        };
      })
      .filter(({ program, nextDeadlineObj }) => {
        if (q) {
          const hay = `${program.school.name} ${program.school.country} ${program.school.city ?? ''} ${program.school.ranking_summary ?? ''} ${program.school.global_tier ?? ''} ${program.name} ${program.degree_type} ${program.tests_accepted.join(' ')} ${program.notes ?? ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        const schoolRegion =
          program.school.region ?? (program.school.country.toLowerCase() === 'india' ? 'India' : 'Abroad');
        if (regionFilter !== 'all' && schoolRegion !== regionFilter) return false;
        if (tierFilter !== 'all' && (program.school.global_tier || 'Tier 2') !== tierFilter) return false;
        if (country !== 'all' && program.school.country !== country) return false;
        if (degreeType !== 'all' && program.degree_type !== degreeType) return false;
        if (waiverOnly && !program.test_waiver_possible) return false;
        if (freshersOnly && !program.accepts_freshers) return false;

        if (testFilter === 'NO_GMAT') {
          const hasNoGmat =
            program.test_waiver_possible ||
            program.tests_accepted.some((t) => ['none', 'optional', 'no gmat'].includes(t.toLowerCase())) ||
            !program.tests_accepted.some((t) => t.toUpperCase().includes('GMAT'));
          if (!hasNoGmat) return false;
        } else if (testFilter !== 'all') {
          if (!program.tests_accepted.some((t) => t.toUpperCase().includes(testFilter.toUpperCase()))) {
            return false;
          }
        }

        if (withinDays !== 'all') {
          const limit = Number(withinDays);
          if (nextDeadlineObj.status !== 'open' || nextDeadlineObj.daysLeft === null || nextDeadlineObj.daysLeft > limit) {
            return false;
          }
        }

        if (activePreset === 'needs-verify') {
          if (!program.deadlines.some((d) => isDeadlineStale(d, now))) return false;
        }

        if (statusFilter === 'ACTIVE_ONLY') {
          if (!program.application || program.application.status === 'skipped') return false;
        } else if (statusFilter === 'untracked') {
          if (program.application) return false;
        } else if (statusFilter !== 'all') {
          if (program.application?.status !== statusFilter) return false;
        }

        if (maxTuition && program.tuition !== null) {
          if (program.tuition > Number(maxTuition)) return false;
        }

        return true;
      });
  }, [
    programsWithRelations,
    search,
    regionFilter,
    tierFilter,
    country,
    degreeType,
    testFilter,
    waiverOnly,
    freshersOnly,
    withinDays,
    statusFilter,
    maxTuition,
    activePreset,
  ]);

  const columns = useMemo(
    () => [
      columnHelper.accessor('credibilityScore', {
        id: 'rank',
        header: 'Credibility & Rank',
        cell: (info) => (
          <div className="min-w-[160px] max-w-[210px]">
            <RankBadge school={info.row.original.program.school} />
          </div>
        ),
      }),
      columnHelper.accessor((row) => `${row.program.school.name} ${row.program.name}`, {
        id: 'program',
        header: 'School & Program',
        cell: (info) => {
          const p = info.row.original.program;
          return (
            <button
              type="button"
              onClick={() => onSelectProgram(p.id)}
              className="flex items-center gap-3 text-left group min-w-[220px]"
            >
              <SchoolAvatar name={p.school.name} logoUrl={p.school.logo_url} size="sm" />
              <div className="min-w-0">
                <div className="font-semibold text-sm group-hover:text-primary transition-colors truncate">
                  {p.school.name}
                </div>
                <div className="text-xs text-muted-foreground truncate">{p.name}</div>
                <div className="flex flex-wrap items-center gap-1 mt-1">
                  <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                    {p.degree_type}
                  </Badge>
                  <span className="text-[11px] text-muted-foreground">
                    {p.school.city ? `${p.school.city}, ` : ''}
                    {p.school.country}
                  </span>
                </div>
              </div>
            </button>
          );
        },
      }),
      columnHelper.accessor('nextDeadlineTs', {
        id: 'nextDeadline',
        header: 'Next Deadline & Rounds',
        cell: (info) => {
          const { nextDeadlineObj } = info.row.original;
          const meta = urgencyMeta(nextDeadlineObj.urgency);
          return (
            <div className="space-y-1 min-w-[175px]">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className={cn('rounded-full border px-2 py-0.5 text-[11px] font-semibold', meta.badgeClass)}>
                  {nextDeadlineObj.status === 'open'
                    ? `${nextDeadlineObj.daysLeft}d ${nextDeadlineObj.hoursLeft}h`
                    : nextDeadlineObj.status === 'rolling'
                      ? 'Rolling'
                      : nextDeadlineObj.status === 'closed'
                        ? 'Closed'
                        : 'TBD'}
                </span>
                <span className="text-xs font-medium">
                  {nextDeadlineObj.deadline?.deadline_at
                    ? formatShortDate(nextDeadlineObj.deadline.deadline_at, settings.timezone)
                    : nextDeadlineObj.deadline?.round_label ?? '—'}
                </span>
              </div>
              <div className="text-[11px] text-muted-foreground">
                {nextDeadlineObj.deadline?.round_label ? `${nextDeadlineObj.deadline.round_label} · ` : ''}
                {nextDeadlineObj.openRounds}/{nextDeadlineObj.totalRounds} rounds open
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {nextDeadlineObj.deadline && <ConfidenceBadge deadline={nextDeadlineObj.deadline} compact />}
                {nextDeadlineObj.deadline && isDeadlineStale(nextDeadlineObj.deadline) && (
                  <button
                    type="button"
                    onClick={() => {
                      const url = nextDeadlineObj.deadline?.source_url || info.row.original.program.official_url;
                      if (url) window.open(url, '_blank', 'noopener,noreferrer');
                      verifyDeadlineNow(nextDeadlineObj.deadline!.id);
                    }}
                    className="inline-flex items-center gap-0.5 rounded border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200"
                    title="Open official source & mark verified"
                  >
                    <ShieldCheck className="h-2.5 w-2.5" /> Verify
                  </button>
                )}
              </div>
            </div>
          );
        },
      }),
      columnHelper.accessor((row) => row.program.tests_accepted.join(', '), {
        id: 'tests',
        header: 'Exams Accepted',
        cell: (info) => {
          const p = info.row.original.program;
          return (
            <div className="space-y-1 min-w-[135px]">
              <div className="flex flex-wrap gap-1">
                {p.tests_accepted.length > 0 ? (
                  p.tests_accepted.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-muted px-1.5 py-0.5 text-[11px] font-medium text-foreground"
                    >
                      {t}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-muted-foreground">Check site</span>
                )}
              </div>
              <div className="text-[11px] text-muted-foreground">
                {p.test_waiver_possible ? 'Waiver/Optional' : 'Exam req.'} ·{' '}
                {p.accepts_freshers ? 'Freshers OK' : 'Exp. req.'}
              </div>
            </div>
          );
        },
      }),
      columnHelper.accessor((row) => row.program.tuition ?? Number.MAX_SAFE_INTEGER, {
        id: 'tuition',
        header: 'Tuition & Fee',
        cell: (info) => {
          const p = info.row.original.program;
          return (
            <div className="text-xs space-y-0.5 min-w-[105px]">
              <div className="font-semibold tabular-nums">{formatMoney(p.tuition, p.currency)}</div>
              <div className="text-[11px] text-muted-foreground">
                App: {formatMoney(p.application_fee, p.currency)}
              </div>
              {p.duration_months && (
                <div className="text-[11px] text-muted-foreground">{p.duration_months} mo</div>
              )}
            </div>
          );
        },
      }),
      columnHelper.accessor((row) => row.program.application?.status ?? 'untracked', {
        id: 'status',
        header: 'My Status',
        cell: (info) => {
          const p = info.row.original.program;
          const st = p.application?.status;
          const meta = APPLICATION_STATUSES.find((s) => s.value === st);
          return (
            <div className="flex items-center gap-1.5 min-w-[150px]">
              {meta ? (
                <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-medium', meta.color)}>
                  {meta.label}
                </span>
              ) : (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setApplicationStatus(p.id, 'shortlisted')}
                  title="Add to my applications"
                >
                  <PlusCircle className="h-3.5 w-3.5" /> Track
                </Button>
              )}
              {st !== 'skipped' && (
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7 text-muted-foreground"
                  onClick={() => setApplicationStatus(p.id, 'skipped')}
                  title="Mark skipped"
                >
                  <SkipForward className="h-3.5 w-3.5" />
                </Button>
              )}
              {p.official_url && (
                <a
                  href={p.official_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 text-muted-foreground hover:text-primary"
                  title="Open official admissions page"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          );
        },
      }),
    ],
    [onSelectProgram, setApplicationStatus, verifyDeadlineNow, settings.timezone]
  );

  const table = useReactTable({
    data: tableData,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const isRankSorted = sorting[0]?.id === 'rank';

  return (
    <div className="space-y-4">
      {/* Preset chips */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground mr-1">
          <Sparkles className="h-3.5 w-3.5" /> Views:
        </span>
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => applyPreset(preset.id)}
            className={cn(
              'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
              activePreset === preset.id
                ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                : 'bg-card text-muted-foreground hover:text-foreground hover:bg-accent'
            )}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Search, Quick Sort Toggle & Filter Toggle */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-2.5" />
          <Input
            id="global-program-search"
            placeholder="Search schools, rankings (FT, M7, NIRF), exams (GMAT, CAT, XAT, SNAP), cities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-1.5">
          <Button
            variant={isRankSorted ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSorting([{ id: 'rank', desc: true }])}
            title="Sort by credibility & popularity score"
          >
            <Award className="h-3.5 w-3.5" /> Top Ranked
          </Button>
          <Button
            variant={!isRankSorted ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSorting([{ id: 'nextDeadline', desc: false }])}
            title="Sort by soonest open deadline"
          >
            <Clock className="h-3.5 w-3.5" /> Soonest
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShowFilters((v) => !v)}>
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filters
          </Button>
          {(search ||
            activePreset !== 'all' ||
            regionFilter !== 'all' ||
            tierFilter !== 'all' ||
            country !== 'all' ||
            degreeType !== 'all' ||
            testFilter !== 'all' ||
            withinDays !== 'all' ||
            statusFilter !== 'all' ||
            waiverOnly ||
            freshersOnly ||
            maxTuition) && (
            <Button variant="ghost" size="sm" onClick={resetFilters}>
              <X className="h-4 w-4" /> Reset
            </Button>
          )}
        </div>
      </div>

      {/* Filter Drawer */}
      {showFilters && (
        <div className="rounded-xl border bg-card p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1">Region</label>
            <Select value={regionFilter} onChange={(e) => setRegionFilter(e.target.value)}>
              <option value="all">India + Abroad</option>
              <option value="India">India Only</option>
              <option value="Abroad">Abroad Only</option>
            </Select>
          </div>

          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1">Credibility Tier</label>
            <Select value={tierFilter} onChange={(e) => setTierFilter(e.target.value)}>
              <option value="all">All tiers</option>
              {GLOBAL_TIERS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1">Country</label>
            <Select value={country} onChange={(e) => setCountry(e.target.value)}>
              <option value="all">All countries</option>
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1">Degree Type</label>
            <Select value={degreeType} onChange={(e) => setDegreeType(e.target.value)}>
              <option value="all">All degree types</option>
              {DEGREE_TYPES.map((dt) => (
                <option key={dt} value={dt}>
                  {dt}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1">Exam Accepted</label>
            <Select value={testFilter} onChange={(e) => setTestFilter(e.target.value)}>
              <option value="all">Any exam</option>
              <option value="GMAT">GMAT</option>
              <option value="GRE">GRE</option>
              <option value="CAT">CAT</option>
              <option value="XAT">XAT</option>
              <option value="SNAP">SNAP</option>
              <option value="NMAT">NMAT</option>
              <option value="TAGE MAGE">TAGE MAGE</option>
              <option value="NO_GMAT">No GMAT / Waiver possible</option>
            </Select>
          </div>

          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1">Next Deadline Window</label>
            <Select value={withinDays} onChange={(e) => setWithinDays(e.target.value)}>
              <option value="all">Any time</option>
              <option value="30">Within 30 days</option>
              <option value="60">Within 60 days</option>
              <option value="90">Within 90 days</option>
            </Select>
          </div>

          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1">Application Status</label>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All statuses</option>
              <option value="ACTIVE_ONLY">Tracked (not skipped)</option>
              <option value="untracked">Not tracked yet</option>
              {APPLICATION_STATUSES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1">Max Tuition (local currency)</label>
            <Input
              type="number"
              placeholder="e.g. 50000"
              value={maxTuition}
              onChange={(e) => setMaxTuition(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-4 sm:col-span-2 lg:col-span-4 pt-1">
            <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={freshersOnly}
                onChange={(e) => setFreshersOnly(e.target.checked)}
                className="rounded border-input"
              />
              Accepts freshers only
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={waiverOnly}
                onChange={(e) => setWaiverOnly(e.target.checked)}
                className="rounded border-input"
              />
              Test waiver / optional only
            </label>
          </div>
        </div>
      )}

      {/* Results count */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Showing <strong className="text-foreground">{tableData.length}</strong> of {programsWithRelations.length} ranked programs
        </span>
        <Link href="/compare" className="text-primary hover:underline font-medium">
          Compare up to 4 programs →
        </Link>
      </div>

      {/* Table */}
      <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-muted/50 border-b text-xs uppercase tracking-wider text-muted-foreground">
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id}>
                  {hg.headers.map((header) => (
                    <th key={header.id} className="px-4 py-3 font-semibold">
                      <button
                        type="button"
                        onClick={header.column.getToggleSortingHandler()}
                        className="inline-flex items-center gap-1 hover:text-foreground"
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y">
              {table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} className="px-4 py-12 text-center text-sm text-muted-foreground">
                    No programs match your current filters. Try resetting filters or searching the live web in Data Admin.
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="hover:bg-muted/30 transition-colors">
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-3 align-top">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
