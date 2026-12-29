// Supabase Edge Function: daily-digest
// Rich 7-day urgent cards + 8-14 day summary + per-run recipients override.
// Supports Google Apps Script webhook (EMAIL_WEBHOOK_URL) or Resend (RESEND_API_KEY).
// Deploy: npx supabase functions deploy daily-digest --no-verify-jwt

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.4';

interface DeadlineRow {
  id: string;
  owner: string;
  round_label: string;
  deadline_at: string | null;
  timezone: string;
  is_rolling: boolean;
  confidence: 'verified' | 'tracker' | 'unverified';
  source_url: string | null;
  last_verified_at: string | null;
  programs: {
    name: string;
    degree_type?: string | null;
    intake?: string | null;
    tuition?: number | null;
    currency?: string | null;
    application_fee?: number | null;
    tests_accepted?: string[] | null;
    test_waiver_possible?: boolean | null;
    accepts_freshers?: boolean | null;
    official_url?: string | null;
    notes?: string | null;
    schools: {
      name: string;
      country: string;
      city?: string | null;
      website?: string | null;
      region?: string | null;
      global_tier?: string | null;
      credibility_score?: number | null;
      ranking_summary?: string | null;
    } | null;
  } | null;
}

function parseEmails(raw: string | null | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(/[,;\s]+/)
    .map((e) => e.trim())
    .filter((e) => e.includes('@'));
}

