// Supabase Edge Function: daily-digest
// Triggered daily at 8:00 AM IST (02:30 UTC) via pg_cron.
// Sends a Resend email listing:
//  1) Deadlines in the next 14 days
//  2) Deadlines that closed yesterday
//  3) Unverified or stale (>14 days) deadlines
//
// Required Edge Function Secrets:
//   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, RESEND_FROM_EMAIL, CRON_SECRET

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
    schools: { name: string; country: string } | null;
  } | null;
}

Deno.serve(async (req: Request) => {
  const cronSecret = Deno.env.get('CRON_SECRET');
  if (cronSecret && req.headers.get('x-cron-secret') !== cronSecret) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const resendApiKey = Deno.env.get('RESEND_API_KEY');
  const fromEmail = Deno.env.get('RESEND_FROM_EMAIL') || 'Admissions Tracker <onboarding@resend.dev>';

  if (!resendApiKey) {
    return new Response(JSON.stringify({ error: 'RESEND_API_KEY is not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey);

  const { data: allSettings, error: settingsErr } = await supabase
    .from('settings')
    .select('owner, email, timezone, digest_enabled')
    .eq('digest_enabled', true);

  if (settingsErr) {
    return new Response(JSON.stringify({ error: settingsErr.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const now = new Date();
  const in14Days = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);
  const yesterdayStart = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const staleCutoff = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);

  const results: Array<{ email: string; sent: boolean; reason?: string }> = [];

  for (const setting of allSettings ?? []) {
    if (!setting.email) continue;
    const tz = setting.timezone || 'Asia/Kolkata';

    const { data: deadlines } = await supabase
      .from('deadlines')
      .select('id, owner, round_label, deadline_at, timezone, is_rolling, confidence, source_url, last_verified_at, programs(name, schools(name, country))')
      .eq('owner', setting.owner);

    const rows = (deadlines ?? []) as unknown as DeadlineRow[];

    const upcoming = rows
      .filter((d) => {
        if (!d.deadline_at) return false;
        const dt = new Date(d.deadline_at);
        return dt >= now && dt <= in14Days;
      })
      .sort((a, b) => new Date(a.deadline_at!).getTime() - new Date(b.deadline_at!).getTime());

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

    const formatRow = (d: DeadlineRow) => {
      const school = d.programs?.schools?.name ?? 'School';
      const prog = d.programs?.name ?? 'Program';
      const dateStr = d.deadline_at
        ? new Intl.DateTimeFormat('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short',
            timeZone: tz,
          }).format(new Date(d.deadline_at))
        : d.is_rolling
          ? 'Rolling'
          : 'TBD';
      const link = d.source_url ? ` — <a href="${d.source_url}">Source</a>` : '';
      return `<li style="margin-bottom:6px;"><strong>${school} · ${prog}</strong> (${d.round_label}) — ${dateStr} [${d.confidence}]${link}</li>`;
    };

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 640px; margin: 0 auto; color: #0f172a;">
        <h2 style="margin-bottom: 4px;">Admissions Tracker Daily Digest</h2>
        <p style="color: #64748b; margin-top: 0;">Timezone: ${tz}</p>

        <h3 style="color: #b91c1c; margin-top: 20px;">Closing in the Next 14 Days (${upcoming.length})</h3>
        ${upcoming.length ? `<ul>${upcoming.map(formatRow).join('')}</ul>` : '<p style="color:#64748b;">No deadlines closing in the next 14 days.</p>'}

        <h3 style="color: #475569; margin-top: 20px;">Closed Yesterday (${closedYesterday.length})</h3>
        ${closedYesterday.length ? `<ul>${closedYesterday.map(formatRow).join('')}</ul>` : '<p style="color:#64748b;">None closed in the last 24 hours.</p>'}

        <h3 style="color: #b45309; margin-top: 20px;">Needs Verification (${unverifiedOrStale.length})</h3>
        ${
          unverifiedOrStale.length
            ? `<ul>${unverifiedOrStale.slice(0, 12).map(formatRow).join('')}</ul>${unverifiedOrStale.length > 12 ? `<p style="color:#64748b;">…and ${unverifiedOrStale.length - 12} more in your dashboard.</p>` : ''}`
            : '<p style="color:#64748b;">All deadlines verified within the last 14 days.</p>'
        }
      </div>
    `;

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [setting.email],
        subject: `Admissions Digest: ${upcoming.length} due in 14d · ${unverifiedOrStale.length} to verify`,
        html,
      }),
    });

    results.push({
      email: setting.email,
      sent: resendRes.ok,
      reason: resendRes.ok ? undefined : await resendRes.text(),
    });
  }

  return new Response(JSON.stringify({ ok: true, results }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
});
