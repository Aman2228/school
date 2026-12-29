#!/usr/bin/env node
/**
 * Live Web Sync & Autonomous Discovery Engine (Zero external npm dependencies)
 * Uses free DuckDuckGo Lite live web search + free-tier Gemini/Gemma models
 * to continuously verify Indian & Abroad B-school deadlines, discover missing
 * schools, update public/live-data.json, AND upsert directly to Supabase.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const GEMINI_API_KEY = (process.env.GEMINI_API_KEY || '').trim();
const SYNC_MODE = process.env.SYNC_MODE || 'verify-and-discover';
const TARGET_QUERY = (process.env.TARGET_QUERY || '').trim();
const MAX_VERIFY = Number(process.env.MAX_VERIFY || 24);
const MAX_PROGRAM_AUDIT = Number(process.env.MAX_PROGRAM_AUDIT || 4);
const SUPABASE_URL = (process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
const SUPABASE_SERVICE_ROLE_KEY = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
const SUPABASE_OWNER_ID = (process.env.SUPABASE_OWNER_ID || '00000000-0000-0000-0000-000000000001').trim();

const LIVE_DATA_PATH = path.resolve(process.cwd(), 'public/live-data.json');
const TODAY = new Date().toISOString().slice(0, 10);
const NOW_ISO = new Date().toISOString();

if (!GEMINI_API_KEY) {
  console.error('❌ GEMINI_API_KEY is not set in GitHub Actions secrets.');
  process.exit(1);
}

function detUuid(key) {
  const hash = crypto.createHash('sha1').update(`admissions-tracker:${key}`).digest();
  hash[6] = (hash[6] & 0x0f) | 0x50;
  hash[8] = (hash[8] & 0x3f) | 0x80;
  const hex = hash.toString('hex').slice(0, 32);
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function extractJson(rawText) {
  if (!rawText) return null;
  const cleaned = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(cleaned.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

async function fetchLiveWebContext(query) {
  try {
    const q = encodeURIComponent(`${query} admissions deadlines 2026 2027 tuition official`);
    const res = await fetch(`https://lite.duckduckgo.com/lite/?q=${q}`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; AdmissionsTracker/2.0)' },
    });
    if (!res.ok) return { text: '', urls: [] };
    const html = await res.text();
    const urls = [];
    for (const m of html.matchAll(/uddg=([^&"']+)/g)) {
      try {
        const decoded = decodeURIComponent(m[1]);
        if (decoded.startsWith('http') && !urls.includes(decoded)) urls.push(decoded);
      } catch {
        // ignore malformed URL
      }
      if (urls.length >= 6) break;
    }
    const stripped = html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 4500);
    return { text: stripped, urls };
  } catch {
    return { text: '', urls: [] };
  }
}


async function fetchOfficialPageText(url) {
  if (!url || !/^https?:\/\//i.test(url)) return '';
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 6500);
    const res = await fetch(url, {
      signal: ctrl.signal,
      redirect: 'follow',
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; AdmissionsTracker/2.0)' },
    });
    clearTimeout(t);
    if (!res.ok) return '';
    const ct = res.headers.get('content-type') || '';
    if (!ct.includes('text/html') && !ct.includes('text/plain')) return '';
    const html = await res.text();
    return html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 3500);
  } catch {
    return '';
  }
}

async function callFreeAi(prompt, searchQuery, officialUrl = null) {
  const [webCtx, officialText] = await Promise.all([
    searchQuery ? fetchLiveWebContext(searchQuery) : Promise.resolve({ text: '', urls: [] }),
    officialUrl ? fetchOfficialPageText(officialUrl) : Promise.resolve(''),
  ]);
  // Also fetch the top admissions subpage returned by live search if different from officialUrl
  let secondaryPageUrl = null;
  let secondaryText = '';
  if (webCtx.urls.length > 0) {
    const candidateUrl = webCtx.urls.find(
      (u) => u !== officialUrl && /\.(edu|ac\.in|edu\.in|edu\.sg|ac\.uk|fr|ch|de|es|it|nl|ca|org|com)/i.test(u)
    );
    if (candidateUrl) {
      secondaryPageUrl = candidateUrl;
      secondaryText = await fetchOfficialPageText(candidateUrl);
    }
  }
  const parts = [];
  if (officialText) {
    parts.push(`OFFICIAL SCHOOL PAGE (${officialUrl}, fetched ${TODAY}):\n${officialText}`);
  }
  if (secondaryText) {
    parts.push(`SECONDARY ADMISSIONS PAGE (${secondaryPageUrl}, fetched ${TODAY}):\n${secondaryText}`);
  }
  if (webCtx.text) {
    parts.push(`LIVE WEB SEARCH SNIPPETS (fetched ${TODAY}):\nURLs: ${webCtx.urls.join(', ')}\nText: ${webCtx.text}`);
  }
  const webBlock = parts.length ? `\n\n${parts.join('\n\n')}\n` : '';

  const models = [
    'gemini-3.1-flash-lite',
    'gemini-3.5-flash-lite',
    'gemini-3.8-flash',
    'gemma-4-31b-it',
  ];

  let lastErr = 'All free AI models failed';
  for (const model of models) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': GEMINI_API_KEY,
          },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt + webBlock }] }],
            generationConfig: { temperature: 0.1 },
          }),
        }
      );

      if (res.ok) {
        const json = await res.json();
        const candidate = json.candidates?.[0];
        const text = (candidate?.content?.parts || []).map((p) => p.text || '').join('\n');
        return { text, data: extractJson(text), groundedUrls: webCtx.urls, model };
      }

      const errTxt = (await res.text()).slice(0, 180).replace(/\s+/g, ' ');
      lastErr = `${model} HTTP ${res.status}: ${errTxt}`;
    } catch (err) {
      lastErr = `${model}: ${err.message}`;
    }
  }
  throw new Error(lastErr);
}

function isValidIso(dt) {
  if (!dt || typeof dt !== 'string') return false;
  const parsed = new Date(dt);
  if (Number.isNaN(parsed.getTime()) || dt.length < 10) return false;
  const yr = parsed.getUTCFullYear();
  return yr >= 2025 && yr <= 2029;
}

function getHostname(u) {
  try { return new URL(u).hostname.replace(/^www\./i, '').toLowerCase(); } catch { return ''; }
}

function normalizeName(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

async function verifyProgram(school, program, existingDeadlines) {
  const prompt = `You are a strict admissions data verifier. Today is ${TODAY}.
Using the live web search snippets below, verify the OFFICIAL 2026-2027 application deadlines (for 2027 intake) for:
School: ${school.name} (${school.city || ''}, ${school.country})
Program: ${program.name} (${program.degree_type})
Official URL hint: ${program.official_url || school.website || 'find official page'}

CRITICAL RULES:
1. NEVER invent or guess a deadline date. If a 2027 intake deadline is not confirmed in the snippets, return deadline_at: null and confidence: "unverified".
2. Use ISO 8601 format with timezone offset for deadline_at (e.g. "2027-02-17T23:59:00+01:00" or "2027-01-25T23:59:00+05:30").
3. Set confidence to "verified" ONLY if confirmed on the official school domain, or "tracker" if from a reputable admissions tracker.

Return ONLY valid JSON:
{
  "official_url": "https://...",
  "tuition": 50000,
  "currency": "EUR",
  "application_fee": 150,
  "tests_accepted": ["GMAT", "GRE"],
  "notes_update": "short 1-sentence factual note incl. scholarships/waivers or null",
  "deadlines": [
    {
      "round_label": "Round 1",
      "deadline_at": null,
      "timezone": "Asia/Kolkata",
      "is_rolling": false,
      "confidence": "unverified",
      "source_url": "https://..."
    }
  ]
}`;

  const { data, groundedUrls } = await callFreeAi(prompt, `${school.name} ${program.name}`, program.official_url || school.website);
  if (!data || !Array.isArray(data.deadlines)) return null;

  const validDeadlines = data.deadlines
    .filter((d) => d && typeof d.round_label === 'string' && d.round_label.trim().length > 0)
    .map((d, idx) => {
      const iso = isValidIso(d.deadline_at) ? d.deadline_at : null;
      const src = d.source_url || groundedUrls[0] || program.official_url || school.website || null;
      const officialHost = getHostname(program.official_url || school.website);
      const srcHost = getHostname(src);
      let conf = iso && ['verified', 'tracker'].includes(d.confidence) ? d.confidence : 'unverified';
      if (conf === 'verified' && officialHost && srcHost && !srcHost.endsWith(officialHost) && !officialHost.endsWith(srcHost)) {
        conf = 'tracker';
      }
      return {
        id: detUuid(`deadline:${school.name}:${program.name}:${idx}:${d.round_label}`),
        program_id: program.id,
        round_label: d.round_label.trim(),
        deadline_at: iso,
        timezone: d.timezone || existingDeadlines[0]?.timezone || (school.region === 'India' ? 'Asia/Kolkata' : 'UTC'),
        is_rolling: Boolean(d.is_rolling),
        confidence: conf,
        source_url: src,
        last_verified_at: conf === 'unverified' ? null : TODAY,
      };
    });

  const hasRealInfo = validDeadlines.some((d) => d.deadline_at !== null || d.is_rolling);
  if (!hasRealInfo) return null;

  return {
    official_url: data.official_url || program.official_url,
    tuition: typeof data.tuition === 'number' && data.tuition > 0 ? data.tuition : program.tuition,
    currency: data.currency || program.currency,
    application_fee:
      typeof data.application_fee === 'number' && data.application_fee >= 0
        ? data.application_fee
        : program.application_fee,
    tests_accepted:
      Array.isArray(data.tests_accepted) && data.tests_accepted.length > 0
        ? data.tests_accepted
        : program.tests_accepted,
    notes: data.notes_update || program.notes,
    deadlines: validDeadlines,
    source_url: validDeadlines[0]?.source_url || groundedUrls[0] || null,
  };
}

async function discoverSchools(existingSchoolNames, targetQuery, regionHint) {
  const existingList = existingSchoolNames.join(', ');
  const prompt = targetQuery
    ? `You are an elite global B-school admissions researcher. Today is ${TODAY}.
Search and extract verified 2026-2027 admissions details for: "${targetQuery}".
NEVER invent a deadline date — set deadline_at: null and confidence: "unverified" if not confirmed in the snippets.
Return ONLY valid JSON with key "discoveries" (array of 1 object: { school, programs: [{ ..., deadlines }] }).`
    : regionHint === 'India'
      ? `You are an expert Indian MBA/PGDM admissions researcher. Today is ${TODAY}.
We already track these ${existingSchoolNames.length} schools:
${existingList}

Identify up to 3 HIGH-CREDIBILITY Indian B-schools (include ALL relevant MBA/PGDM/PGP/HRM/BA/Deferred programs offered by each school) (IIMs, IIT management schools, XLRI, SPJIMR, MDI, IIFT, JBIMS, NMIMS, SIBM, SCMHRD, TISS, MICA, IMT Ghaziabad, IMI Delhi, XIMB, TAPMI, Great Lakes, FORE, GIM, IRMA, IIM Bodh Gaya, IIM Sirmaur, IIM Jammu, IIM Sambalpur, IIM Amritsar, IIM Vizag, IIM Nagpur, DSE, DFS, DBE, Sydenham SIMSREE, KJ Somaiya, Welingkar, etc.) that are NOT in our list above.
CRITICAL: Do NOT repeat any school already listed. NEVER invent a deadline date — use deadline_at: null and confidence: "unverified" unless confirmed in snippets.
Return ONLY valid JSON with key "discoveries" (array of 1 to 3 objects matching { school: { name, country: "India", city, website, region: "India", global_tier, credibility_score, ranking_summary, accreditations }, programs: [{ name, degree_type, duration_months, intake, accepts_freshers, max_work_exp_years, tests_accepted, test_waiver_possible, tuition, currency: "INR", application_fee, official_url, notes, deadlines: [{ round_label, deadline_at, timezone: "Asia/Kolkata", is_rolling, confidence, source_url }] }] }).`
      : `You are an elite global B-school admissions researcher. Today is ${TODAY}.
We already track these ${existingSchoolNames.length} schools:
${existingList}

Identify up to 3 HIGH-CREDIBILITY Abroad business schools (include ALL relevant MiM, MFin, MSBA, MBA, and Deferred MBA programs offered by each school) (MiM, MFin, MSBA, MBA, Deferred MBA — e.g. US T25, UK Russell Group/LSE/Imperial/Warwick/Manchester/Edinburgh, Europe HEC/ESSEC/ESCP/EDHEC/emlyon/IE/ESADE/Bocconi/RSM/Mannheim/WHU/SSE/St. Gallen/ETH/WU Vienna, Canada Rotman/Ivey/Schulich/McGill, Asia NUS/NTU/SMU/HKUST/HKU/CUHK/ISB) that are NOT in our list above.
CRITICAL: Do NOT repeat any school already listed. NEVER invent a deadline date — use deadline_at: null and confidence: "unverified" unless confirmed in snippets.
Return ONLY valid JSON with key "discoveries" (array of 1 to 3 objects matching { school: { name, country, city, website, region: "Abroad", global_tier, credibility_score, ranking_summary, accreditations }, programs: [{ name, degree_type, duration_months, intake, accepts_freshers, max_work_exp_years, tests_accepted, test_waiver_possible, tuition, currency, application_fee, official_url, notes, deadlines: [{ round_label, deadline_at, timezone, is_rolling, confidence, source_url }] }] }).`;

  const slot = Math.floor(new Date().getUTCHours() / 2);
  const indiaQueries = [
    'IIM MBA PGP PGP-YL PGP-BA admissions 2026 2027 deadlines India',
    'IIT MBA SJMSOM DMS VGSoM DoMS admissions 2026 2027 deadlines India',
    'XLRI SPJIMR MDI IIFT FMS JBIMS TISS admissions 2026 2027 deadlines',
    'NMIMS SIBM SCMHRD MICA IMT IMI XIMB TAPMI GIM Great Lakes admissions 2026 2027 deadlines',
  ];
  const abroadQueries = [
    'US top MBA Deferred MBA MiM MSBA MFin 2026 2027 application deadlines',
    'UK LBS Oxford Cambridge LSE Imperial Warwick Manchester MiM MBA MFin 2026 2027 deadlines',
    'Europe INSEAD HEC ESSEC ESCP Bocconi IE IESE ESADE St Gallen RSM MiM MBA 2026 2027 deadlines',
    'Canada Asia Rotman Ivey Schulich McGill NUS NTU SMU HKUST HKU MBA MiM 2026 2027 deadlines',
  ];
  const searchQ = targetQuery
    ? targetQuery
    : regionHint === 'India'
      ? indiaQueries[slot % indiaQueries.length]
      : abroadQueries[slot % abroadQueries.length];

  const { data, groundedUrls } = await callFreeAi(prompt, searchQ);
  if (!data || !Array.isArray(data.discoveries)) return [];
  return data.discoveries.map((d) => ({ ...d, _fallbackUrl: groundedUrls[0] || null }));
}


async function auditMissingPrograms(school, existingPrograms) {
  const existingNames = existingPrograms.map((p) => p.name).join(', ');
  const prompt = `You are a thorough global & Indian B-school admissions researcher. Today is ${TODAY}.
School: ${school.name} (${school.city || ''}, ${school.country})
Programs ALREADY tracked for this school: ${existingNames || 'None'}

Check the live web snippets below and identify up to 2 OTHER relevant flagship graduate management programs offered by ${school.name} that are NOT already tracked above (e.g., MBA, PGDM, PGP, PGP-YL, PGP-BA, PGP-FABM, HRM, MiM, MFin, MSBA, Deferred MBA, Executive/Early-Career MBA).
CRITICAL RULES:
1. Do NOT repeat or rename any program already tracked above. If no important program is missing, return {"missing_programs": []}.
2. NEVER invent a deadline date — set deadline_at: null and confidence: "unverified" unless confirmed in the snippets.
Return ONLY valid JSON:
{
  "missing_programs": [
    {
      "name": "Program Name",
      "degree_type": "MBA",
      "duration_months": 24,
      "intake": "2027",
      "accepts_freshers": true,
      "max_work_exp_years": null,
      "tests_accepted": ["CAT", "GMAT"],
      "test_waiver_possible": false,
      "tuition": null,
      "currency": "${school.region === 'India' ? 'INR' : 'USD'}",
      "application_fee": null,
      "official_url": "${school.website || ''}",
      "notes": "short factual note or null",
      "deadlines": [
        {
          "round_label": "Round 1",
          "deadline_at": null,
          "timezone": "${school.region === 'India' ? 'Asia/Kolkata' : 'UTC'}",
          "is_rolling": false,
          "confidence": "unverified",
          "source_url": "${school.website || ''}"
        }
      ]
    }
  ]
}`;

  const { data, groundedUrls } = await callFreeAi(
    prompt,
    `${school.name} MBA PGDM MiM MFin MSBA programs admissions 2026 2027`
  );
  if (!data || !Array.isArray(data.missing_programs)) return [];
  return data.missing_programs.map((p) => ({ ...p, _fallbackUrl: groundedUrls[0] || school.website || null }));
}

async function upsertToSupabase(table, rows) {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY || rows.length === 0) return;
  const chunkSize = 50;
  for (let i = 0; i < rows.length; i += chunkSize) {
    const chunk = rows.slice(i, i + chunkSize);
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=minimal',
      },
      body: JSON.stringify(chunk),
    });
    if (!res.ok) {
      const txt = await res.text();
      console.warn(`  ⚠️ Supabase upsert ${table} HTTP ${res.status}: ${txt.slice(0, 180)}`);
    }
  }
}

async function syncAllToSupabase(payload) {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    console.log('ℹ️ SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY not set; skipping DB upsert.');
    return;
  }
  console.log('☁️ Syncing updated catalog to Supabase...');
  const schools = payload.schools.map((s) => ({
    id: s.id,
    owner: SUPABASE_OWNER_ID,
    name: s.name,
    country: s.country,
    city: s.city ?? null,
    website: s.website ?? null,
    logo_url: s.logo_url ?? null,
    region: s.region ?? (String(s.country || '').toLowerCase() === 'india' ? 'India' : 'Abroad'),
    global_tier: s.global_tier ?? 'Tier 1',
    credibility_score: s.credibility_score ?? 80,
    ranking_summary: s.ranking_summary ?? null,
    accreditations: s.accreditations ?? [],
  }));
  const programs = payload.programs.map((p) => ({
    id: p.id,
    owner: SUPABASE_OWNER_ID,
    school_id: p.school_id,
    name: p.name,
    degree_type: p.degree_type ?? 'Other',
    duration_months: p.duration_months ?? null,
    intake: p.intake ?? null,
    accepts_freshers: p.accepts_freshers !== false,
    max_work_exp_years: p.max_work_exp_years ?? null,
    tests_accepted: p.tests_accepted ?? [],
    test_waiver_possible: Boolean(p.test_waiver_possible),
    tuition: p.tuition ?? null,
    currency: p.currency ?? null,
    application_fee: p.application_fee ?? null,
    official_url: p.official_url ?? null,
    notes: p.notes ?? null,
  }));
  const deadlines = payload.deadlines.map((d) => ({
    id: d.id,
    owner: SUPABASE_OWNER_ID,
    program_id: d.program_id,
    round_label: d.round_label,
    deadline_at: d.deadline_at ?? null,
    timezone: d.timezone ?? 'Asia/Kolkata',
    is_rolling: Boolean(d.is_rolling),
    confidence: d.confidence ?? 'unverified',
    source_url: d.source_url ?? null,
    last_verified_at: d.last_verified_at ?? null,
  }));

  await upsertToSupabase('schools', schools);
  await upsertToSupabase('programs', programs);
  await upsertToSupabase('deadlines', deadlines);
  console.log(`☁️ Supabase synced: ${schools.length} schools, ${programs.length} programs, ${deadlines.length} deadlines.`);
}

async function main() {
  if (!fs.existsSync(LIVE_DATA_PATH)) {
    console.error(`❌ ${LIVE_DATA_PATH} not found.`);
    process.exit(1);
  }

  const payload = JSON.parse(fs.readFileSync(LIVE_DATA_PATH, 'utf8'));
  const changelog = Array.isArray(payload.sync_meta?.changelog)
    ? [...payload.sync_meta.changelog]
    : [];
  const newlyDiscoveredIds = new Set(payload.sync_meta?.newly_discovered_school_ids || []);

  const schoolMap = new Map(payload.schools.map((s) => [s.id, s]));
  const normalizedSchoolNames = new Set(payload.schools.map((s) => normalizeName(s.name)));

  let changesCount = 0;

  // PASS 1: Verify priority Indian + Abroad programs evenly
  if (!TARGET_QUERY && (SYNC_MODE === 'verify-and-discover' || SYNC_MODE === 'verify-only')) {
    const deadlinesByProg = new Map();
    for (const d of payload.deadlines) {
      const list = deadlinesByProg.get(d.program_id) || [];
      list.push(d);
      deadlinesByProg.set(d.program_id, list);
    }

    const nowMs = Date.now();
    const allCandidates = payload.programs
      .map((p) => {
        const dls = deadlinesByProg.get(p.id) || [];
        const hasUnverified = dls.some((d) => d.confidence === 'unverified' || !d.deadline_at);
        const dueSoon = dls.some((d) => {
          if (!d.deadline_at) return false;
          const diff = new Date(d.deadline_at).getTime() - nowMs;
          return diff >= 0 && diff <= 14 * 24 * 60 * 60 * 1000;
        });
        const oldestVerified = dls.reduce((min, d) => {
          const ts = d.last_verified_at ? new Date(d.last_verified_at).getTime() : 0;
          return Math.min(min, ts);
        }, Number.MAX_SAFE_INTEGER);
        const school = schoolMap.get(p.school_id);
        const score = school?.credibility_score || 70;
        return { p, school, dls, hasUnverified, dueSoon, oldestVerified, score };
      })
      .filter((x) => Boolean(x.school))
      .sort((a, b) => {
        if (a.dueSoon !== b.dueSoon) return a.dueSoon ? -1 : 1;
        if (a.hasUnverified !== b.hasUnverified) return a.hasUnverified ? -1 : 1;
        if (a.oldestVerified !== b.oldestVerified) return a.oldestVerified - b.oldestVerified;
        return b.score - a.score;
      });

    const half = Math.max(1, Math.floor(MAX_VERIFY / 2));
    const indiaCands = allCandidates.filter((x) => x.school.region === 'India' || x.school.country === 'India').slice(0, half);
    const abroadCands = allCandidates.filter((x) => x.school.region !== 'India' && x.school.country !== 'India').slice(0, MAX_VERIFY - indiaCands.length);
    const candidates = [...indiaCands, ...abroadCands];

    console.log(`🔍 Pass 1: Verifying ${candidates.length} priority programs (${indiaCands.length} India + ${abroadCands.length} Abroad)...`);

    for (const item of candidates) {
      try {
        console.log(`  → Checking ${item.school.name} — ${item.p.name}`);
        const result = await verifyProgram(item.school, item.p, item.dls);
        if (result) {
          item.p.official_url = result.official_url;
          item.p.tuition = result.tuition;
          item.p.currency = result.currency;
          item.p.application_fee = result.application_fee;
          item.p.tests_accepted = result.tests_accepted;
          item.p.notes = result.notes;

          const existingForProg = payload.deadlines.filter((d) => d.program_id === item.p.id);
          const mergedMap = new Map();
          for (const oldD of existingForProg) {
            const isFutureVerified =
              oldD.deadline_at &&
              new Date(oldD.deadline_at).getTime() > Date.now() &&
              oldD.confidence === 'verified';
            if (isFutureVerified) {
              mergedMap.set(normalizeName(oldD.round_label), oldD);
            }
          }
          for (const newD of result.deadlines) {
            const k = normalizeName(newD.round_label);
            const prev = mergedMap.get(k);
            if (prev?.deadline_at && newD.deadline_at && prev.deadline_at.slice(0, 10) !== newD.deadline_at.slice(0, 10)) {
              changelog.unshift({
                timestamp: NOW_ISO,
                type: 'deadline_changed',
                school_name: item.school.name,
                summary: `DEADLINE CHANGED: ${item.school.name} (${item.p.name} · ${newD.round_label}) moved from ${prev.deadline_at.slice(0, 10)} to ${newD.deadline_at.slice(0, 10)}`,
                source_url: newD.source_url || result.source_url,
              });
            }
            mergedMap.set(k, newD);
          }
          const finalDeadlines = Array.from(mergedMap.values());
          payload.deadlines = payload.deadlines.filter((d) => d.program_id !== item.p.id);
          payload.deadlines.push(...finalDeadlines);

          const openCount = result.deadlines.filter(
            (d) => d.deadline_at && new Date(d.deadline_at).getTime() > Date.now()
          ).length;

          changelog.unshift({
            timestamp: NOW_ISO,
            type: 'verified',
            school_name: item.school.name,
            summary: `Verified ${item.p.name}: ${result.deadlines.length} round(s) synced (${openCount} upcoming).`,
            source_url: result.source_url,
          });
          changesCount += 1;
        }
      } catch (err) {
        console.warn(`  ⚠️ Skipped ${item.school.name}: ${err.message}`);
      }
      await sleep(1200);
    }
  }

  // PASS 2: Autonomous discovery for BOTH India & Abroad
  if (TARGET_QUERY || SYNC_MODE === 'verify-and-discover' || SYNC_MODE === 'discover-only') {
    const passes = TARGET_QUERY ? [null] : ['India', 'Abroad'];
    for (const regionHint of passes) {
      console.log(
        TARGET_QUERY
          ? `🌐 Pass 2: Searching web for "${TARGET_QUERY}"...`
          : `🌐 Pass 2 (${regionHint}): Discovering missing high-credibility ${regionHint} schools...`
      );
      try {
        const discoveries = await discoverSchools(
          payload.schools.map((s) => s.name),
          TARGET_QUERY,
          regionHint
        );

        for (const item of discoveries) {
          const s = item?.school;
          if (!s?.name || !s?.country) continue;
          const norm = normalizeName(s.name);
          if (normalizedSchoolNames.has(norm)) {
            console.log(`  ↷ Skipping duplicate: ${s.name}`);
            continue;
          }

          const schoolId = detUuid(`school:${s.name}`);
          const newSchool = {
            id: schoolId,
            name: s.name.trim(),
            country: s.country.trim(),
            city: s.city || null,
            website: s.website || item._fallbackUrl || null,
            logo_url: null,
            region: s.country.trim().toLowerCase() === 'india' ? 'India' : 'Abroad',
            global_tier: ['S-Tier', 'Tier 1', 'Tier 2', 'Tier 3'].includes(s.global_tier)
              ? s.global_tier
              : 'Tier 1',
            credibility_score:
              typeof s.credibility_score === 'number'
                ? Math.max(50, Math.min(100, Math.round(s.credibility_score)))
                : 82,
            ranking_summary: s.ranking_summary || 'Discovered via live web sync',
            accreditations: Array.isArray(s.accreditations) ? s.accreditations : [],
            is_new_discovery: true,
          };

          payload.schools.push(newSchool);
          normalizedSchoolNames.add(norm);
          newlyDiscoveredIds.add(schoolId);

          let addedProgs = 0;
          for (const p of item.programs || []) {
            if (!p?.name) continue;
            const progId = detUuid(`program:${newSchool.name}:${p.name}`);
            const validDegree = [
              'MiM', 'MS Finance', 'MS Analytics', 'MS Marketing', 'MBA', 'Deferred MBA', 'PGDM', 'Other',
            ].includes(p.degree_type)
              ? p.degree_type
              : 'Other';

            payload.programs.push({
              id: progId,
              school_id: schoolId,
              name: p.name.trim(),
              degree_type: validDegree,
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
            });

            const dList = Array.isArray(p.deadlines) && p.deadlines.length > 0
              ? p.deadlines
              : [{ round_label: '2027 Intake (Verify)', deadline_at: null, timezone: 'Asia/Kolkata', is_rolling: false, confidence: 'unverified' }];

            dList.forEach((d, idx) => {
              const iso = isValidIso(d.deadline_at) ? d.deadline_at : null;
              const conf = iso && ['verified', 'tracker'].includes(d.confidence) ? d.confidence : 'unverified';
              payload.deadlines.push({
                id: detUuid(`deadline:${newSchool.name}:${p.name}:${idx}:${d.round_label || idx}`),
                program_id: progId,
                round_label: d.round_label || `Round ${idx + 1}`,
                deadline_at: iso,
                timezone: d.timezone || (newSchool.region === 'India' ? 'Asia/Kolkata' : 'UTC'),
                is_rolling: Boolean(d.is_rolling),
                confidence: conf,
                source_url: d.source_url || p.official_url || newSchool.website,
                last_verified_at: conf === 'unverified' ? null : TODAY,
              });
            });
            addedProgs += 1;
          }

          if (addedProgs > 0) {
            changelog.unshift({
              timestamp: NOW_ISO,
              type: 'discovered',
              school_name: newSchool.name,
              summary: `Auto-discovered ${newSchool.name} (${newSchool.country}, ${newSchool.global_tier}) with ${addedProgs} program(s).`,
              source_url: newSchool.website,
            });
            changesCount += 1;
            console.log(`  ✅ Discovered & added: ${newSchool.name} (${addedProgs} programs)`);
          }
        }
      } catch (err) {
        console.warn(`⚠️ Discovery pass (${regionHint || 'target'}) failed: ${err.message}`);
      }
      await sleep(1200);
    }
  }


  // PASS 3: Audit existing India & Abroad schools for missing relevant programs
  if (!TARGET_QUERY && (SYNC_MODE === 'verify-and-discover' || SYNC_MODE === 'discover-only') && MAX_PROGRAM_AUDIT > 0) {
    const progsBySchool = new Map();
    for (const p of payload.programs) {
      const list = progsBySchool.get(p.school_id) || [];
      list.push(p);
      progsBySchool.set(p.school_id, list);
    }
    const sortedSchools = [...payload.schools].sort((a, b) => {
      const cntA = (progsBySchool.get(a.id) || []).length;
      const cntB = (progsBySchool.get(b.id) || []).length;
      if (cntA !== cntB) return cntA - cntB;
      return (b.credibility_score || 70) - (a.credibility_score || 70);
    });
    const halfAudit = Math.max(1, Math.floor(MAX_PROGRAM_AUDIT / 2));
    const indiaAudit = sortedSchools.filter((s) => s.region === 'India' || s.country === 'India').slice(0, halfAudit);
    const abroadAudit = sortedSchools.filter((s) => s.region !== 'India' && s.country !== 'India').slice(0, MAX_PROGRAM_AUDIT - indiaAudit.length);
    const auditTargets = [...indiaAudit, ...abroadAudit];

    console.log(`🔎 Pass 3: Auditing ${auditTargets.length} schools (${indiaAudit.length} India + ${abroadAudit.length} Abroad) for missing relevant programs...`);
    for (const school of auditTargets) {
      try {
        const existingProgs = progsBySchool.get(school.id) || [];
        const existingProgNorms = new Set(existingProgs.map((p) => normalizeName(p.name)));
        const missing = await auditMissingPrograms(school, existingProgs);
        for (const p of missing) {
          if (!p?.name) continue;
          const pNorm = normalizeName(p.name);
          if (!pNorm || existingProgNorms.has(pNorm)) continue;

          const progId = detUuid(`program:${school.name}:${p.name}`);
          if (payload.programs.some((x) => x.id === progId)) continue;

          const validDegree = [
            'MiM', 'MS Finance', 'MS Analytics', 'MS Marketing', 'MBA', 'Deferred MBA', 'PGDM', 'Other',
          ].includes(p.degree_type)
            ? p.degree_type
            : 'Other';

          payload.programs.push({
            id: progId,
            school_id: school.id,
            name: p.name.trim(),
            degree_type: validDegree,
            duration_months: typeof p.duration_months === 'number' ? p.duration_months : null,
            intake: p.intake || '2027',
            accepts_freshers: p.accepts_freshers !== false,
            max_work_exp_years: typeof p.max_work_exp_years === 'number' ? p.max_work_exp_years : null,
            tests_accepted: Array.isArray(p.tests_accepted) ? p.tests_accepted : ['GMAT', 'GRE'],
            test_waiver_possible: Boolean(p.test_waiver_possible),
            tuition: typeof p.tuition === 'number' ? p.tuition : null,
            currency: p.currency || (school.region === 'India' ? 'INR' : 'USD'),
            application_fee: typeof p.application_fee === 'number' ? p.application_fee : null,
            official_url: p.official_url || p._fallbackUrl || school.website,
            notes: p.notes || null,
          });
          existingProgNorms.add(pNorm);

          const dList = Array.isArray(p.deadlines) && p.deadlines.length > 0
            ? p.deadlines
            : [{ round_label: '2027 Intake (Verify)', deadline_at: null, timezone: school.region === 'India' ? 'Asia/Kolkata' : 'UTC', is_rolling: false, confidence: 'unverified' }];

          dList.forEach((d, idx) => {
            const iso = isValidIso(d.deadline_at) ? d.deadline_at : null;
            const conf = iso && ['verified', 'tracker'].includes(d.confidence) ? d.confidence : 'unverified';
            payload.deadlines.push({
              id: detUuid(`deadline:${school.name}:${p.name}:${idx}:${d.round_label || idx}`),
              program_id: progId,
              round_label: d.round_label || `Round ${idx + 1}`,
              deadline_at: iso,
              timezone: d.timezone || (school.region === 'India' ? 'Asia/Kolkata' : 'UTC'),
              is_rolling: Boolean(d.is_rolling),
              confidence: conf,
              source_url: d.source_url || p.official_url || p._fallbackUrl || school.website,
              last_verified_at: conf === 'unverified' ? null : TODAY,
            });
          });

          changelog.unshift({
            timestamp: NOW_ISO,
            type: 'discovered',
            school_name: school.name,
            summary: `Added missing program ${p.name.trim()} (${validDegree}) at ${school.name}.`,
            source_url: p.official_url || school.website,
          });
          changesCount += 1;
          console.log(`  ✅ Added missing program: ${school.name} — ${p.name.trim()}`);
        }
      } catch (err) {
        console.warn(`  ⚠️ Program audit skipped for ${school.name}: ${err.message}`);
      }
      await sleep(1200);
    }
  }

  payload.schools.sort(
    (a, b) => (b.credibility_score || 0) - (a.credibility_score || 0) || a.name.localeCompare(b.name)
  );

  payload.sync_meta = {
    last_synced_at: NOW_ISO,
    sync_source: 'github-actions-web',
    total_schools: payload.schools.length,
    total_programs: payload.programs.length,
    newly_discovered_school_ids: Array.from(newlyDiscoveredIds).slice(-30),
    changelog: changelog.slice(0, 40),
  };

  fs.writeFileSync(LIVE_DATA_PATH, JSON.stringify(payload, null, 2), 'utf8');
  await syncAllToSupabase(payload);

  const nowTs = Date.now();
  const in7dTs = nowTs + 7 * 24 * 60 * 60 * 1000;
  const progLookup = new Map(payload.programs.map((p) => [p.id, p]));
  const schLookup = new Map(payload.schools.map((s) => [s.id, s]));
  const urgent7d = payload.deadlines
    .filter((d) => d.deadline_at && new Date(d.deadline_at).getTime() >= nowTs && new Date(d.deadline_at).getTime() <= in7dTs)
    .sort((a, b) => new Date(a.deadline_at).getTime() - new Date(b.deadline_at).getTime())
    .map((d) => {
      const p = progLookup.get(d.program_id);
      const s = p ? schLookup.get(p.school_id) : null;
      const days = Math.max(0, Math.ceil((new Date(d.deadline_at).getTime() - nowTs) / (24 * 60 * 60 * 1000)));
      return `${s?.name || 'School'} (${p?.name || 'Program'} · ${d.round_label}) — ${days}d left`;
    });

  const recentDiscoveries = changelog
    .filter((c) => c.timestamp === NOW_ISO && c.type === 'discovered')
    .map((c) => c.summary);
  const deadlineChanges = changelog
    .filter((c) => c.timestamp === NOW_ISO && c.type === 'deadline_changed')
    .map((c) => c.summary);

  const summaryPath = '/tmp/sync-summary.json';
  try {
    fs.writeFileSync(
      summaryPath,
      JSON.stringify(
        {
          synced_at: NOW_ISO,
          changes_count: changesCount,
          total_schools: payload.schools.length,
          total_programs: payload.programs.length,
          urgent_7d_count: urgent7d.length,
          urgent_7d: urgent7d.slice(0, 6),
          new_discoveries: recentDiscoveries.slice(0, 6),
          deadline_changes: deadlineChanges.slice(0, 6),
        },
        null,
        2
      ),
      'utf8'
    );
  } catch {
    // ignore if /tmp is unavailable on local Windows runs
  }

  console.log(
    `✅ Sync complete! Updated ${changesCount} items. Catalog now has ${payload.schools.length} schools and ${payload.programs.length} programs. Urgent <=7d: ${urgent7d.length}.`
  );
}

main().catch((err) => {
  console.error('Fatal sync error:', err);
  process.exit(1);
});
