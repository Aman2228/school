'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Plus, X, ExternalLink } from 'lucide-react';
import { useStore } from '@/lib/store';
import { resolveNextDeadline, formatShortDate, urgencyMeta } from '@/lib/deadlines';
import { formatMoney, cn } from '@/lib/utils';
import { SchoolAvatar } from '@/components/shared/SchoolAvatar';
import { ConfidenceBadge } from '@/components/shared/ConfidenceBadge';
import { RankBadge } from '@/components/shared/RankBadge';
import { APPLICATION_STATUSES } from '@/lib/database.types';
import { Button, Card, Select } from '@/components/ui/primitives';

export default function ComparePage() {
  const { programsWithRelations, settings } = useStore();

  const sortedByRank = useMemo(
    () =>
      [...programsWithRelations].sort(
        (a, b) =>
          (b.school.credibility_score ?? 0) - (a.school.credibility_score ?? 0) ||
          a.school.name.localeCompare(b.school.name)
      ),
    [programsWithRelations]
  );

  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    sortedByRank.slice(0, 3).map((p) => p.id)
  );
  const [pickerValue, setPickerValue] = useState('');

  const activeIds = useMemo(() => {
    if (selectedIds.length > 0) return selectedIds;
    return sortedByRank.slice(0, 3).map((p) => p.id);
  }, [selectedIds, sortedByRank]);

  const selectedPrograms = useMemo(
    () =>
      activeIds
        .map((id) => programsWithRelations.find((p) => p.id === id))
        .filter((p): p is (typeof programsWithRelations)[0] => Boolean(p)),
    [activeIds, programsWithRelations]
  );

  const handleAdd = () => {
    if (!pickerValue || activeIds.includes(pickerValue) || activeIds.length >= 4) return;
    setSelectedIds([...activeIds, pickerValue]);
    setPickerValue('');
  };

  const handleRemove = (id: string) => {
    setSelectedIds(activeIds.filter((x) => x !== id));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Compare Programs</h1>
          <p className="text-sm text-muted-foreground">
            Compare up to 4 programs side by side across credibility rank, tuition, exams, rounds, and status.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Select
            value={pickerValue}
            onChange={(e) => setPickerValue(e.target.value)}
            className="w-64"
            disabled={activeIds.length >= 4}
          >
            <option value="">
              {activeIds.length >= 4 ? 'Max 4 programs selected' : 'Pick a program to add...'}
            </option>
            {sortedByRank
              .filter((p) => !activeIds.includes(p.id))
              .map((p) => (
                <option key={p.id} value={p.id}>
                  [{p.school.credibility_score ?? 75}] {p.school.name} — {p.name}
                </option>
              ))}
          </Select>
          <Button onClick={handleAdd} disabled={!pickerValue || activeIds.length >= 4}>
            <Plus className="h-4 w-4" /> Add
          </Button>
        </div>
      </div>

      {selectedPrograms.length === 0 ? (
        <Card className="p-10 text-center text-sm text-muted-foreground">
          Select up to 4 programs above to compare them side by side.
        </Card>
      ) : (
        <div className="rounded-xl border bg-card shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b bg-muted/40">
                <th className="p-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-44">
                  Attribute
                </th>
                {selectedPrograms.map((p) => (
                  <th key={p.id} className="p-4 align-top min-w-[220px]">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <SchoolAvatar name={p.school.name} logoUrl={p.school.logo_url} size="sm" />
                        <div>
                          <Link
                            href={`/programs?id=${p.id}`}
                            className="text-sm font-bold hover:text-primary leading-tight block"
                          >
                            {p.school.name}
                          </Link>
                          <div className="text-xs text-muted-foreground font-normal">{p.name}</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemove(p.id)}
                        className="text-muted-foreground hover:text-destructive p-1"
                        aria-label={`Remove ${p.school.name}`}
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y text-sm">
              <tr>
                <td className="p-4 font-medium text-muted-foreground">Credibility &amp; Rank</td>
                {selectedPrograms.map((p) => (
                  <td key={p.id} className="p-4">
                    <RankBadge school={p.school} />
                    {p.school.accreditations && p.school.accreditations.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {p.school.accreditations.map((a) => (
                          <span key={a} className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium">
                            {a}
                          </span>
                        ))}
                      </div>
                    )}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-medium text-muted-foreground">Location &amp; Track</td>
                {selectedPrograms.map((p) => (
                  <td key={p.id} className="p-4">
                    <div className="font-medium">{p.degree_type}</div>
                    <div className="text-xs text-muted-foreground">
                      {p.school.city ? `${p.school.city}, ` : ''}
                      {p.school.country}
                    </div>
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-medium text-muted-foreground">Tuition &amp; App Fee</td>
                {selectedPrograms.map((p) => (
                  <td key={p.id} className="p-4">
                    <div className="font-semibold">{formatMoney(p.tuition, p.currency)}</div>
                    <div className="text-xs text-muted-foreground">
                      Application fee: {formatMoney(p.application_fee, p.currency)}
                    </div>
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-medium text-muted-foreground">Duration &amp; Intake</td>
                {selectedPrograms.map((p) => (
                  <td key={p.id} className="p-4">
                    <div>{p.duration_months ? `${p.duration_months} months` : '—'}</div>
                    <div className="text-xs text-muted-foreground">{p.intake || '2027'}</div>
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-medium text-muted-foreground">Exams Considered</td>
                {selectedPrograms.map((p) => (
                  <td key={p.id} className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {p.tests_accepted.map((t) => (
                        <span key={t} className="rounded bg-muted px-2 py-0.5 text-xs font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {p.test_waiver_possible ? 'Waiver / optional possible' : 'Required'} ·{' '}
                      {p.accepts_freshers ? 'Freshers OK' : 'Exp. required'}
                    </div>
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-medium text-muted-foreground">Next Open Deadline</td>
                {selectedPrograms.map((p) => {
                  const next = resolveNextDeadline(p.deadlines);
                  const meta = urgencyMeta(next.urgency);
                  return (
                    <td key={p.id} className="p-4 space-y-1.5">
                      <div>
                        <span className={cn('rounded-full border px-2 py-0.5 text-xs font-semibold', meta.badgeClass)}>
                          {next.status === 'open'
                            ? `${next.daysLeft}d ${next.hoursLeft}h`
                            : next.status === 'rolling'
                              ? 'Rolling'
                              : next.status === 'closed'
                                ? 'Closed'
                                : 'TBD'}
                        </span>
                      </div>
                      <div className="text-xs font-medium">
                        {next.deadline?.round_label} ·{' '}
                        {next.deadline?.deadline_at
                          ? formatShortDate(next.deadline.deadline_at, settings.timezone)
                          : 'No fixed date'}
                      </div>
                      {next.deadline && <ConfidenceBadge deadline={next.deadline} compact />}
                    </td>
                  );
                })}
              </tr>

              <tr>
                <td className="p-4 font-medium text-muted-foreground">All Rounds</td>
                {selectedPrograms.map((p) => (
                  <td key={p.id} className="p-4 text-xs space-y-1">
                    {p.deadlines.map((d) => (
                      <div key={d.id} className="flex justify-between gap-2">
                        <span className="text-muted-foreground">{d.round_label}</span>
                        <span className="font-medium">
                          {d.deadline_at ? formatShortDate(d.deadline_at, settings.timezone) : d.is_rolling ? 'Rolling' : 'TBD'}
                        </span>
                      </div>
                    ))}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-medium text-muted-foreground">My Status</td>
                {selectedPrograms.map((p) => {
                  const st = APPLICATION_STATUSES.find((s) => s.value === p.application?.status);
                  return (
                    <td key={p.id} className="p-4">
                      {st ? (
                        <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-semibold', st.color)}>
                          {st.label}
                        </span>
                      ) : (
                        <span className="text-xs text-muted-foreground">Not tracked</span>
                      )}
                    </td>
                  );
                })}
              </tr>

              <tr>
                <td className="p-4 font-medium text-muted-foreground">Requirements &amp; Notes</td>
                {selectedPrograms.map((p) => (
                  <td key={p.id} className="p-4 text-xs text-muted-foreground align-top">
                    <p className="leading-relaxed">{p.notes || '—'}</p>
                    {p.official_url && (
                      <a
                        href={p.official_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-primary hover:underline mt-2 font-medium"
                      >
                        Official page <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
