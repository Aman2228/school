'use client';

import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import type { User } from '@supabase/supabase-js';
import { getSupabaseClient, isSupabaseConfigured } from './supabase';
import { generateId } from './utils';
import type {
  Application,
  ApplicationStatus,
  ConfidenceLevel,
  Deadline,
  LiveDataPayload,
  Program,
  ProgramWithRelations,
  School,
  SyncMeta,
  Task,
  UserSettings,
} from './database.types';
import { BASELINE_SYNC_META, buildSeedBundle } from '@/data/seed-data';

export type ThemeMode = 'light' | 'dark' | 'system';

interface StoreState {
  schools: School[];
  programs: Program[];
  deadlines: Deadline[];
  applications: Application[];
  tasks: Task[];
  settings: UserSettings;
  syncMeta: SyncMeta;
}

const LOCAL_STORAGE_KEY = 'admissions_tracker_v2_data';
const LEGACY_STORAGE_KEY = 'admissions_tracker_v1_data';
const THEME_STORAGE_KEY = 'admissions_tracker_v1_theme';

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
const GITHUB_REPO = process.env.NEXT_PUBLIC_GITHUB_REPO || 'Aman2228/school';
export const GITHUB_ACTIONS_SYNC_URL = `https://github.com/${GITHUB_REPO}/actions/workflows/sync-web.yml`;

const DEFAULT_SETTINGS: UserSettings = {
  timezone: 'Asia/Kolkata',
  reminder_days: [30, 14, 7, 3, 1],
  email: null,
  digest_enabled: true,
  last_opened_at: null,
  ics_token: null,
};

const DEFAULT_CHECKLIST_TITLES = [
  'Entrance exam score (GMAT / GRE / CAT / XAT / NMAT)',
  'Essays & Statement of Purpose (SOP)',
  'Letters of Recommendation (LORs)',
  'Academic transcripts & degree certificate',
  'English proficiency test (IELTS / TOEFL / waiver)',
  'Resume / CV & interview preparation',
  'Visa & financial documentation',
];

export interface WebResearchOutcome {
  ok: boolean;
  message: string;
  addedSchoolName?: string;
  needsGithubAction?: boolean;
}