function esc(s: string | null | undefined): string {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatMoney(amount: number | null | undefined, currency: string | null | undefined): string | null {
  if (amount == null || Number.isNaN(amount)) return null;
  const cur = currency || 'USD';
  try {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(amount);
  } catch {
    return `${cur} ${amount.toLocaleString('en-IN')}`;
  }
}

Deno.serve(async (req: Request) => {
  const cronSecret = Deno.env.get('CRON_SECRET');
  if (cronSecret && req.headers.get('x-cron-secret') !== cronSecret) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let bodyRecipients: string[] = [];
  let mode = 'all';
  try {
    const body = await req.json();
    if (typeof body?.mode === 'string') {
      mode = body.mode.trim().toLowerCase();
    }
    if (Array.isArray(body?.recipients)) {
      bodyRecipients = body.recipients
        .filter((e: unknown): e is string => typeof e === 'string')
        .flatMap((e: string) => parseEmails(e));
    } else if (typeof body?.recipients === 'string') {
      bodyRecipients = parseEmails(body.recipients);
    }
  } catch {
    // empty or non-JSON body is fine
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const emailWebhookUrl = Deno.env.get('EMAIL_WEBHOOK_URL');
  const resendApiKey = Deno.env.get('RESEND_API_KEY');
  const fromEmail = Deno.env.get('RESEND_FROM_EMAIL') || 'Admissions Tracker <onboarding@resend.dev>';
  const envEmails = parseEmails(Deno.env.get('DIGEST_EMAILS'));

  if (!emailWebhookUrl && !resendApiKey) {
    return new Response(
      JSON.stringify({ error: 'Neither EMAIL_WEBHOOK_URL nor RESEND_API_KEY is configured' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey);

  const { data: allSettings } = await supabase
    .from('settings')
    .select('owner, email, timezone, digest_enabled')
    .eq('digest_enabled', true);

  let tz = 'Asia/Kolkata';
  for (const s of allSettings ?? []) {
    if (s.timezone) tz = s.timezone;
  }

  let recipients: string[];
  if (bodyRecipients.length > 0) {
    recipients = Array.from(new Set(bodyRecipients));
  } else if (mode === 'primary') {
    recipients = envEmails.length > 0 ? [envEmails[0]] : [];
  } else {
    const recipientSet = new Set<string>(envEmails);
    for (const s of allSettings ?? []) {
      for (const e of parseEmails(s.email)) recipientSet.add(e);
    }
    recipients = Array.from(recipientSet);
  }

  if (recipients.length === 0) {
    return new Response(
      JSON.stringify({ ok: false, error: 'No recipient emails configured. Set DIGEST_EMAILS secret.' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const { data: deadlines } = await supabase
    .from('deadlines')
    .select(
      'id, owner, round_label, deadline_at, timezone, is_rolling, confidence, source_url, last_verified_at, programs(name, degree_type, intake, tuition, currency, application_fee, tests_accepted, test_waiver_possible, accepts_freshers, official_url, notes, schools(name, country, city, website, region, global_tier, credibility_score, ranking_summary))'
    );

  const rows = (deadlines ?? []) as unknown as DeadlineRow[];
  const now = new Date();
  const in7Days = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const in14Days = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);
  const yesterdayStart = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const staleCutoff = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);

  const sortByDate = (a: DeadlineRow, b: DeadlineRow) =>
    new Date(a.deadline_at!).getTime() - new Date(b.deadline_at!).getTime();

  const urgent7d = rows
    .filter((d) => {
      if (!d.deadline_at) return false;
      const dt = new Date(d.deadline_at);
      return dt >= now && dt <= in7Days;
    })
    .sort(sortByDate);

  const upcoming8to14d = rows
    .filter((d) => {
      if (!d.deadline_at) return false;
      const dt = new Date(d.deadline_at);
      return dt > in7Days && dt <= in14Days;
    })
    .sort(sortByDate);

  const closedYesterday = rows.filter((d) => {
    if (!d.deadline_at) return false;
    const dt = new Date(d.deadline_at);
    return dt >= yesterdayStart && dt < now;
  });

  const unverifiedOrStale = rows.filter((d) => {
    if (d.confidence === 'unverified') return true;
    if (!d.last_verified_at) return true;
    return new Date(d.last_verified_at) < staleCutoff;
  });

  const formatDate = (iso: string | null, isRolling: boolean) => {
    if (!iso) return isRolling ? 'Rolling' : 'TBD';
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: tz,
    }).format(new Date(iso));
  };

  const formatUrgentCard = (d: DeadlineRow) => {
    const s = d.programs?.schools;
    const p = d.programs;
    const school = esc(s?.name ?? 'School');
    const prog = esc(p?.name ?? 'Program');
    const loc = [s?.city, s?.country].filter(Boolean).map(esc).join(', ');
    const tier = s?.global_tier ? `<span style="background:#fee2e2;color:#991b1b;padding:2px 7px;border-radius:999px;font-size:11px;font-weight:700;">${esc(s.global_tier)}</span>` : '';
    const hoursLeft = Math.max(0, Math.round((new Date(d.deadline_at!).getTime() - now.getTime()) / (1000 * 60 * 60)));
    const daysLeft = Math.floor(hoursLeft / 24);
    const countdown = daysLeft === 0 ? `DUE TODAY (${hoursLeft}h left)` : daysLeft === 1 ? `1 day left` : `${daysLeft} days left`;

    const tests = Array.isArray(p?.tests_accepted) && p!.tests_accepted!.length > 0
      ? esc(p!.tests_accepted!.join(', ')) + (p?.test_waiver_possible ? ' (Waiver possible)' : '')
      : 'Check official site';
    const tuitionStr = formatMoney(p?.tuition, p?.currency);
    const feeStr = formatMoney(p?.application_fee, p?.currency);
    const costParts = [tuitionStr ? `Tuition: ${tuitionStr}` : null, feeStr ? `App Fee: ${feeStr}` : null].filter(Boolean);
    const fresherTag = p?.accepts_freshers === false ? 'Work exp required' : 'Fresher-friendly';
    const applyUrl = p?.official_url || d.source_url || s?.website || null;
    const sourceUrl = d.source_url || null;

    return `
      <div style="border:1px solid #fecaca;background:#fff5f5;border-radius:10px;padding:14px 16px;margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div style="font-size:16px;font-weight:700;color:#0f172a;">${school} ${tier}</div>
          <span style="background:#b91c1c;color:#ffffff;padding:3px 9px;border-radius:999px;font-size:12px;font-weight:700;">${countdown}</span>
        </div>
        <div style="font-size:14px;font-weight:600;color:#1e293b;margin-top:4px;">
          ${prog}${p?.degree_type ? ` (${esc(p.degree_type)})` : ''}${p?.intake ? ` · Intake: ${esc(p.intake)}` : ''}
        </div>
        ${loc ? `<div style="font-size:12px;color:#475569;margin-top:2px;">📍 ${loc}${s?.ranking_summary ? ` · ${esc(s.ranking_summary)}` : ''}</div>` : ''}
        <div style="margin-top:10px;font-size:13px;color:#0f172a;line-height:1.55;">
          <div><strong>Deadline (${esc(d.round_label)}):</strong> ${esc(formatDate(d.deadline_at, d.is_rolling))} <span style="color:#64748b;">[${esc(d.confidence)}]</span></div>
          <div><strong>Exams & Eligibility:</strong> ${tests} · ${fresherTag}</div>
          ${costParts.length ? `<div><strong>Fees:</strong> ${esc(costParts.join(' · '))}</div>` : ''}
          ${p?.notes ? `<div style="margin-top:6px;padding:8px 10px;background:#ffffff;border-left:3px solid #dc2626;border-radius:4px;color:#334155;"><strong>Notes & Scholarships:</strong> ${esc(p.notes)}</div>` : ''}
        </div>
        <div style="margin-top:10px;">
          ${applyUrl ? `<a href="${esc(applyUrl)}" style="display:inline-block;background:#0f172a;color:#ffffff;text-decoration:none;padding:6px 12px;border-radius:6px;font-size:12px;font-weight:600;margin-right:8px;">Official Program Page →</a>` : ''}
          ${sourceUrl && sourceUrl !== applyUrl ? `<a href="${esc(sourceUrl)}" style="color:#b91c1c;font-size:12px;font-weight:600;">Deadline Source</a>` : ''}
        </div>
      </div>
    `;
  };

  const formatCompactRow = (d: DeadlineRow) => {
    const school = esc(d.programs?.schools?.name ?? 'School');
    const prog = esc(d.programs?.name ?? 'Program');
    const dateStr = esc(formatDate(d.deadline_at, d.is_rolling));
    const link = d.source_url ? ` — <a href="${esc(d.source_url)}">Source</a>` : '';
    return `<li style="margin-bottom:6px;"><strong>${school} · ${prog}</strong> (${esc(d.round_label)}) — ${dateStr} [${esc(d.confidence)}]${link}</li>`;
  };

  const subject = urgent7d.length > 0
    ? `🚨 ${urgent7d.length} Due in 7d · ${upcoming8to14d.length} in 8–14d | Admissions Digest`
    : `Admissions Digest: ${upcoming8to14d.length} due in 8–14d · ${unverifiedOrStale.length} to verify`;

  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:660px;margin:0 auto;color:#0f172a;">
      <h2 style="margin-bottom:4px;">Admissions Tracker Digest</h2>
      <p style="color:#64748b;margin-top:0;font-size:13px;">Timezone: ${esc(tz)} · Portal: <a href="https://aman2228.github.io/school/">aman2228.github.io/school</a></p>

      <h3 style="color:#b91c1c;margin-top:20px;margin-bottom:10px;">🚨 Urgent — Due Within 7 Days (${urgent7d.length})</h3>
      ${urgent7d.length ? urgent7d.map(formatUrgentCard).join('') : '<p style="color:#64748b;font-size:14px;">No deadlines closing in the next 7 days.</p>'}

      <h3 style="color:#1d4ed8;margin-top:22px;">📅 Coming Up in 8–14 Days (${upcoming8to14d.length})</h3>
      ${upcoming8to14d.length ? `<ul style="padding-left:18px;font-size:14px;">${upcoming8to14d.map(formatCompactRow).join('')}</ul>` : '<p style="color:#64748b;font-size:14px;">No deadlines in the 8–14 day window.</p>'}

      <h3 style="color:#475569;margin-top:20px;">Closed Yesterday (${closedYesterday.length})</h3>
      ${closedYesterday.length ? `<ul style="padding-left:18px;font-size:14px;">${closedYesterday.map(formatCompactRow).join('')}</ul>` : '<p style="color:#64748b;font-size:14px;">None closed in the last 24 hours.</p>'}

      <h3 style="color:#b45309;margin-top:20px;">Needs Verification (${unverifiedOrStale.length})</h3>
      ${
        unverifiedOrStale.length
          ? `<ul style="padding-left:18px;font-size:13px;">${unverifiedOrStale.slice(0, 12).map(formatCompactRow).join('')}</ul>${unverifiedOrStale.length > 12 ? `<p style="color:#64748b;font-size:13px;">…and ${unverifiedOrStale.length - 12} more in your dashboard.</p>` : ''}`
          : '<p style="color:#64748b;font-size:14px;">All deadlines verified within the last 14 days.</p>'
      }
    </div>
  `;

  const results: Array<{ email: string; sent: boolean; provider: string; reason?: string }> = [];

  for (const email of recipients) {
    if (emailWebhookUrl) {
      try {
        const res = await fetch(emailWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          redirect: 'follow',
          body: JSON.stringify({
            secret: cronSecret || '',
            to: email,
            subject,
            html,
            senderName: 'Admissions Tracker',
          }),
        });
        const text = await res.text();
        let parsedOk = res.ok;
        let reason: string | undefined = res.ok ? undefined : text.slice(0, 200);
        try {
          const j = JSON.parse(text);
          parsedOk = Boolean(j.ok);
          if (!parsedOk) reason = j.error || text.slice(0, 200);
        } catch {
          if (!res.ok) parsedOk = false;
        }
        results.push({ email, sent: parsedOk, provider: 'apps-script', reason });
      } catch (err) {
        results.push({ email, sent: false, provider: 'apps-script', reason: String(err) });
      }
    } else {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [email],
          subject,
          html,
        }),
      });

      results.push({
        email,
        sent: resendRes.ok,
        provider: 'resend',
        reason: resendRes.ok ? undefined : await resendRes.text(),
      });
    }
  }

  return new Response(JSON.stringify({ ok: true, recipients, results }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
});
