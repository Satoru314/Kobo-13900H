import type { Weekday } from '../api/types';

const WEEKDAYS: Weekday[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
const DAY_NAMES = ['月', '火', '水', '木', '金', '土', '日'];

function clockMinutes(t: string): number {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

// offPeakDayText is one day's windows, or 終日 when they cover the whole day.
function offPeakDayText(windows: string[]): string {
  if (windows.length === 0) return 'なし';
  const spans = windows.map((w) => {
    const [from, to] = w.split('-');
    const start = clockMinutes(from);
    let end = clockMinutes(to);
    if (end <= start) end += 24 * 60;
    return [start, Math.min(end, 24 * 60)] as const;
  }).filter(([start, end]) => end > start).sort((a, b) => a[0] - b[0]);
  let covered = 0;
  for (const [start, end] of spans) {
    if (start > covered) break;
    covered = Math.max(covered, end);
  }
  if (covered >= 24 * 60) return '終日';
  return windows.map((w) => w.replace('-', '–')).join(', ');
}

// offPeakText is the week's schedule with runs of equal days joined: 平日 13:00–15:00 / 土日 終日.
export function offPeakText(offPeak: Record<Weekday, string[]>): string {
  const texts = WEEKDAYS.map((d) => offPeakDayText(offPeak[d] ?? []));
  const groups: { start: number; end: number; text: string }[] = [];
  texts.forEach((text, i) => {
    const last = groups[groups.length - 1];
    if (last && last.text === text) last.end = i;
    else groups.push({ start: i, end: i, text });
  });
  return groups.map((g) => {
    let label: string;
    if (g.start === 0 && g.end === 6) label = '毎日';
    else if (g.start === 0 && g.end === 4) label = '平日';
    else if (g.start === 5 && g.end === 6) label = '土日';
    else if (g.start === g.end) label = DAY_NAMES[g.start];
    else label = `${DAY_NAMES[g.start]}〜${DAY_NAMES[g.end]}`;
    return `${label} ${g.text}`;
  }).join(' / ');
}
