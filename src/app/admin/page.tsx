'use client';

import React, { useState } from 'react';
import {
  Download,
  Upload,
  RefreshCw,
  Plus,
  CheckCircle2,
  Globe,
  Sparkles,
  ExternalLink,
  Search,
} from 'lucide-react';
import { useStore } from '@/lib/store';
import { DEGREE_TYPES, type ConfidenceLevel, type DegreeType } from '@/lib/database.types';
import { downloadTextFile, escapeCsvCell } from '@/lib/utils';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Select,
  Textarea,
} from '@/components/ui/primitives';

export default function AdminPage() {
  const {
    schools,
    programs,
    deadlines,
    programsWithRelations,
    syncMeta,
    syncingLive,
    githubActionsSyncUrl,
    refreshLiveCatalog,
    researchSchoolFromWeb,
    addSchool,
    addProgram,
    addDeadline,
    seedDatabase,
    importBundle,
  } = useStore();

  const [banner, setBanner] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);

  // Live Web Research bar
  const [webQuery, setWebQuery] = useState('');
  const [webStatus, setWebStatus] = useState<{ ok: boolean; text: string; showActionLink?: boolean } | null>(null);

  // Add School form
  const [schoolName, setSchoolName] = useState('');
  const [schoolCountry, setSchoolCountry] = useState('');
  const [schoolCity, setSchoolCity] = useState('');
  const [schoolWebsite, setSchoolWebsite] = useState('');

  // Add Program form
  const [progSchoolId, setProgSchoolId] = useState('');
  const [progName, setProgName] = useState('');
  const [progDegree, setProgDegree] = useState<DegreeType>('MiM');
  const [progDuration, setProgDuration] = useState('12');
  const [progIntake, setProgIntake] = useState('Sep 2027');
  const [progTests, setProgTests] = useState('GMAT, GRE');
  const [progWaiver, setProgWaiver] = useState(false);
  const [progFreshers, setProgFreshers] = useState(true);
  const [progTuition, setProgTuition] = useState('');
  const [progCurrency, setProgCurrency] = useState('EUR');
  const [progFee, setProgFee] = useState('');
  const [progUrl, setProgUrl] = useState('');
  const [progNotes, setProgNotes] = useState('');

  // Add Deadline form
  const [dlProgramId, setDlProgramId] = useState('');
  const [dlRound, setDlRound] = useState('Round 1');
  const [dlDate, setDlDate] = useState('');
  const [dlTimezone, setDlTimezone] = useState('Asia/Kolkata');
  const [dlRolling, setDlRolling] = useState(false);
  const [dlConfidence, setDlConfidence] = useState<ConfidenceLevel>('verified');
  const [dlSourceUrl, setDlSourceUrl] = useState('');

  const notify = (msg: string) => {
    setBanner(msg);
    setTimeout(() => setBanner(null), 4000);
  };

  const handleSeed = async () => {
    setSeeding(true);
    await seedDatabase();
    setSeeding(false);
    notify('Full ranked India + Abroad v2 catalog loaded cleanly.');
  };

  const handleRefreshLive = async () => {
    const res = await refreshLiveCatalog();
    notify(
      res.updated > 0
        ? `Merged ${res.updated} new web-synced update(s)! Now tracking ${res.totalSchools} schools.`
        : `Already synced with latest live web data (${res.totalSchools} schools).`
    );
  };

  const handleWebResearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!webQuery.trim()) return;
    setWebStatus(null);
    const res = await researchSchoolFromWeb(webQuery);
    setWebStatus({
      ok: res.ok,
      text: res.message,
      showActionLink: res.needsGithubAction,
    });
    if (res.ok) {
      setWebQuery('');
      notify(res.message);
    }
  };

  const handleExportJson = () => {
    const payload = JSON.stringify({ schools, programs, deadlines }, null, 2);
    downloadTextFile('admissions-tracker-export.json', payload, 'application/json');
  };

  const handleExportCsv = () => {
    const headers = [
      'Credibility Score',
      'Tier',
      'Region',
      'School',
      'Country',
      'City',
      'Program',
      'Degree',
      'Tests',
      'Tuition',
      'Currency',
      'App Fee',
      'Round',
      'Deadline ISO',
      'Timezone',
      'Rolling',
      'Confidence',
      'Source URL',
    ];
    const rows: string[] = [headers.join(',')];
    for (const p of programsWithRelations) {
      const dList = p.deadlines.length ? p.deadlines : [null];
      for (const d of dList) {
        rows.push(
          [
            p.school.credibility_score ?? '',
            p.school.global_tier ?? '',
            p.school.region ?? '',
            p.school.name,
            p.school.country,
            p.school.city ?? '',
            p.name,
            p.degree_type,
            p.tests_accepted.join(' | '),
            p.tuition ?? '',
            p.currency ?? '',
            p.application_fee ?? '',
            d?.round_label ?? '',
            d?.deadline_at ?? '',
            d?.timezone ?? '',
            d?.is_rolling ? 'true' : 'false',
            d?.confidence ?? '',
            d?.source_url ?? p.official_url ?? '',
          ]
            .map(escapeCsvCell)
            .join(',')
        );
      }
    }
    downloadTextFile('admissions-tracker-export.csv', rows.join('\n'), 'text/csv;charset=utf-8');
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      await importBundle({
        schools: Array.isArray(parsed.schools) ? parsed.schools : undefined,
        programs: Array.isArray(parsed.programs) ? parsed.programs : undefined,
        deadlines: Array.isArray(parsed.deadlines) ? parsed.deadlines : undefined,
      });
      notify('Imported JSON records successfully.');
    } catch {
      notify('Could not parse JSON file. Expected { schools, programs, deadlines }.');
    }
    e.target.value = '';
  };

  const handleAddSchool = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!schoolName.trim() || !schoolCountry.trim()) return;
    await addSchool({
      name: schoolName.trim(),
      country: schoolCountry.trim(),
      city: schoolCity.trim() || null,
      website: schoolWebsite.trim() || null,
      logo_url: null,
    });
    setSchoolName('');
    setSchoolCountry('');
    setSchoolCity('');
    setSchoolWebsite('');
    notify('School added.');
  };

  const handleAddProgram = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!progSchoolId || !progName.trim()) return;
    await addProgram({
      school_id: progSchoolId,
      name: progName.trim(),
      degree_type: progDegree,
      duration_months: progDuration ? Number(progDuration) : null,
      intake: progIntake.trim() || null,
      accepts_freshers: progFreshers,
      max_work_exp_years: null,
      tests_accepted: progTests
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      test_waiver_possible: progWaiver,
      tuition: progTuition ? Number(progTuition) : null,
      currency: progCurrency.trim() || null,
      application_fee: progFee ? Number(progFee) : null,
      official_url: progUrl.trim() || null,
      notes: progNotes.trim() || null,
    });
    setProgName('');
    setProgTuition('');
    setProgFee('');
    setProgUrl('');
    setProgNotes('');
    notify('Program added.');
  };

  const handleAddDeadline = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dlProgramId || !dlRound.trim()) return;
    await addDeadline({
      program_id: dlProgramId,
      round_label: dlRound.trim(),
      deadline_at: dlDate ? new Date(dlDate).toISOString() : null,
      timezone: dlTimezone.trim() || 'Asia/Kolkata',
      is_rolling: dlRolling,
      confidence: dlConfidence,
      source_url: dlSourceUrl.trim() || null,
      last_verified_at: dlConfidence === 'verified' ? new Date().toISOString().slice(0, 10) : null,
    });
    setDlRound('Round 2');
    setDlDate('');
    setDlSourceUrl('');
    notify('Deadline round added.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Live Web Sync &amp; Data Admin</h1>
          <p className="text-sm text-muted-foreground">
            Auto-browse the live web for new schools &amp; deadlines, or manage your catalog manually.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleExportCsv}>
            <Download className="h-3.5 w-3.5" /> Export CSV
          </Button>
          <Button variant="outline" size="sm" onClick={handleExportJson}>
            <Download className="h-3.5 w-3.5" /> Export JSON
          </Button>
          <label className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-medium rounded-md border bg-card hover:bg-accent cursor-pointer">
            <Upload className="h-3.5 w-3.5" /> Import JSON
            <input type="file" accept="application/json" onChange={handleImportJson} className="hidden" />
          </label>
          <Button size="sm" onClick={handleSeed} disabled={seeding}>
            <RefreshCw className={`h-3.5 w-3.5 ${seeding ? 'animate-spin' : ''}`} />
            {seeding ? 'Loading...' : 'Reset Baseline'}
          </Button>
        </div>
      </div>

      {banner && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 dark:border-emerald-800 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{banner}</span>
        </div>
      )}

      {/* LIVE WEB BROWSING & AUTO-DISCOVERY ENGINE */}
      <Card className="border-primary/30 bg-gradient-to-br from-primary/5 via-card to-card">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Globe className="h-5 w-5 text-primary" />
                Live Web Browsing &amp; Auto-Discovery Engine
              </CardTitle>
              <CardDescription className="mt-1">
                Powered by Gemini 2.5 Flash + Google Search Grounding. Verifies official 2026–27 deadlines nightly at 2:00 AM IST and autonomously discovers missing high-credibility Indian &amp; abroad B-schools.
              </CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Button size="sm" variant="outline" onClick={handleRefreshLive} disabled={syncingLive}>
                <RefreshCw className={`h-3.5 w-3.5 ${syncingLive ? 'animate-spin' : ''}`} />
                Pull Latest Live Data
              </Button>
              <a
                href={githubActionsSyncUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
              >
                <Sparkles className="h-3.5 w-3.5" /> Run Live Sync on GitHub
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleWebResearch} className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-2.5" />
              <Input
                value={webQuery}
                onChange={(e) => setWebQuery(e.target.value)}
                placeholder="Search live web & add any school (e.g. Duke Fuqua MMS, IIM Udaipur MBA, Warwick WBS MiM)..."
                className="pl-9"
              />
            </div>
            <Button type="submit" disabled={syncingLive || !webQuery.trim()}>
              <Globe className="h-4 w-4" />
              {syncingLive ? 'Browsing Web...' : 'Search Web & Add'}
            </Button>
          </form>

          {webStatus && (
            <div
              className={`rounded-lg border px-3.5 py-2.5 text-xs space-y-2 ${
                webStatus.ok
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                  : 'border-amber-300 bg-amber-50 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200'
              }`}
            >
              <p>{webStatus.text}</p>
              {webStatus.showActionLink && (
                <a
                  href={githubActionsSyncUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold underline"
                >
                  Open GitHub Actions → Run workflow → paste &ldquo;{webQuery}&rdquo; in target_query <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          )}

          {/* Recent Live Web Sync Changelog */}
          {syncMeta.changelog.length > 0 && (
            <div className="rounded-xl border bg-background/80 p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground">Recent Live Web Sync Activity</span>
                <span className="text-muted-foreground">
                  Source: <strong className="text-foreground">{syncMeta.sync_source}</strong>
                </span>
              </div>
              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                {syncMeta.changelog.slice(0, 8).map((entry, idx) => (
                  <div key={`${entry.timestamp}-${idx}`} className="flex items-start justify-between gap-2 text-xs border-t pt-1.5 first:border-t-0 first:pt-0">
                    <div className="min-w-0">
                      <span className="font-semibold text-foreground">{entry.school_name}:</span>{' '}
                      <span className="text-muted-foreground">{entry.summary}</span>
                    </div>
                    {entry.source_url && (
                      <a
                        href={entry.source_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline shrink-0 inline-flex items-center gap-0.5"
                      >
                        Source <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form 1: Add School */}
        <Card>
          <CardHeader>
            <CardTitle>Add School Manually</CardTitle>
            <CardDescription>{schools.length} ranked schools currently loaded</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddSchool} className="space-y-3">
              <div>
                <label className="text-xs font-medium block mb-1">School Name *</label>
                <Input required value={schoolName} onChange={(e) => setSchoolName(e.target.value)} placeholder="e.g. Duke Fuqua" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-medium block mb-1">Country *</label>
                  <Input required value={schoolCountry} onChange={(e) => setSchoolCountry(e.target.value)} placeholder="United States" />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1">City</label>
                  <Input value={schoolCity} onChange={(e) => setSchoolCity(e.target.value)} placeholder="Durham, NC" />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium block mb-1">Website</label>
                <Input type="url" value={schoolWebsite} onChange={(e) => setSchoolWebsite(e.target.value)} placeholder="https://..." />
              </div>
              <Button type="submit" className="w-full">
                <Plus className="h-4 w-4" /> Add School
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Form 2: Add Program */}
        <Card>
          <CardHeader>
            <CardTitle>Add Program Manually</CardTitle>
            <CardDescription>{programs.length} programs currently tracked</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddProgram} className="space-y-3">
              <div>
                <label className="text-xs font-medium block mb-1">School *</label>
                <Select required value={progSchoolId} onChange={(e) => setProgSchoolId(e.target.value)}>
                  <option value="">Select school...</option>
                  {schools.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium block mb-1">Program Name *</label>
                <Input required value={progName} onChange={(e) => setProgName(e.target.value)} placeholder="e.g. Master of Management Studies" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-medium block mb-1">Degree Type</label>
                  <Select value={progDegree} onChange={(e) => setProgDegree(e.target.value as DegreeType)}>
                    {DEGREE_TYPES.map((dt) => (
                      <option key={dt} value={dt}>
                        {dt}
                      </option>
                    ))}
                  </Select>
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1">Duration (mo)</label>
                  <Input type="number" value={progDuration} onChange={(e) => setProgDuration(e.target.value)} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-medium block mb-1">Intake</label>
                  <Input value={progIntake} onChange={(e) => setProgIntake(e.target.value)} placeholder="Sep 2027" />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1">Exams (comma sep)</label>
                  <Input value={progTests} onChange={(e) => setProgTests(e.target.value)} />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-xs font-medium block mb-1">Tuition</label>
                  <Input type="number" value={progTuition} onChange={(e) => setProgTuition(e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1">Currency</label>
                  <Input value={progCurrency} onChange={(e) => setProgCurrency(e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1">App Fee</label>
                  <Input type="number" value={progFee} onChange={(e) => setProgFee(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium block mb-1">Official URL</label>
                <Input type="url" value={progUrl} onChange={(e) => setProgUrl(e.target.value)} placeholder="https://..." />
              </div>
              <div className="flex gap-4 text-xs">
                <label className="inline-flex items-center gap-1.5">
                  <input type="checkbox" checked={progFreshers} onChange={(e) => setProgFreshers(e.target.checked)} />
                  Accepts freshers
                </label>
                <label className="inline-flex items-center gap-1.5">
                  <input type="checkbox" checked={progWaiver} onChange={(e) => setProgWaiver(e.target.checked)} />
                  Waiver possible
                </label>
              </div>
              <Textarea rows={2} value={progNotes} onChange={(e) => setProgNotes(e.target.value)} placeholder="Essays, LORs, IELTS/TOEFL, interview notes..." />
              <Button type="submit" className="w-full">
                <Plus className="h-4 w-4" /> Add Program
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Form 3: Add Deadline Round */}
        <Card>
          <CardHeader>
            <CardTitle>Add Deadline Round</CardTitle>
            <CardDescription>{deadlines.length} rounds tracked (add new cycles without overwriting old ones)</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddDeadline} className="space-y-3">
              <div>
                <label className="text-xs font-medium block mb-1">Program *</label>
                <Select required value={dlProgramId} onChange={(e) => setDlProgramId(e.target.value)}>
                  <option value="">Select program...</option>
                  {programsWithRelations.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.school.name} — {p.name}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium block mb-1">Round Label *</label>
                <Input required value={dlRound} onChange={(e) => setDlRound(e.target.value)} placeholder="Round 1" />
              </div>
              <div>
                <label className="text-xs font-medium block mb-1">Deadline Date &amp; Time (leave blank if unknown)</label>
                <Input type="datetime-local" value={dlDate} onChange={(e) => setDlDate(e.target.value)} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-medium block mb-1">School Timezone</label>
                  <Input value={dlTimezone} onChange={(e) => setDlTimezone(e.target.value)} placeholder="Europe/Paris" />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1">Confidence</label>
                  <Select value={dlConfidence} onChange={(e) => setDlConfidence(e.target.value as ConfidenceLevel)}>
                    <option value="verified">verified</option>
                    <option value="tracker">tracker</option>
                    <option value="unverified">unverified</option>
                  </Select>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium block mb-1">Source URL</label>
                <Input type="url" value={dlSourceUrl} onChange={(e) => setDlSourceUrl(e.target.value)} placeholder="https://..." />
              </div>
              <label className="inline-flex items-center gap-1.5 text-xs">
                <input type="checkbox" checked={dlRolling} onChange={(e) => setDlRolling(e.target.checked)} />
                Rolling admissions round
              </label>
              <Button type="submit" className="w-full">
                <Plus className="h-4 w-4" /> Add Round
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