interface StoreContextValue {
  mode: 'supabase' | 'local';
  isSupabaseReady: boolean;
  user: User | null;
  loading: boolean;
  syncError: string | null;
  syncMeta: SyncMeta;
  syncingLive: boolean;
  githubActionsSyncUrl: string;
  schools: School[];
  programs: Program[];
  deadlines: Deadline[];
  applications: Application[];
  tasks: Task[];
  settings: UserSettings;
  previousOpenedAt: string | null;
  programsWithRelations: ProgramWithRelations[];
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  // Auth
  signInWithEmail: (email: string, password: string) => Promise<{ error: string | null }>;
  signUpWithEmail: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  // Seed, Live Sync & Import
  seedDatabase: () => Promise<void>;
  refreshLiveCatalog: () => Promise<{ updated: number; totalSchools: number }>;
  researchSchoolFromWeb: (query: string) => Promise<WebResearchOutcome>;
  importBundle: (bundle: Partial<StoreState>) => Promise<void>;
  // Mutations
  addSchool: (school: Omit<School, 'id'>) => Promise<School>;
  addProgram: (program: Omit<Program, 'id'>) => Promise<Program>;
  updateProgramNotes: (programId: string, notes: string) => Promise<void>;
  addDeadline: (deadline: Omit<Deadline, 'id'>) => Promise<Deadline>;
  updateDeadline: (id: string, patch: Partial<Deadline>) => Promise<void>;
  verifyDeadlineNow: (id: string) => Promise<void>;
  deleteDeadline: (id: string) => Promise<void>;
  setApplicationStatus: (programId: string, status: ApplicationStatus, targetRoundId?: string | null) => Promise<void>;
  updateApplicationNotes: (applicationId: string, notes: string) => Promise<void>;
  addTask: (applicationId: string, title: string, dueOn?: string | null) => Promise<void>;
  toggleTask: (taskId: string) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  updateSettings: (patch: Partial<UserSettings>) => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function mergeCatalogNonDestructively(
  prev: StoreState,
  incoming: { schools: School[]; programs: Program[]; deadlines: Deadline[]; sync_meta?: SyncMeta }
): { next: StoreState; addedCount: number } {
  const schoolMap = new Map(prev.schools.map((s) => [s.id, s]));
  let addedCount = 0;

  for (const s of incoming.schools) {
    const existing = schoolMap.get(s.id);
    if (!existing) {
      schoolMap.set(s.id, s);
      addedCount += 1;
    } else {
      // Enrich ranking / region metadata without wiping custom edits
      schoolMap.set(s.id, {
        ...existing,
        region: s.region ?? existing.region,
        global_tier: s.global_tier ?? existing.global_tier,
        credibility_score: s.credibility_score ?? existing.credibility_score,
        ranking_summary: s.ranking_summary ?? existing.ranking_summary,
        accreditations: s.accreditations?.length ? s.accreditations : existing.accreditations,
        is_new_discovery: s.is_new_discovery ?? existing.is_new_discovery,
      });
    }
  }

  const progMap = new Map(prev.programs.map((p) => [p.id, p]));
  for (const p of incoming.programs) {
    const existing = progMap.get(p.id);
    if (!existing) {
      progMap.set(p.id, p);
      addedCount += 1;
    } else {
      progMap.set(p.id, {
        ...existing,
        official_url: p.official_url ?? existing.official_url,
        tuition: p.tuition ?? existing.tuition,
        currency: p.currency ?? existing.currency,
        application_fee: p.application_fee ?? existing.application_fee,
        tests_accepted: p.tests_accepted?.length ? p.tests_accepted : existing.tests_accepted,
      });
    }
  }

  const dlMap = new Map(prev.deadlines.map((d) => [d.id, d]));
  for (const d of incoming.deadlines) {
    const existing = dlMap.get(d.id);
    if (!existing) {
      dlMap.set(d.id, d);
      addedCount += 1;
    } else {
      // Prefer newer verified date
      const incomingVer = d.last_verified_at || '';
      const existingVer = existing.last_verified_at || '';
      if (incomingVer > existingVer || (existing.confidence === 'unverified' && d.confidence !== 'unverified')) {
        dlMap.set(d.id, d);
        addedCount += 1;
      }
    }
  }

  const mergedSchools = Array.from(schoolMap.values()).sort(
    (a, b) => (b.credibility_score ?? 0) - (a.credibility_score ?? 0) || a.name.localeCompare(b.name)
  );

  return {
    addedCount,
    next: {
      ...prev,
      schools: mergedSchools,
      programs: Array.from(progMap.values()),
      deadlines: Array.from(dlMap.values()),
      syncMeta: incoming.sync_meta ?? prev.syncMeta,
    },
  };
}

function createInitialLocalState(): StoreState {
  const seed = buildSeedBundle();
  return {
    ...seed,
    settings: {
      ...DEFAULT_SETTINGS,
      ics_token: generateId(),
    },
  };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncingLive, setSyncingLive] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [theme, setThemeState] = useState<ThemeMode>('system');
  const [previousOpenedAt, setPreviousOpenedAt] = useState<string | null>(null);
  const [state, setState] = useState<StoreState>({
    schools: [],
    programs: [],
    deadlines: [],
    applications: [],
    tasks: [],
    settings: DEFAULT_SETTINGS,
    syncMeta: BASELINE_SYNC_META,
  });

  const mode: 'supabase' | 'local' = isSupabaseConfigured && user ? 'supabase' : 'local';

  // Theme application
  useEffect(() => {
    const saved = (typeof window !== 'undefined' && localStorage.getItem(THEME_STORAGE_KEY)) as ThemeMode | null;
    if (saved === 'light' || saved === 'dark' || saved === 'system') {
      setThemeState(saved);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const root = document.documentElement;
    const apply = (modeVal: ThemeMode) => {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const isDark = modeVal === 'dark' || (modeVal === 'system' && prefersDark);
      root.classList.toggle('dark', isDark);
    };
    apply(theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
  }, []);

  const persistLocal = useCallback((next: StoreState) => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors in private mode
    }
  }, []);

