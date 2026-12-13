'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Plus,
  Trash2,
  ShieldCheck,
  Clock,
  BookOpen,
  Coins,
  Calendar,
} from 'lucide-react';
import { useStore } from '@/lib/store';
import {
  APPLICATION_STATUSES,
  type ApplicationStatus,
  type ProgramWithRelations,
} from '@/lib/database.types';
import { resolveNextDeadline, urgencyMeta } from '@/lib/deadlines';
import { formatMoney, cn } from '@/lib/utils';
import { SchoolAvatar } from '@/components/shared/SchoolAvatar';
import { ConfidenceBadge } from '@/components/shared/ConfidenceBadge';
import { DualTimezoneDate } from '@/components/shared/DualTimezoneDate';
import { RankBadge } from '@/components/shared/RankBadge';
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Select, Textarea, Badge } from '@/components/ui/primitives';

export function ProgramDetailPanel({
  program,
  onBack,
}: {
  program: ProgramWithRelations;
  onBack: () => void;
}) {
  const {
    settings,
    verifyDeadlineNow,
    setApplicationStatus,
    updateProgramNotes,
    addTask,
    toggleTask,
    deleteTask,
  } = useStore();

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDue, setNewTaskDue] = useState('');
  const [notesDraft, setNotesDraft] = useState(program.notes ?? '');
  const [notesSaved, setNotesSaved] = useState(false);

  const next = resolveNextDeadline(program.deadlines);
  const meta = urgencyMeta(next.urgency);

  const sortedDeadlines = [...program.deadlines].sort((a, b) => {
    if (!a.deadline_at && !b.deadline_at) return 0;
    if (!a.deadline_at) return 1;
    if (!b.deadline_at) return -1;
    return new Date(a.deadline_at).getTime() - new Date(b.deadline_at).getTime();
  });

  const handleSaveNotes = async () => {
    await updateProgramNotes(program.id, notesDraft);
    setNotesSaved(true);
    setTimeout(() => setNotesSaved(false), 1800);
  };

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim() || !program.application) return;
    await addTask(program.application.id, newTaskTitle.trim(), newTaskDue || null);
    setNewTaskTitle('');
    setNewTaskDue('');
  };

  const handleVerify = async (deadlineId: string, sourceUrl: string | null) => {
    if (sourceUrl) {
      window.open(sourceUrl, '_blank', 'noopener,noreferrer');
    } else if (program.official_url) {
      window.open(program.official_url, '_blank', 'noopener,noreferrer');
    }
    await verifyDeadlineNow(deadlineId);
  };

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Button variant="ghost" size="sm" onClick={onBack} className="w-fit">
          <ArrowLeft className="h-4 w-4" /> Back to all programs
        </Button>

        <div className="flex flex-wrap items-center gap-2">
          <Select
            aria-label="Application status"
            value={program.application?.status ?? ''}
            onChange={(e) => {
              if (e.target.value) {
                setApplicationStatus(program.id, e.target.value as ApplicationStatus);
              }
            }}
            className="w-44"
          >
            <option value="">+ Add to Applications</option>
            {APPLICATION_STATUSES.map((st) => (
              <option key={st.value} value={st.value}>
                {st.label}
              </option>
            ))}
          </Select>
          {program.official_url && (
            <a
              href={program.official_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border bg-card hover:bg-accent text-sm font-medium"
            >
              Official Page <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Hero Summary Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <SchoolAvatar name={program.school.name} logoUrl={program.school.logo_url} size="lg" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>{program.degree_type}</Badge>
                  <Badge variant="outline">
                    {program.school.city ? `${program.school.city}, ` : ''}
                    {program.school.country}
                  </Badge>
                  <span className={cn('rounded-full border px-2.5 py-0.5 text-xs font-semibold', meta.badgeClass)}>
                    {next.status === 'open'
                      ? `Next: ${next.daysLeft}d ${next.hoursLeft}h`
                      : next.status === 'rolling'
                        ? 'Rolling'
                        : next.status === 'closed'
                          ? 'Closed'
                          : 'Unverified'}
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-bold mt-2">{program.school.name}</h1>
                <p className="text-base text-muted-foreground">{program.name}</p>
              </div>
            </div>
          </div>

          {/* Key Metadata Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-5 border-t">
            <div className="rounded-lg bg-muted/40 p-3">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <BookOpen className="h-3.5 w-3.5" /> Exams Considered
              </div>
              <div className="font-semibold text-sm mt-1">
                {program.tests_accepted.join(', ') || 'Check site'}
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">
                {program.test_waiver_possible ? 'Waiver / optional possible' : 'Mandatory exam'}
              </div>
            </div>

            <div className="rounded-lg bg-muted/40 p-3">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Coins className="h-3.5 w-3.5" /> Tuition & App Fee
              </div>
              <div className="font-semibold text-sm mt-1">
                {formatMoney(program.tuition, program.currency)}
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">
                Application fee: {formatMoney(program.application_fee, program.currency)}
              </div>
            </div>

            <div className="rounded-lg bg-muted/40 p-3">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" /> Duration & Intake
              </div>
              <div className="font-semibold text-sm mt-1">
                {program.duration_months ? `${program.duration_months} months` : '—'}
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">
                Intake: {program.intake || '2027'}
              </div>
            </div>

            <div className="rounded-lg bg-muted/40 p-3">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" /> Eligibility & Rounds
              </div>
              <div className="font-semibold text-sm mt-1">
                {program.accepts_freshers ? 'Accepts Freshers' : 'Work Exp Required'}
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">
                {program.max_work_exp_years !== null
                  ? `Max ${program.max_work_exp_years} yrs exp`
                  : 'No upper exp cap'}{' '}
                · {sortedDeadlines.length} round(s)
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Vertical Round Timeline */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Application Rounds Timeline ({sortedDeadlines.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {sortedDeadlines.length === 0 ? (
              <p className="text-sm text-muted-foreground">No rounds recorded yet. Add rounds in Data Admin.</p>
            ) : (
              <ol className="relative border-l border-border ml-3 space-y-5">
                {sortedDeadlines.map((d) => {
                  const isPast = d.deadline_at ? new Date(d.deadline_at).getTime() < Date.now() : false;
                  return (
                    <li key={d.id} className={cn('ml-6', isPast && 'opacity-65')}>
                      <span
                        className={cn(
                          'absolute -left-2.5 flex h-5 w-5 items-center justify-center rounded-full border bg-card',
                          isPast ? 'border-slate-400 text-slate-400' : 'border-primary text-primary'
                        )}
                      >
                        <span className={cn('h-2 w-2 rounded-full', isPast ? 'bg-slate-400' : 'bg-primary')} />
                      </span>

                      <div className="rounded-xl border bg-background/70 p-4 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm">{d.round_label}</span>
                            {isPast && (
                              <span className="rounded bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-slate-600 dark:text-slate-400">
                                Closed
                              </span>
                            )}
                          </div>
                          <ConfidenceBadge deadline={d} />
                        </div>

                        <DualTimezoneDate
                          iso={d.deadline_at}
                          schoolTimezone={d.timezone}
                          userTimezone={settings.timezone}
                          isRolling={d.is_rolling}
                        />

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t text-xs">
                          <div className="text-muted-foreground">
                            {d.source_url ? (
                              <a
                                href={d.source_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-primary hover:underline"
                              >
                                Source link <ExternalLink className="h-3 w-3" />
                              </a>
                            ) : (
                              'No source URL saved'
                            )}
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleVerify(d.id, d.source_url)}
                          >
                            <ShieldCheck className="h-3.5 w-3.5" /> Verify now
                          </Button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </CardContent>
        </Card>

        {/* Requirements Checklist & Notes */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Requirements Checklist</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {!program.application ? (
                <div className="rounded-lg border border-dashed p-4 text-center space-y-2">
                  <p className="text-xs text-muted-foreground">
                    Add this program to your applications to unlock an editable checklist (exams, essays, LORs, transcripts, English test, visa).
                  </p>
                  <Button size="sm" onClick={() => setApplicationStatus(program.id, 'shortlisted')}>
                    <Plus className="h-3.5 w-3.5" /> Start Tracking Checklist
                  </Button>
                </div>
              ) : (
                <>
                  <ul className="space-y-2">
                    {program.tasks.map((task) => (
                      <li
                        key={task.id}
                        className="flex items-start justify-between gap-2 rounded-lg border p-2.5 text-xs"
                      >
                        <label className="flex items-start gap-2 cursor-pointer flex-1">
                          <input
                            type="checkbox"
                            checked={task.done}
                            onChange={() => toggleTask(task.id)}
                            className="mt-0.5 rounded border-input"
                          />
                          <span className={cn(task.done && 'line-through text-muted-foreground')}>
                            {task.title}
                            {task.due_on && (
                              <span className="block text-[10px] text-muted-foreground">Due: {task.due_on}</span>
                            )}
                          </span>
                        </label>
                        <button
                          type="button"
                          onClick={() => deleteTask(task.id)}
                          className="text-muted-foreground hover:text-destructive"
                          aria-label="Delete task"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>

                  <form onSubmit={handleAddTask} className="space-y-2 pt-2 border-t">
                    <Input
                      placeholder="Add custom requirement..."
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                    />
                    <div className="flex gap-2">
                      <Input
                        type="date"
                        value={newTaskDue}
                        onChange={(e) => setNewTaskDue(e.target.value)}
                        className="flex-1"
                      />
                      <Button type="submit" size="sm">
                        <Plus className="h-3.5 w-3.5" /> Add
                      </Button>
                    </div>
                  </form>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Admissions Notes & Requirements</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Textarea
                rows={6}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                placeholder="Essays, LOR count, IELTS/TOEFL requirements, interview format, cutoffs..."
              />
              <div className="flex items-center justify-between">
                <span className="text-xs text-emerald-600 dark:text-emerald-400">
                  {notesSaved && (
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Saved
                    </span>
                  )}
                </span>
                <Button size="sm" onClick={handleSaveNotes}>
                  Save Notes
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
