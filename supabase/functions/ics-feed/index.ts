// Supabase Edge Function: ics-feed
// Global, free subscribable ICS feed URL for Google Calendar / Apple Calendar.
// URL format: https://<PROJECT_REF>.supabase.co/functions/v1/ics-feed?token=<settings.ics_token>

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.4';

function escapeIcs(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function toIcsUtc(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

Deno.serve(async (req: Request) => {
  const url = new URL(req.url);
  const token = url.searchParams.get('token');

  if (!token) {
    return new Response('Missing token parameter', { status: 400 });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const supabase = createClient(supabaseUrl, serviceRoleKey);

  const { data: setting, error: settingErr } = await supabase
    .from('settings')
    .select('owner, timezone')
    .eq('ics_token', token)
    .single();

  if (settingErr || !setting) {
    return new Response('Invalid feed token', { status: 403 });
  }

  const { data: deadlines } = await supabase
    .from('deadlines')
    .select('id, round_label, deadline_at, timezone, confidence, source_url, programs(name, official_url, schools(name, country))')
    .eq('owner', setting.owner)
    .not('deadline_at', 'is', null);

  const nowStamp = toIcsUtc(new Date());
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Admissions Tracker//Deadlines Feed//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Admissions Tracker Deadlines',
    `X-WR-TIMEZONE:${setting.timezone || 'Asia/Kolkata'}`,
  ];

  for (const row of (deadlines ?? []) as Array<Record<string, unknown>>) {
    if (!row.deadline_at) continue;
    const dt = new Date(row.deadline_at as string);
    const end = new Date(dt.getTime() + 60 * 60 * 1000);
    const program = row.programs as { name?: string; official_url?: string; schools?: { name?: string; country?: string } } | null;
    const schoolName = program?.schools?.name ?? 'School';
    const progName = program?.name ?? 'Program';
    const summary = `${schoolName} — ${progName} (${row.round_label})`;
    const descParts = [
      `Round: ${row.round_label}`,
      `Confidence: ${row.confidence}`,
      `School Timezone: ${row.timezone}`,
      row.source_url ? `Source: ${row.source_url}` : '',
      program?.official_url ? `Program URL: ${program.official_url}` : '',
    ].filter(Boolean);

    lines.push(
      'BEGIN:VEVENT',
      `UID:${row.id}@admissions-tracker`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART:${toIcsUtc(dt)}`,
      `DTEND:${toIcsUtc(end)}`,
      `SUMMARY:${escapeIcs(summary)}`,
      `DESCRIPTION:${escapeIcs(descParts.join('\n'))}`,
      'BEGIN:VALARM',
      'TRIGGER:-P7D',
      'ACTION:DISPLAY',
      `DESCRIPTION:7 days left: ${escapeIcs(summary)}`,
      'END:VALARM',
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      `DESCRIPTION:Tomorrow: ${escapeIcs(summary)}`,
      'END:VALARM',
      'END:VEVENT'
    );
  }

  lines.push('END:VCALENDAR');

  return new Response(lines.join('\r\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'inline; filename="admissions-deadlines.ics"',
      'Cache-Control': 'public, max-age=900',
    },
  });
});