  // Fetch live-data.json published by GitHub Actions nightly/on-demand web sync
  const fetchAndMergeLiveJson = useCallback(
    async (baseState: StoreState): Promise<{ merged: StoreState; updated: number }> => {
      try {
        const res = await fetch(`${BASE_PATH}/live-data.json?t=${Date.now()}`, { cache: 'no-store' });
        if (!res.ok) return { merged: baseState, updated: 0 };
        const live = (await res.json()) as LiveDataPayload;
        if (!Array.isArray(live.schools) || !Array.isArray(live.programs)) {
          return { merged: baseState, updated: 0 };
        }
        const { next, addedCount } = mergeCatalogNonDestructively(baseState, live);
        return { merged: next, updated: addedCount };
      } catch {
        return { merged: baseState, updated: 0 };
      }
    },
    []
  );

  const loadLocal = useCallback(async () => {
    let loaded: StoreState;
    try {
      const rawV2 = localStorage.getItem(LOCAL_STORAGE_KEY);
      const rawV1 = !rawV2 ? localStorage.getItem(LEGACY_STORAGE_KEY) : null;
      const raw = rawV2 || rawV1;
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoreState>;
        if (Array.isArray(parsed.schools) && parsed.schools.length > 0) {
          const baseLoaded: StoreState = {
            schools: parsed.schools,
            programs: parsed.programs || [],
            deadlines: parsed.deadlines || [],
            applications: parsed.applications || [],
            tasks: parsed.tasks || [],
            settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
            syncMeta: parsed.syncMeta || BASELINE_SYNC_META,
          };
          // Seamlessly upgrade v1 users with v2 ranked catalog while preserving all apps/tasks
          const seed = buildSeedBundle();
          const { next } = mergeCatalogNonDestructively(baseLoaded, {
            schools: seed.schools,
            programs: seed.programs,
            deadlines: seed.deadlines,
            sync_meta: parsed.syncMeta || seed.syncMeta,
          });
          loaded = next;
        } else {
          loaded = createInitialLocalState();
        }
      } else {
        loaded = createInitialLocalState();
      }
    } catch {
      loaded = createInitialLocalState();
    }

    setPreviousOpenedAt(loaded.settings.last_opened_at);
    const { merged } = await fetchAndMergeLiveJson(loaded);
    const updated: StoreState = {
      ...merged,
      settings: {
        ...merged.settings,
        last_opened_at: new Date().toISOString(),
      },
    };
    setState(updated);
    persistLocal(updated);
    setLoading(false);
  }, [fetchAndMergeLiveJson, persistLocal]);

  const loadSupabase = useCallback(
    async (activeUser: User) => {
      const supabase = getSupabaseClient();
      if (!supabase) return;
      setLoading(true);
      setSyncError(null);
      try {
        const [schoolsRes, programsRes, deadlinesRes, appsRes, tasksRes, settingsRes] = await Promise.all([
          supabase.from('schools').select('*').order('name'),
          supabase.from('programs').select('*').order('name'),
          supabase.from('deadlines').select('*').order('deadline_at', { ascending: true }),
          supabase.from('applications').select('*'),
          supabase.from('tasks').select('*'),
          supabase.from('settings').select('*').eq('owner', activeUser.id).maybeSingle(),
        ]);

        if (schoolsRes.error) throw schoolsRes.error;

        const settingsRow: UserSettings = settingsRes.data
          ? (settingsRes.data as UserSettings)
          : {
              ...DEFAULT_SETTINGS,
              owner: activeUser.id,
              email: activeUser.email ?? null,
              ics_token: generateId(),
            };

        setPreviousOpenedAt(settingsRow.last_opened_at);
        const nowIso = new Date().toISOString();
        const upsertedSettings = {
          ...settingsRow,
          owner: activeUser.id,
          last_opened_at: nowIso,
        };
        await supabase.from('settings').upsert(upsertedSettings, { onConflict: 'owner' });

        const baseState: StoreState = {
          schools: (schoolsRes.data as School[]) || [],
          programs: (programsRes.data as Program[]) || [],
          deadlines: (deadlinesRes.data as Deadline[]) || [],
          applications: (appsRes.data as Application[]) || [],
          tasks: (tasksRes.data as Task[]) || [],
          settings: upsertedSettings,
          syncMeta: BASELINE_SYNC_META,
        };

        const { merged } = await fetchAndMergeLiveJson(baseState);
        setState(merged);
      } catch (err) {
        setSyncError(err instanceof Error ? err.message : 'Failed to load Supabase data');
      } finally {
        setLoading(false);
      }
    },
    [fetchAndMergeLiveJson]
  );

  // Auth listener & initial load
  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      loadLocal();
      return;
    }

    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      const sessionUser = data.session?.user ?? null;
      setUser(sessionUser);
      if (sessionUser) {
        loadSupabase(sessionUser);
      } else {
        loadLocal();
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      if (nextUser) {
        loadSupabase(nextUser);
      } else {
        loadLocal();
      }
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [loadLocal, loadSupabase]);

  const updateLocalState = useCallback(
    (updater: (prev: StoreState) => StoreState) => {
      setState((prev) => {
        const next = updater(prev);
        if (mode === 'local') {
          persistLocal(next);
        }
        return next;
      });
    },
    [mode, persistLocal]
  );

  const refreshLiveCatalog = useCallback(async () => {
    setSyncingLive(true);
    try {
      const { merged, updated } = await fetchAndMergeLiveJson(state);
      setState(merged);
      if (mode === 'local') {
        persistLocal(merged);
      }
      return { updated, totalSchools: merged.schools.length };
    } finally {
      setSyncingLive(false);
    }
  }, [fetchAndMergeLiveJson, mode, persistLocal, state]);

  const researchSchoolFromWeb = useCallback(
    async (query: string): Promise<WebResearchOutcome> => {
      const trimmed = query.trim();
      if (!trimmed) {
        return { ok: false, message: 'Enter a school or program name first.' };
      }

      const supabase = getSupabaseClient();
      if (!supabase) {
        return {
          ok: false,
          needsGithubAction: true,
          message:
            'In-browser instant web search requires the Supabase Edge Function (`web-research`). Without Supabase, click "Run Live Web Sync on GitHub" and enter this school name in `target_query` ??? it will search the web and update your live site automatically!',
        };
      }

      setSyncingLive(true);
      try {
        const { data, error } = await supabase.functions.invoke('web-research', {
          body: { query: trimmed, mode: 'discover_school' },
        });
        if (error || !data?.ok || !data?.result?.school) {
          return {
            ok: false,
            message: error?.message || data?.error || 'Live web research did not return a valid school record.',
          };
        }

        const res = data.result;
        const schoolId = generateId();
        const progId = generateId();

        const newSchool: School = {
          id: schoolId,
          name: res.school.name,
          country: res.school.country || 'Unknown',
          city: res.school.city || null,
          website: res.school.website || data.grounded_urls?.[0] || null,
          logo_url: null,
          region: (res.school.country || '').toLowerCase() === 'india' ? 'India' : 'Abroad',
          global_tier: res.school.global_tier || 'Tier 1',
          credibility_score: typeof res.school.credibility_score === 'number' ? res.school.credibility_score : 82,
          ranking_summary: res.school.ranking_summary || 'Discovered live from web',
          accreditations: Array.isArray(res.school.accreditations) ? res.school.accreditations : [],
          is_new_discovery: true,
        };

        const p = res.program || {};
        const newProgram: Program = {
          id: progId,
          school_id: schoolId,
          name: p.name || 'Flagship Management Program',
          degree_type: p.degree_type || 'Other',
          duration_months: typeof p.duration_months === 'number' ? p.duration_months : null,
          intake: p.intake || '2027',
          accepts_freshers: p.accepts_freshers !== false,
          max_work_exp_years: typeof p.max_work_exp_years === 'number' ? p.max_work_exp_years : null,
          tests_accepted: Array.isArray(p.tests_accepted) ? p.tests_accepted : ['GMAT', 'GRE'],
          test_waiver_possible: Boolean(p.test_waiver_possible),
          tuition: typeof p.tuition === 'number' ? p.tuition : null,
          currency: p.currency || null,
          application_fee: typeof p.application_fee === 'number' ? p.application_fee : null,
          official_url: p.official_url || newSchool.website,
          notes: p.notes || null,
        };

        const today = new Date().toISOString().slice(0, 10);
        const newDeadlines: Deadline[] = (Array.isArray(res.deadlines) && res.deadlines.length
          ? res.deadlines
          : [{ round_label: '2027 Intake (Verify)', deadline_at: null, timezone: 'Asia/Kolkata', is_rolling: false, confidence: 'unverified' }]
        ).map((d: Partial<Deadline>, idx: number) => ({
          id: generateId(),
          program_id: progId,
          round_label: d.round_label || `Round ${idx + 1}`,
          deadline_at: d.deadline_at || null,
          timezone: d.timezone || (newSchool.region === 'India' ? 'Asia/Kolkata' : 'UTC'),
          is_rolling: Boolean(d.is_rolling),
          confidence: d.deadline_at && d.confidence ? d.confidence : 'unverified',
          source_url: d.source_url || newProgram.official_url || newSchool.website,
          last_verified_at: d.deadline_at ? today : null,
        }));

        if (mode === 'supabase' && user) {
          await supabase.from('schools').insert({ ...newSchool, owner: user.id });
          await supabase.from('programs').insert({ ...newProgram, owner: user.id });
          await supabase.from('deadlines').insert(newDeadlines.map((d) => ({ ...d, owner: user.id })));
        }

        updateLocalState((prev) => ({
          ...prev,
          schools: [newSchool, ...prev.schools],
          programs: [newProgram, ...prev.programs],
          deadlines: [...newDeadlines, ...prev.deadlines],
          syncMeta: {
            ...prev.syncMeta,
            last_synced_at: new Date().toISOString(),
            total_schools: prev.schools.length + 1,
            total_programs: prev.programs.length + 1,
            changelog: [
              {
                timestamp: new Date().toISOString(),
                type: 'discovered' as const,
                school_name: newSchool.name,
                summary: `Live web search added ${newSchool.name} ??? ${newProgram.name} (${newSchool.global_tier}, ${newSchool.credibility_score}/100).`,
                source_url: newProgram.official_url,
              },
              ...prev.syncMeta.changelog,
            ].slice(0, 40),
          },
        }));

        return {
          ok: true,
          addedSchoolName: `${newSchool.name} ??? ${newProgram.name}`,
          message: `Found and added ${newSchool.name} (${newProgram.name}) with ${newDeadlines.length} round(s)!`,
        };
      } catch (err) {
        return {
          ok: false,
          message: err instanceof Error ? err.message : 'Live web research failed.',
        };
      } finally {
        setSyncingLive(false);
      }
    },
    [mode, updateLocalState, user]
  );

  // Auth methods
  const signInWithEmail = useCallback(async (email: string, password: string) => {
    const supabase = getSupabaseClient();
    if (!supabase) return { error: 'Supabase is not configured in environment variables.' };
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error ? error.message : null };
  }, []);

  const signUpWithEmail = useCallback(async (email: string, password: string) => {
    const supabase = getSupabaseClient();
    if (!supabase) return { error: 'Supabase is not configured in environment variables.' };
    const { error } = await supabase.auth.signUp({ email, password });
    return { error: error ? error.message : null };
  }, []);

  const signOut = useCallback(async () => {
    const supabase = getSupabaseClient();
    if (supabase) await supabase.auth.signOut();
  }, []);

  // Seed
  const seedDatabase = useCallback(async () => {
    const bundle = buildSeedBundle();
    if (mode === 'supabase' && user) {
      const supabase = getSupabaseClient()!;
      await supabase.from('schools').upsert(bundle.schools.map((s) => ({ ...s, owner: user.id })));
      await supabase.from('programs').upsert(bundle.programs.map((p) => ({ ...p, owner: user.id })));
      await supabase.from('deadlines').upsert(bundle.deadlines.map((d) => ({ ...d, owner: user.id })));
      if (bundle.applications.length) {
        await supabase.from('applications').upsert(bundle.applications.map((a) => ({ ...a, owner: user.id })));
      }
      if (bundle.tasks.length) {
        await supabase.from('tasks').upsert(bundle.tasks.map((t) => ({ ...t, owner: user.id })));
      }
      await loadSupabase(user);
    } else {
      updateLocalState((prev) => ({
        ...prev,
        schools: bundle.schools,
        programs: bundle.programs,
        deadlines: bundle.deadlines,
        applications: bundle.applications,
        tasks: bundle.tasks,
        syncMeta: bundle.syncMeta,
      }));
    }
  }, [mode, user, loadSupabase, updateLocalState]);

  const importBundle = useCallback(
    async (bundle: Partial<StoreState>) => {
      if (mode === 'supabase' && user) {
        const supabase = getSupabaseClient()!;
        if (bundle.schools?.length) {
          await supabase.from('schools').upsert(bundle.schools.map((s) => ({ ...s, owner: user.id })));
        }
        if (bundle.programs?.length) {
          await supabase.from('programs').upsert(bundle.programs.map((p) => ({ ...p, owner: user.id })));
        }
        if (bundle.deadlines?.length) {
          await supabase.from('deadlines').upsert(bundle.deadlines.map((d) => ({ ...d, owner: user.id })));
        }
        await loadSupabase(user);
      } else {
        updateLocalState((prev) => ({
          ...prev,
          schools: bundle.schools ? [...prev.schools, ...bundle.schools] : prev.schools,
          programs: bundle.programs ? [...prev.programs, ...bundle.programs] : prev.programs,
          deadlines: bundle.deadlines ? [...prev.deadlines, ...bundle.deadlines] : prev.deadlines,
        }));
      }
    },
    [mode, user, loadSupabase, updateLocalState]
  );

  // CRUD Mutations
  const addSchool = useCallback(
    async (school: Omit<School, 'id'>) => {
      const record: School = {
        ...school,
        id: generateId(),
        region: school.region ?? (school.country.toLowerCase() === 'india' ? 'India' : 'Abroad'),
        global_tier: school.global_tier ?? 'Tier 2',
        credibility_score: school.credibility_score ?? 75,
      };
      if (mode === 'supabase' && user) {
        const supabase = getSupabaseClient()!;
        await supabase.from('schools').insert({ ...record, owner: user.id });
      }
      updateLocalState((prev) => ({ ...prev, schools: [...prev.schools, record] }));
      return record;
    },
    [mode, user, updateLocalState]
  );

  const addProgram = useCallback(
    async (program: Omit<Program, 'id'>) => {
      const record: Program = { ...program, id: generateId() };
      if (mode === 'supabase' && user) {
        const supabase = getSupabaseClient()!;
        await supabase.from('programs').insert({ ...record, owner: user.id });
      }
      updateLocalState((prev) => ({ ...prev, programs: [...prev.programs, record] }));
      return record;
    },
    [mode, user, updateLocalState]
  );

  const updateProgramNotes = useCallback(
    async (programId: string, notes: string) => {
      if (mode === 'supabase' && user) {
        const supabase = getSupabaseClient()!;
        await supabase.from('programs').update({ notes }).eq('id', programId);
      }
      updateLocalState((prev) => ({
        ...prev,
        programs: prev.programs.map((p) => (p.id === programId ? { ...p, notes } : p)),
      }));
    },
    [mode, user, updateLocalState]
  );

  const addDeadline = useCallback(
    async (deadline: Omit<Deadline, 'id'>) => {
      const record: Deadline = { ...deadline, id: generateId() };
      if (mode === 'supabase' && user) {
        const supabase = getSupabaseClient()!;
        await supabase.from('deadlines').insert({ ...record, owner: user.id });
      }
      updateLocalState((prev) => ({ ...prev, deadlines: [...prev.deadlines, record] }));
      return record;
    },
    [mode, user, updateLocalState]
  );

  const updateDeadline = useCallback(
    async (id: string, patch: Partial<Deadline>) => {
      if (mode === 'supabase' && user) {
        const supabase = getSupabaseClient()!;
        await supabase.from('deadlines').update(patch).eq('id', id);
      }
      updateLocalState((prev) => ({
        ...prev,
        deadlines: prev.deadlines.map((d) => (d.id === id ? { ...d, ...patch } : d)),
      }));
    },
    [mode, user, updateLocalState]
  );

  const verifyDeadlineNow = useCallback(
    async (id: string) => {
      const today = new Date().toISOString().slice(0, 10);
      const patch: { confidence: ConfidenceLevel; last_verified_at: string } = {
        confidence: 'verified',
        last_verified_at: today,
      };
      await updateDeadline(id, patch);
    },
    [updateDeadline]
  );

  const deleteDeadline = useCallback(
    async (id: string) => {
      if (mode === 'supabase' && user) {
        const supabase = getSupabaseClient()!;
        await supabase.from('deadlines').delete().eq('id', id);
      }
      updateLocalState((prev) => ({
        ...prev,
        deadlines: prev.deadlines.filter((d) => d.id !== id),
      }));
    },
    [mode, user, updateLocalState]
  );

  const setApplicationStatus = useCallback(
    async (programId: string, status: ApplicationStatus, targetRoundId?: string | null) => {
      const existing = state.applications.find((a) => a.program_id === programId);
      const appliedOn = status === 'applied' ? new Date().toISOString().slice(0, 10) : existing?.applied_on ?? null;

      if (existing) {
        const updated: Application = {
          ...existing,
          status,
          target_round_id: targetRoundId !== undefined ? targetRoundId : existing.target_round_id,
          applied_on: appliedOn,
        };
        if (mode === 'supabase' && user) {
          const supabase = getSupabaseClient()!;
          await supabase
            .from('applications')
            .update({ status: updated.status, target_round_id: updated.target_round_id, applied_on: updated.applied_on })
            .eq('id', existing.id);
        }
        updateLocalState((prev) => ({
          ...prev,
          applications: prev.applications.map((a) => (a.id === existing.id ? updated : a)),
        }));
      } else {
        const newApp: Application = {
          id: generateId(),
          program_id: programId,
          status,
          target_round_id: targetRoundId ?? null,
          applied_on: appliedOn,
          notes: null,
        };
        const newTasks: Task[] =
          status === 'skipped'
            ? []
            : DEFAULT_CHECKLIST_TITLES.map((title) => ({
                id: generateId(),
                application_id: newApp.id,
                title,
                due_on: null,
                done: false,
              }));

        if (mode === 'supabase' && user) {
          const supabase = getSupabaseClient()!;
          await supabase.from('applications').insert({ ...newApp, owner: user.id });
          if (newTasks.length) {
            await supabase.from('tasks').insert(newTasks.map((t) => ({ ...t, owner: user.id })));
          }
        }
        updateLocalState((prev) => ({
          ...prev,
          applications: [...prev.applications, newApp],
          tasks: [...prev.tasks, ...newTasks],
        }));
      }
    },
    [state.applications, mode, user, updateLocalState]
  );

  const updateApplicationNotes = useCallback(
    async (applicationId: string, notes: string) => {
      if (mode === 'supabase' && user) {
        const supabase = getSupabaseClient()!;
        await supabase.from('applications').update({ notes }).eq('id', applicationId);
      }
      updateLocalState((prev) => ({
        ...prev,
        applications: prev.applications.map((a) => (a.id === applicationId ? { ...a, notes } : a)),
      }));
    },
    [mode, user, updateLocalState]
  );

  const addTask = useCallback(
    async (applicationId: string, title: string, dueOn?: string | null) => {
      const task: Task = {
        id: generateId(),
        application_id: applicationId,
        title,
        due_on: dueOn ?? null,
        done: false,
      };
      if (mode === 'supabase' && user) {
        const supabase = getSupabaseClient()!;
        await supabase.from('tasks').insert({ ...task, owner: user.id });
      }
      updateLocalState((prev) => ({ ...prev, tasks: [...prev.tasks, task] }));
    },
    [mode, user, updateLocalState]
  );

  const toggleTask = useCallback(
    async (taskId: string) => {
      const target = state.tasks.find((t) => t.id === taskId);
      if (!target) return;
      const nextDone = !target.done;
      if (mode === 'supabase' && user) {
        const supabase = getSupabaseClient()!;
        await supabase.from('tasks').update({ done: nextDone }).eq('id', taskId);
      }
      updateLocalState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) => (t.id === taskId ? { ...t, done: nextDone } : t)),
      }));
    },
    [state.tasks, mode, user, updateLocalState]
  );

  const deleteTask = useCallback(
    async (taskId: string) => {
      if (mode === 'supabase' && user) {
        const supabase = getSupabaseClient()!;
        await supabase.from('tasks').delete().eq('id', taskId);
      }
      updateLocalState((prev) => ({
        ...prev,
        tasks: prev.tasks.filter((t) => t.id !== taskId),
      }));
    },
    [mode, user, updateLocalState]
  );

  const updateSettings = useCallback(
    async (patch: Partial<UserSettings>) => {
      const nextSettings: UserSettings = { ...state.settings, ...patch };
      if (mode === 'supabase' && user) {
        const supabase = getSupabaseClient()!;
        await supabase.from('settings').upsert({ ...nextSettings, owner: user.id }, { onConflict: 'owner' });
      }
      updateLocalState((prev) => ({ ...prev, settings: nextSettings }));
    },
    [state.settings, mode, user, updateLocalState]
  );

  const programsWithRelations = useMemo<ProgramWithRelations[]>(() => {
    const schoolMap = new Map(state.schools.map((s) => [s.id, s]));
    const deadlinesByProgram = new Map<string, Deadline[]>();
    for (const d of state.deadlines) {
      const arr = deadlinesByProgram.get(d.program_id) || [];
      arr.push(d);
      deadlinesByProgram.set(d.program_id, arr);
    }
    const appByProgram = new Map(state.applications.map((a) => [a.program_id, a]));
    const tasksByApp = new Map<string, Task[]>();
    for (const t of state.tasks) {
      const arr = tasksByApp.get(t.application_id) || [];
      arr.push(t);
      tasksByApp.set(t.application_id, arr);
    }

    return state.programs
      .map((p) => {
        const school = schoolMap.get(p.school_id);
        if (!school) return null;
        const app = appByProgram.get(p.id) ?? null;
        return {
          ...p,
          school,
          deadlines: deadlinesByProgram.get(p.id) || [],
          application: app,
          tasks: app ? tasksByApp.get(app.id) || [] : [],
        };
      })
      .filter((x): x is ProgramWithRelations => x !== null);
  }, [state.schools, state.programs, state.deadlines, state.applications, state.tasks]);

  return (
    <StoreContext.Provider
      value={{
        mode,
        isSupabaseReady: isSupabaseConfigured,
        user,
        loading,
        syncError,
        syncMeta: state.syncMeta,
        syncingLive,
        githubActionsSyncUrl: GITHUB_ACTIONS_SYNC_URL,
        schools: state.schools,
        programs: state.programs,
        deadlines: state.deadlines,
        applications: state.applications,
        tasks: state.tasks,
        settings: state.settings,
        previousOpenedAt,
        programsWithRelations,
        theme,
        setTheme,
        signInWithEmail,
        signUpWithEmail,
        signOut,
        seedDatabase,
        refreshLiveCatalog,
        researchSchoolFromWeb,
        importBundle,
        addSchool,
        addProgram,
        updateProgramNotes,
        addDeadline,
        updateDeadline,
        verifyDeadlineNow,
        deleteDeadline,
        setApplicationStatus,
        updateApplicationNotes,
        addTask,
        toggleTask,
        deleteTask,
        updateSettings,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
