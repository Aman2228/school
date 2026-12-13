// Supabase Edge Function: web-research
// Enables instant in-app "Search & Add Any School from Web" and "Re-verify Live"
// using Google's Gemini 2.5 Flash API with live Google Search Grounding.
//
// Deploy:
//   supabase secrets set GEMINI_API_KEY=your_free_ai_studio_key
//   supabase functions deploy web-research

import { serve } from 'https://deno.land/std@0.224.0/http/server.ts';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function extractJson(rawText: string) {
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
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error('Could not parse structured JSON from web research response.');
  }
}

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS });
  }

  try {
    const apiKey = Deno.env.get('GEMINI_API_KEY');
    if (!apiKey) {
      return new Response(
        JSON.stringify({
          error:
            'GEMINI_API_KEY secret is not configured in Supabase Edge Functions. Set it via `supabase secrets set GEMINI_API_KEY=...`.',
        }),
        { status: 500, headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' } }
      );
    }

    const { query, mode = 'discover_school' } = await req.json();
    if (!query || typeof query !== 'string') {
      return new Response(JSON.stringify({ error: 'Missing query string.' }), {
        status: 400,
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
      });
    }

    const today = new Date().toISOString().slice(0, 10);
    const prompt =
      mode === 'verify_program'
        ? `Today is ${today}. Search the live web for the OFFICIAL 2026-2027 admissions deadlines, tuition, application fee, and accepted exams for: "${query}".
NEVER invent dates — return deadline_at: null and confidence: "unverified" if not confirmed online.
Return ONLY valid JSON:
{
  "official_url": "https://...",
  "tuition": null,
  "currency": "EUR",
  "application_fee": null,
  "tests_accepted": ["GMAT", "GRE"],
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
}`
        : `Today is ${today}. Search the live web for the business school / graduate management program: "${query}".
Extract verified 2026-2027 admissions details, credibility score (1-100), tier ("S-Tier" | "Tier 1" | "Tier 2" | "Tier 3"), ranking summary, accreditations, and official URLs.
NEVER invent a deadline date — set deadline_at: null and confidence: "unverified" if unconfirmed.
Return ONLY valid JSON:
{
  "school": {
    "name": "Official School Name",
    "country": "Country",
    "city": "City",
    "website": "https://...",
    "region": "India or Abroad",
    "global_tier": "Tier 1",
    "credibility_score": 85,
    "ranking_summary": "FT / QS / NIRF summary",
    "accreditations": ["AACSB"]
  },
  "program": {
    "name": "Program Name",
    "degree_type": "MiM",
    "duration_months": 12,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": ["GMAT", "GRE"],
    "test_waiver_possible": false,
    "tuition": null,
    "currency": "EUR",
    "application_fee": null,
    "official_url": "https://...",
    "notes": "Key eligibility and ROI notes"
  },
  "deadlines": [
    {
      "round_label": "Round 1",
      "deadline_at": null,
      "timezone": "UTC",
      "is_rolling": false,
      "confidence": "unverified",
      "source_url": "https://..."
    }
  ]
}`;

    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const geminiRes = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        tools: [{ google_search: {} }],
        generationConfig: { temperature: 0.1 },
      }),
    });

    if (!geminiRes.ok) {
      const txt = await geminiRes.text();
      return new Response(JSON.stringify({ error: `Gemini API error: ${txt.slice(0, 250)}` }), {
        status: 502,
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
      });
    }

    const geminiJson = await geminiRes.json();
    const candidate = geminiJson.candidates?.[0];
    const text = (candidate?.content?.parts || []).map((p: { text?: string }) => p.text || '').join('\n');
    const groundedUrls = (candidate?.groundingMetadata?.groundingChunks || [])
      .map((c: { web?: { uri?: string } }) => c?.web?.uri)
      .filter((u: unknown): u is string => typeof u === 'string' && u.startsWith('http'));

    const parsed = extractJson(text);
    return new Response(
      JSON.stringify({ ok: true, result: parsed, grounded_urls: groundedUrls }),
      { status: 200, headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Unexpected web research error' }),
      { status: 500, headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' } }
    );
  }
});
