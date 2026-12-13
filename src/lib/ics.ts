import type { ProgramWithRelations } from './database.types';

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function toIcsUtc(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export function generateIcsContent(
  programs: ProgramWithRelations[],
  userTimezone: string = 'Asia/Kolkata'
): string {
  const nowStamp = toIcsUtc(new Date());
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Admissions Tracker//Deadlines Export//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Admissions Tracker Deadlines',
    `X-WR-TIMEZONE:${userTimezone}`,
  ];

  for (const program of programs) {
    for (const d of program.deadlines) {
      if (!d.deadline_at) continue;
      const start = new Date(d.deadline_at);
      if (Number.isNaN(start.getTime())) continue;
      const end = new Date(start.getTime() + 60 * 60 * 1000);
      const summary = `${program.school.name} — ${program.name} (${d.round_label})`;
      const desc = [
        `Degree: ${program.degree_type}`,
        `Tests: ${program.tests_accepted.join(', ') || 'Check official site'}`,
        `Round: ${d.round_label}`,
        `Confidence: ${d.confidence}`,
        `School Timezone: ${d.timezone}`,
        d.source_url ? `Source: ${d.source_url}` : '',
        program.official_url ? `Official Page: ${program.official_url}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      lines.push(
        'BEGIN:VEVENT',
        `UID:${d.id}@admissions-tracker`,
        `DTSTAMP:${nowStamp}`,
        `DTSTART:${toIcsUtc(start)}`,
        `DTEND:${toIcsUtc(end)}`,
        `SUMMARY:${escapeIcsText(summary)}`,
        `DESCRIPTION:${escapeIcsText(desc)}`,
        'BEGIN:VALARM',
        'TRIGGER:-P7D',
        'ACTION:DISPLAY',
        `DESCRIPTION:7 days left: ${escapeIcsText(summary)}`,
        'END:VALARM',
        'BEGIN:VALARM',
        'TRIGGER:-P1D',
        'ACTION:DISPLAY',
        `DESCRIPTION:Due tomorrow: ${escapeIcsText(summary)}`,
        'END:VALARM',
        'END:VEVENT'
      );
    }
  }

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}
