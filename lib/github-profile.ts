type Language = { name: string; lines: number; color: string };
type Day = [string, number, number];
export type PublicProfile = { days: Day[]; languages: Language[] };

const source = 'https://raw.githubusercontent.com/lucast1574/lucast1574/refs/heads/main/assets/profile.json';

function validDays(days: Day[]) {
  return Array.isArray(days) && days.length >= 360 && days.length <= 371 &&
    days.every(([day, level, count], i) => /^\d{4}-\d\d-\d\d$/.test(day) &&
      Date.parse(day) === Date.parse(days[0][0]) + i * 86400000 &&
      Number.isInteger(level) && level >= 0 && level <= 4 && Number.isInteger(count) && count >= 0);
}

// Match GitHub's public calendar cells to their accessible contribution counts.
export function parseCalendar(html: string): Day[] | null {
  const counts = new Map<string, number>();
  for (const [, id, value] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions?\b/gi)) {
    counts.set(id, value.toLowerCase() === 'no' ? 0 : Number(value.replaceAll(',', '')));
  }
  const days: Day[] = [];
  for (const [cell] of html.matchAll(/<td\b[^>]*data-date="[^"]+"[^>]*>/g)) {
    const date = cell.match(/data-date="([^"]+)"/)?.[1];
    const level = cell.match(/data-level="([0-4])"/)?.[1];
    const count = counts.get(cell.match(/\bid="([^"]+)"/)?.[1] ?? '');
    if (date && level && count !== undefined) days.push([date, Number(level), count]);
  }
  days.sort(([a], [b]) => a.localeCompare(b));
  return validDays(days) ? days : null;
}

async function snapshot() {
  // The raw CDN can lag behind a freshly published commit.
  const latest = await fetch('https://api.github.com/repos/lucast1574/lucast1574/contents/assets/profile.json', {
    headers: { Accept: 'application/vnd.github.raw+json' },
    next: { revalidate: 120 }, signal: AbortSignal.timeout(1800)
  }).catch(() => null);
  return latest?.ok ? latest : fetch(source, { next: { revalidate: 60 }, signal: AbortSignal.timeout(1800) });
}

async function liveDays() {
  const response = await fetch('https://github.com/users/lucast1574/contributions', {
    headers: { 'Accept-Language': 'en' }, next: { revalidate: 30 }, signal: AbortSignal.timeout(1800)
  });
  return response.ok ? parseCalendar(await response.text()) : null;
}

export async function getPublicProfile(): Promise<PublicProfile | null> {
  try {
    const [response, calendar] = await Promise.all([
      snapshot(),
      liveDays().catch(() => null)
    ]);
    if (!response.ok) return null;
    const { days, code: languages } = await response.json();
    if (!validDays(days) || !Array.isArray(languages) || !languages.length ||
        !languages.every(l => typeof l.name === 'string' && Number.isInteger(l.lines) && l.lines > 0 && /^#[\da-f]{6}$/i.test(l.color))) return null;
    return { days: calendar ?? days, languages };
  } catch {
    return null;
  }
}
