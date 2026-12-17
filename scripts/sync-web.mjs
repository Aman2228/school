#!/usr/bin/env node
/**
 * Live Web Sync & Autonomous Discovery Engine (Zero external npm dependencies)
 * Uses Google's Gemini 2.5 Flash API with live Google Search Grounding
 * to verify admissions deadlines & autonomously discover top Indian and abroad B-schools.
 *
 * Required env:
 *   GEMINI_API_KEY - Free API key from https://aistudio.google.com/apikey
 * Optional env:
 *   SYNC_MODE      - 'verify-and-discover' | 'verify-only' | 'discover-only'
 *   TARGET_QUERY   - Optional specific school/program to search & add immediately
 *   MAX_VERIFY     - Max programs to verify per run (default: 8)
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const SYNC_MODE = process.env.SYNC_MODE || 'verify-and-discover';
const TARGET_QUERY = (process.env.TARGET_QUERY || '').trim();
const MAX_VERIFY = Number(process.env.MAX_VERIFY || 8);
const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

const LIVE_DATA_PATH = path.resolve(process.cwd(), 'public/live-data.json');
const TODAY = new Date().toISOString().slice(0, 10);
const NOW_ISO = new Date().toISOString();

if (!GEMINI_API_KEY) {
  console.error(
    '❌ GEMINI_API_KEY is not set. Get a free key at https://aistudio.google.com/apikey and add it under Repo Settings → Secrets → Actions.'
  );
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

async function callGeminiWithSearch(prompt) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
  const body = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    tools: [{ google_search: {} }],
    generationConfig: {
      temperature: 0.1,
    },
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API HTTP ${res.status}: ${errText.slice(0, 300)}`);
  }

  const json = await res.json();
  const candidate = json.candidates?.[0];
  const text = (candidate?.content?.parts || []).map((p) => p.text || '').join('\n');
  const groundingChunks = candidate?.groundingMetadata?.groundingChunks || [];
  const groundedUrls = groundingChunks
    .map((c) => c?.web?.uri)
    .filter((u) => typeof u === 'string' && u.startsWith('http'));

  return { text, data: extractJson(text), groundedUrls };
}

function isValidIso(dt) {
  if (!dt || typeof dt !== 'string') return false;
  const parsed = new Date(dt);
  return !Number.isNaN(parsed.getTime()) && dt.length >= 10;
}

function normalizeName(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

async function verifyProgram(school, program, existingDeadlines) {
  const prompt = `You are a strict admissions data verifier. Today is ${TODAY}.
Search the live web for the OFFICIAL 2026-2027 application deadlines (for 2027 intake) for:
School: ${school.name} (${school.city || ''}, ${school.country})
Program: ${program.name} (${program.degree_type})
Official URL hint: ${program.official_url || school.website || 'find official page'}

CRITICAL RULES:
1. NEVER invent or guess a deadline date. If a 2027 intake deadline is not confirmed on an official or authoritative page, return deadline_at: null and confidence: "unverified".
2. Use ISO 8601 format with timezone offset for deadline_at (e.g. "2027-02-17T23:59:00+01:00" or "2027-01-25T23:59:00+05:30").
3. Set confidence to "verified" ONLY if confirmed directly on the official school domain, or "tracker" if from a reputable admissions tracker.

Return ONLY valid JSON matching this exact structure (no markdown commentary):
{
  "official_url": "https://...",
  "tuition": 50000,
  "currency": "EUR",
  "application_fee": 150,
  "tests_accepted": ["GMAT", "GRE"],
  "notes_update": "short 1-sentence factual note incl. scholarships, waivers & scholarship cutoffs or null",
  "deadlines": [
    {
      "round_label": "Round 1",
      "deadline_at": "2027-01-15T23:59:00+01:00",
      "timezone": "Europe/Paris",
      "is_rolling": false,
      "confidence": "verified",
      "source_url": "https://..."
    }
  ]
}`;

  const { data, groundedUrls } = await callGeminiWithSearch(prompt);
  if (!data || !Array.isArray(data.deadlines)) return null;

  const validDeadlines = data.deadlines
    .filter((d) => d && typeof d.round_label === 'string' && d.round_label.trim().length > 0)
    .map((d, idx) => {
      const iso = isValidIso(d.deadline_at) ? d.deadline_at : null;
      const conf =
        iso && ['verified', 'tracker'].includes(d.confidence) ? d.confidence : 'unverified';
      const src = d.source_url || groundedUrls[0] || program.official_url || school.website || null;
      return {
        id: detUuid(`deadline:${school.name}:${program.name}:${idx}:${d.round_label}`),
        program_id: program.id,
        round_label: d.round_label.trim(),
        deadline_at: iso,
        timezone: d.timezone || existingDeadlines[0]?.timezone || 'Asia/Kolkata',
        is_rolling: Boolean(d.is_rolling),
        confidence: conf,
        source_url: src,
        last_verified_at: conf === 'unverified' ? null : TODAY,
      };
    });

  // Only replace if we actually got verified/tracker info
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
    deadlines: validDeadlines,
    source_url: validDeadlines[0]?.source_url || groundedUrls[0] || null,
  };
}

async function discoverSchools(existingSchoolNames, targetQuery) {
  const existingList = existingSchoolNames.join(', ');
  const prompt = targetQuery
    ? `You are an elite global B-school admissions researcher. Today is ${TODAY}.
Search the live web for this specific school/program requested by the user: "${targetQuery}".
Extract accurate, verified 2026-2027 admissions details, global/Indian credibility ranking (1-100), tier ("S-Tier", "Tier 1", "Tier 2", or "Tier 3"), accreditations, and official URLs.
NEVER invent a deadline date — if exact 2027 dates aren't confirmed on the web, set deadline_at: null and confidence: "unverified".

Return ONLY valid JSON:
{
  "discoveries": [
    {
      "school": {
        "name": "Full Official School Name",
        "country": "Country",
        "city": "City",
        "website": "https://...",
        "region": "India or Abroad",
        "global_tier": "S-Tier | Tier 1 | Tier 2 | Tier 3",
        "credibility_score": 88,
        "ranking_summary": "Short real ranking citation e.g. FT Top 25 MiM · AACSB",
        "accreditations": ["AACSB", "EQUIS"]
      },
      "programs": [
        {
          "name": "Program Name",
          "degree_type": "MiM | MS Finance | MS Analytics | MS Marketing | MBA | Deferred MBA | PGDM | Other",
          "duration_months": 12,
          "intake": "Sep 2027",
          "accepts_freshers": true,
          "max_work_exp_years": null,
          "tests_accepted": ["GMAT", "GRE"],
          "test_waiver_possible": false,
          "tuition": 45000,
          "currency": "USD",
          "application_fee": 100,
          "official_url": "https://...",
          "notes": "Key eligibility, essays, or ROI notes.",
          "deadlines": [
            {
              "round_label": "Round 1",
              "deadline_at": null,
              "timezone": "America/New_York",
              "is_rolling": false,
              "confidence": "unverified",
              "source_url": "https://..."
            }
          ]
        }
      ]
    }
  ]
}`
    : `You are an elite global B-school admissions researcher. Today is ${TODAY}.
We already track these ${existingSchoolNames.length} schools:
${existingList}

Search the live web and identify up to 2 HIGH-CREDIBILITY, fresher-friendly business schools (prefer 1 top Abroad school like Duke Fuqua MMS, Cornell Dyson, Warwick WBS, EDHEC, emlyon, HKUST, HKU, St. Gallen MBF, ETH Zurich MTEC, or Rotman AND 1 top Indian B-school like IIM Udaipur, IIM Trichy, IIM Ranchi, IIT Kharagpur VGSoM, IIT Madras DoMS, or Great Lakes) that are NOT in our list above.

CRITICAL RULES:
- Do NOT repeat any school already in the list above.
- NEVER invent a deadline date. Use deadline_at: null and confidence: "unverified" if not confirmed online.
- Include honest credibility_score (65-96), global_tier, ranking_summary, and accreditations.

Return ONLY valid JSON with key "discoveries" (array of 1 to 2 objects matching the schema: school + programs + deadlines).`;

  const { data, groundedUrls } = await callGeminiWithSearch(prompt);
  if (!data || !Array.isArray(data.discoveries)) return [];
  return data.discoveries.map((d) => ({ ...d, _fallbackUrl: groundedUrls[0] || null }));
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

  // PASS 1: Verify stale or unverified deadlines
  if (!TARGET_QUERY && (SYNC_MODE === 'verify-and-discover' || SYNC_MODE === 'verify-only')) {
    const deadlinesByProg = new Map();
    for (const d of payload.deadlines) {
      const list = deadlinesByProg.get(d.program_id) || [];
      list.push(d);
      deadlinesByProg.set(d.program_id, list);
    }

    // Prioritize programs with unverified/null deadlines, then oldest last_verified_at
    const candidates = payload.programs
      .map((p) => {
        const dls = deadlinesByProg.get(p.id) || [];
        const hasUnverified = dls.some((d) => d.confidence === 'unverified' || !d.deadline_at);
        const oldestVerified = dls.reduce((min, d) => {
          const ts = d.last_verified_at ? new Date(d.last_verified_at).getTime() : 0;
          return Math.min(min, ts);
        }, Number.MAX_SAFE_INTEGER);
        const school = schoolMap.get(p.school_id);
        const score = school?.credibility_score || 70;
        return { p, school, dls, hasUnverified, oldestVerified, score };
      })
      .filter((x) => Boolean(x.school))
      .sort((a, b) => {
        if (a.hasUnverified !== b.hasUnverified) return a.hasUnverified ? -1 : 1;
        if (a.score !== b.score) return b.score - a.score;
        return a.oldestVerified - b.oldestVerified;
      })
      .slice(0, MAX_VERIFY);

    console.log(`🔍 Pass 1: Verifying ${candidates.length} priority programs against live web...`);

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

          // Replace deadlines for this program
          payload.deadlines = payload.deadlines.filter((d) => d.program_id !== item.p.id);
          payload.deadlines.push(...result.deadlines);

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

  // PASS 2: Autonomous discovery (or targeted query)
  if (TARGET_QUERY || SYNC_MODE === 'verify-and-discover' || SYNC_MODE === 'discover-only') {
    console.log(
      TARGET_QUERY
        ? `🌐 Pass 2: Searching web for requested school "${TARGET_QUERY}"...`
        : '🌐 Pass 2: Autonomously discovering missing high-credibility Indian & abroad schools...'
    );
    try {
      const discoveries = await discoverSchools(
        payload.schools.map((s) => s.name),
        TARGET_QUERY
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
            'MiM',
            'MS Finance',
            'MS Analytics',
            'MS Marketing',
            'MBA',
            'Deferred MBA',
            'PGDM',
            'Other',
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
            summary: `Auto-discovered ${newSchool.name} (${newSchool.country}, ${newSchool.global_tier}, Score ${newSchool.credibility_score}/100) with ${addedProgs} program(s).`,
            source_url: newSchool.website,
          });
          changesCount += 1;
          console.log(`  ✅ Discovered & added: ${newSchool.name} (${addedProgs} programs)`);
        }
      }
    } catch (err) {
      console.warn(`⚠️ Discovery pass failed: ${err.message}`);
    }
  }

  // Re-sort schools by credibility score desc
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
  console.log(
    `✅ Sync complete! Updated ${changesCount} items. Catalog now has ${payload.schools.length} schools and ${payload.programs.length} programs.`
  );
}

main().catch((err) => {
  console.error('Fatal sync error:', err);
  process.exit(1);
});
