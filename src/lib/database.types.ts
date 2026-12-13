export type DegreeType =
  | 'MiM'
  | 'MS Finance'
  | 'MS Analytics'
  | 'MS Marketing'
  | 'MBA'
  | 'Deferred MBA'
  | 'PGDM'
  | 'Other';

export type ConfidenceLevel = 'verified' | 'tracker' | 'unverified';

export type GlobalTier = 'S-Tier' | 'Tier 1' | 'Tier 2' | 'Tier 3';

export type SchoolRegion = 'India' | 'Abroad';

export type ApplicationStatus =
  | 'shortlisted'
  | 'preparing'
  | 'applied'
  | 'interview'
  | 'offer'
  | 'waitlisted'
  | 'rejected'
  | 'declined'
  | 'skipped';

export interface School {
  id: string;
  owner?: string;
  name: string;
  country: string;
  city: string | null;
  website: string | null;
  logo_url: string | null;
  region?: SchoolRegion;
  global_tier?: GlobalTier;
  credibility_score?: number;
  ranking_summary?: string | null;
  accreditations?: string[];
  is_new_discovery?: boolean;
}

export interface Program {
  id: string;
  owner?: string;
  school_id: string;
  name: string;
  degree_type: DegreeType;
  duration_months: number | null;
  intake: string | null;
  accepts_freshers: boolean;
  max_work_exp_years: number | null;
  tests_accepted: string[];
  test_waiver_possible: boolean;
  tuition: number | null;
  currency: string | null;
  application_fee: number | null;
  official_url: string | null;
  notes: string | null;
}

export interface Deadline {
  id: string;
  owner?: string;
  program_id: string;
  round_label: string;
  deadline_at: string | null;
  timezone: string;
  is_rolling: boolean;
  confidence: ConfidenceLevel;
  source_url: string | null;
  last_verified_at: string | null;
}

export interface Application {
  id: string;
  owner?: string;
  program_id: string;
  status: ApplicationStatus;
  target_round_id: string | null;
  applied_on: string | null;
  notes: string | null;
}

export interface Task {
  id: string;
  owner?: string;
  application_id: string;
  title: string;
  due_on: string | null;
  done: boolean;
}

export interface UserSettings {
  owner?: string;
  timezone: string;
  reminder_days: number[];
  email: string | null;
  digest_enabled: boolean;
  last_opened_at: string | null;
  ics_token: string | null;
}

export interface SyncChangelogEntry {
  timestamp: string;
  type: 'verified' | 'updated' | 'discovered';
  school_name: string;
  summary: string;
  source_url?: string | null;
}

export interface SyncMeta {
  last_synced_at: string | null;
  sync_source: 'baseline' | 'github-actions-web' | 'manual';
  total_schools: number;
  total_programs: number;
  newly_discovered_school_ids: string[];
  changelog: SyncChangelogEntry[];
}

export interface LiveDataPayload {
  sync_meta: SyncMeta;
  schools: School[];
  programs: Program[];
  deadlines: Deadline[];
}

export interface ProgramWithRelations extends Program {
  school: School;
  deadlines: Deadline[];
  application: Application | null;
  tasks: Task[];
}

export const APPLICATION_STATUSES: {
  value: ApplicationStatus;
  label: string;
  color: string;
}[] = [
  { value: 'shortlisted', label: 'Shortlisted', color: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200' },
  { value: 'preparing', label: 'Preparing', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200' },
  { value: 'applied', label: 'Applied', color: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-200' },
  { value: 'interview', label: 'Interview', color: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200' },
  { value: 'offer', label: 'Offer', color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200' },
  { value: 'waitlisted', label: 'Waitlisted', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-200' },
  { value: 'rejected', label: 'Rejected', color: 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200' },
  { value: 'declined', label: 'Declined', color: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300' },
  { value: 'skipped', label: 'Skipped', color: 'bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400' },
];

export const DEGREE_TYPES: DegreeType[] = [
  'MiM',
  'MS Finance',
  'MS Analytics',
  'MS Marketing',
  'MBA',
  'Deferred MBA',
  'PGDM',
  'Other',
];

export const GLOBAL_TIERS: GlobalTier[] = ['S-Tier', 'Tier 1', 'Tier 2', 'Tier 3'];
